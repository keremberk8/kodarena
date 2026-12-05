import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PlayerProfile, SkillLevel, SKILL_LEVELS } from '../../types';
import {
  ArduinoBoardState,
  ArduinoComponentType,
  ArduinoPlacedComponent,
  ArduinoSensorInputs,
  ArduinoSimController,
  ArduinoWire,
  createInitialBoardState,
  startArduinoSimulation,
} from '../../engine/arduinoRunner';
import { CodeEditor } from '../../components/CodeEditor';
import { PageHeaderBar } from '../../components/PageHeaderBar';
import { sound } from '../../utils/sound';
import { awardXp } from '../../utils/storage';
import { emitMascotEvent } from '../../engine/mentorBrain';
import {
  Activity,
  Bot,
  Cable,
  Cpu,
  Play,
  Plus,
  RotateCcw,
  Square,
  Terminal,
  Trash2,
  Volume2,
} from 'lucide-react';

interface ArduinoCircuitPreset {
  id: string;
  title: string;
  level: SkillLevel;
  subtitle: string;
  description: string;
  components: ArduinoPlacedComponent[];
  wires: ArduinoWire[];
  code: string;
}

interface BoardPinDef {
  id: string; // 'D13', 'A0', 'GND', '5V', etc.
  label: string;
  pinNum: number | null; // 2..13, 14..19 (A0..A5), or null for power/gnd
  x: number;
  y: number;
  row: 'top' | 'bottom';
  kind: 'digital' | 'pwm' | 'analog' | 'power' | 'gnd';
}

const CANVAS_W = 820;
const CANVAS_H = 500;
const UNO_X = 215;
const UNO_Y = 300;
const UNO_W = 390;
const UNO_H = 184;

const TOP_PIN_SPECS: { id: string; label: string; pinNum: number | null; kind: BoardPinDef['kind'] }[] = [
  { id: 'GND', label: 'GND', pinNum: null, kind: 'gnd' },
  { id: 'D13', label: '13', pinNum: 13, kind: 'digital' },
  { id: 'D12', label: '12', pinNum: 12, kind: 'digital' },
  { id: 'D11', label: '11~', pinNum: 11, kind: 'pwm' },
  { id: 'D10', label: '10~', pinNum: 10, kind: 'pwm' },
  { id: 'D9', label: '9~', pinNum: 9, kind: 'pwm' },
  { id: 'D8', label: '8', pinNum: 8, kind: 'digital' },
  { id: 'D7', label: '7', pinNum: 7, kind: 'digital' },
  { id: 'D6', label: '6~', pinNum: 6, kind: 'pwm' },
  { id: 'D5', label: '5~', pinNum: 5, kind: 'pwm' },
  { id: 'D4', label: '4', pinNum: 4, kind: 'digital' },
  { id: 'D3', label: '3~', pinNum: 3, kind: 'pwm' },
  { id: 'D2', label: '2', pinNum: 2, kind: 'digital' },
];

const BOTTOM_PIN_SPECS: { id: string; label: string; pinNum: number | null; kind: BoardPinDef['kind'] }[] = [
  { id: '5V', label: '5V', pinNum: null, kind: 'power' },
  { id: 'GND2', label: 'GND', pinNum: null, kind: 'gnd' },
  { id: 'A0', label: 'A0', pinNum: 14, kind: 'analog' },
  { id: 'A1', label: 'A1', pinNum: 15, kind: 'analog' },
  { id: 'A2', label: 'A2', pinNum: 16, kind: 'analog' },
  { id: 'A3', label: 'A3', pinNum: 17, kind: 'analog' },
  { id: 'A4', label: 'A4', pinNum: 18, kind: 'analog' },
  { id: 'A5', label: 'A5', pinNum: 19, kind: 'analog' },
];

const BOARD_PINS: BoardPinDef[] = [
  ...TOP_PIN_SPECS.map((spec, idx) => ({
    ...spec,
    x: UNO_X + 64 + idx * 24,
    y: UNO_Y + 14,
    row: 'top' as const,
  })),
  ...BOTTOM_PIN_SPECS.map((spec, idx) => ({
    ...spec,
    x: UNO_X + 128 + idx * 28,
    y: UNO_Y + UNO_H - 14,
    row: 'bottom' as const,
  })),
];

const BOARD_PIN_MAP = new Map(BOARD_PINS.map((p) => [p.id, p]));

const COMP_PINS: Record<ArduinoComponentType, { id: string; label: string; offsetX: number }[]> = {
  led: [
    { id: '+', label: '+', offsetX: 34 },
    { id: 'GND', label: 'GND', offsetX: 74 },
  ],
  'rgb-led': [
    { id: 'R', label: 'R', offsetX: 22 },
    { id: 'G', label: 'G', offsetX: 48 },
    { id: 'B', label: 'B', offsetX: 74 },
    { id: 'GND', label: 'GND', offsetX: 102 },
  ],
  button: [
    { id: 'SIG', label: 'SIG', offsetX: 36 },
    { id: '5V', label: '5V', offsetX: 84 },
  ],
  potentiometer: [
    { id: 'SIG', label: 'A-OUT', offsetX: 32 },
    { id: '5V', label: '5V', offsetX: 72 },
    { id: 'GND', label: 'GND', offsetX: 108 },
  ],
  buzzer: [
    { id: 'SIG', label: '+', offsetX: 38 },
    { id: 'GND', label: 'GND', offsetX: 82 },
  ],
  servo: [
    { id: 'SIG', label: 'PWM', offsetX: 32 },
    { id: '5V', label: '5V', offsetX: 72 },
    { id: 'GND', label: 'GND', offsetX: 108 },
  ],
  ultrasonic: [
    { id: 'TRIG', label: 'TRIG', offsetX: 40 },
    { id: 'ECHO', label: 'ECHO', offsetX: 92 },
  ],
  lcd: [
    { id: 'SDA', label: 'SDA', offsetX: 36 },
    { id: 'SCL', label: 'SCL', offsetX: 80 },
    { id: '5V', label: '5V', offsetX: 124 },
    { id: 'GND', label: 'GND', offsetX: 164 },
  ],
};

const COMP_SIZE: Record<ArduinoComponentType, { w: number; h: number }> = {
  led: { w: 108, h: 102 },
  'rgb-led': { w: 128, h: 106 },
  button: { w: 120, h: 98 },
  potentiometer: { w: 140, h: 112 },
  buzzer: { w: 120, h: 102 },
  servo: { w: 140, h: 116 },
  ultrasonic: { w: 136, h: 114 },
  lcd: { w: 204, h: 108 },
};

const WIRE_COLORS = [
  { id: '#ef4444', label: 'Kırmızı' },
  { id: '#1e293b', label: 'Siyah' },
  { id: '#22c55e', label: 'Yeşil' },
  { id: '#eab308', label: 'Sarı' },
  { id: '#3b82f6', label: 'Mavi' },
  { id: '#f97316', label: 'Turuncu' },
];

const PALETTE_ITEMS: { type: ArduinoComponentType; label: string; icon: string; color?: string }[] = [
  { type: 'led', label: 'Kırmızı LED', icon: '🔴', color: 'red' },
  { type: 'led', label: 'Sarı LED', icon: '🟡', color: 'amber' },
  { type: 'led', label: 'Yeşil LED', icon: '🟢', color: 'emerald' },
  { type: 'led', label: 'Mavi LED', icon: '🔵', color: 'sky' },
  { type: 'rgb-led', label: 'RGB LED', icon: '🌈' },
  { type: 'button', label: 'Push Buton', icon: '🔘' },
  { type: 'potentiometer', label: 'Potansiyometre', icon: '🎛️' },
  { type: 'buzzer', label: 'Piezo Buzzer', icon: '🔊' },
  { type: 'servo', label: 'Servo Motor', icon: '⚙️' },
  { type: 'ultrasonic', label: 'HC-SR04', icon: '📏' },
  { type: 'lcd', label: '16×2 LCD', icon: '📟' },
];

const CIRCUITS: ArduinoCircuitPreset[] = [
  {
    id: 'blank',
    title: 'Boş Tezgah (Sıfırdan)',
    level: 'baslangic',
    subtitle: 'Bileşen ekle, kabloları bağla, kodu çalıştır',
    description:
      'Soldan LED, Buton, Servo veya Buzzer ekle; pin noktalarına tıklayarak Arduino Uno pinlerine kablo çek ve kendi devreni sıfırdan kur!',
    components: [],
    wires: [],
    code: `// Kendi devreni kur! Ornek: D13 pinine Kirmizi LED (+ -> D13, GND -> GND) bagla:
void setup() {
  pinMode(13, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  digitalWrite(13, HIGH);
  Serial.println("Devre aktif!");
  delay(500);
  digitalWrite(13, LOW);
  delay(500);
}`,
  },
  {
    id: 'blink',
    title: 'LED Blink (Kablolu)',
    level: 'baslangic',
    subtitle: 'D13 Kırmızı LED + GND · digitalWrite',
    description:
      'D13 pinine bağlı Kırmızı LED’i yakıp söndür! İstersen kabloya tıklayıp silebilir veya LED’i D11/D12 pinine yeniden bağlayabilirsin.',
    components: [
      { id: 'c_led13', type: 'led', label: 'Kırmızı LED', x: 165, y: 60, color: 'red' },
    ],
    wires: [
      { id: 'w1', color: '#ef4444', fromCompId: 'c_led13', fromPin: '+', toBoardPin: 'D13' },
      { id: 'w2', color: '#1e293b', fromCompId: 'c_led13', fromPin: 'GND', toBoardPin: 'GND' },
    ],
    code: `// Arduino Baslangic #1: LED Blink
void setup() {
  pinMode(13, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  digitalWrite(13, HIGH);
  Serial.println("LED YANDI (HIGH)");
  delay(550);

  digitalWrite(13, LOW);
  Serial.println("LED SONDU (LOW)");
  delay(550);
}`,
  },
  {
    id: 'traffic',
    title: 'Trafik Lambası (3 LED)',
    level: 'baslangic',
    subtitle: 'D13 Kırmızı · D12 Sarı · D11 Yeşil',
    description:
      'Üç LED aynı anda kavşak sırasıyla yanar. Kabloları takip ederek hangi LED’in hangi pine gittiğini incele!',
    components: [
      { id: 'tl_r', type: 'led', label: 'Kırmızı', x: 90, y: 50, color: 'red' },
      { id: 'tl_y', type: 'led', label: 'Sarı', x: 240, y: 50, color: 'amber' },
      { id: 'tl_g', type: 'led', label: 'Yeşil', x: 390, y: 50, color: 'emerald' },
    ],
    wires: [
      { id: 'w_r1', color: '#ef4444', fromCompId: 'tl_r', fromPin: '+', toBoardPin: 'D13' },
      { id: 'w_r2', color: '#1e293b', fromCompId: 'tl_r', fromPin: 'GND', toBoardPin: 'GND' },
      { id: 'w_y1', color: '#eab308', fromCompId: 'tl_y', fromPin: '+', toBoardPin: 'D12' },
      { id: 'w_y2', color: '#1e293b', fromCompId: 'tl_y', fromPin: 'GND', toBoardPin: 'GND' },
      { id: 'w_g1', color: '#22c55e', fromCompId: 'tl_g', fromPin: '+', toBoardPin: 'D11' },
      { id: 'w_g2', color: '#1e293b', fromCompId: 'tl_g', fromPin: 'GND', toBoardPin: 'GND' },
    ],
    code: `// Trafik Lambasi Devresi
int kirmizi = 13;
int sari = 12;
int yesil = 11;

void setup() {
  pinMode(kirmizi, OUTPUT);
  pinMode(sari, OUTPUT);
  pinMode(yesil, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  digitalWrite(kirmizi, HIGH);
  digitalWrite(sari, LOW);
  digitalWrite(yesil, LOW);
  Serial.println("KIRMIZI - DUR!");
  delay(1100);

  digitalWrite(kirmizi, LOW);
  digitalWrite(sari, HIGH);
  Serial.println("SARI - HAZIRLAN");
  delay(600);

  digitalWrite(sari, LOW);
  digitalWrite(yesil, HIGH);
  Serial.println("YESIL - GEC!");
  delay(1100);
}`,
  },
  {
    id: 'button_alarm',
    title: 'Buton & Buzzer Alarm',
    level: 'orta',
    subtitle: 'D2 Push Buton + D8 Buzzer + D13 LED',
    description:
      'Tezgah üzerindeki Push Butona bas! `digitalRead(2)` HIGH olunca kırmızı LED yanar ve Buzzer 880 Hz alarm sesi çıkarır.',
    components: [
      { id: 'ba_btn', type: 'button', label: 'Alarm Butonu', x: 560, y: 55 },
      { id: 'ba_buz', type: 'buzzer', label: 'Piezo Buzzer', x: 340, y: 55 },
      { id: 'ba_led', type: 'led', label: 'Alarm LED', x: 140, y: 55, color: 'red' },
    ],
    wires: [
      { id: 'w_b1', color: '#3b82f6', fromCompId: 'ba_btn', fromPin: 'SIG', toBoardPin: 'D2' },
      { id: 'w_b2', color: '#ef4444', fromCompId: 'ba_btn', fromPin: '5V', toBoardPin: '5V' },
      { id: 'w_z1', color: '#f97316', fromCompId: 'ba_buz', fromPin: 'SIG', toBoardPin: 'D8' },
      { id: 'w_z2', color: '#1e293b', fromCompId: 'ba_buz', fromPin: 'GND', toBoardPin: 'GND' },
      { id: 'w_l1', color: '#ef4444', fromCompId: 'ba_led', fromPin: '+', toBoardPin: 'D13' },
      { id: 'w_l2', color: '#1e293b', fromCompId: 'ba_led', fromPin: 'GND', toBoardPin: 'GND' },
    ],
    code: `// Buton Kontrollu Alarm Devresi
const int BUTON = 2;
const int BUZZER = 8;
const int LED = 13;

void setup() {
  pinMode(BUTON, INPUT);
  pinMode(BUZZER, OUTPUT);
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  if (digitalRead(BUTON) == HIGH) {
    digitalWrite(LED, HIGH);
    tone(BUZZER, 880);
    Serial.println("ALARM AKTIF!");
  } else {
    digitalWrite(LED, LOW);
    noTone(BUZZER);
  }
  delay(120);
}`,
  },
  {
    id: 'pot_servo',
    title: 'Potansiyometre & Servo',
    level: 'orta',
    subtitle: 'A0 Potansiyometre + D6 PWM LED + D9 Servo',
    description:
      'Potansiyometre kartındaki sürgüyü sağa-sola çek! Analog sinyal (`A0`) hem PWM LED parlaklığını hem Servo motor açısını değiştirir.',
    components: [
      { id: 'ps_pot', type: 'potentiometer', label: 'Potansiyometre', x: 100, y: 150 },
      { id: 'ps_led', type: 'led', label: 'PWM LED', x: 350, y: 48, color: 'sky' },
      { id: 'ps_srv', type: 'servo', label: 'Servo Motor', x: 540, y: 48 },
    ],
    wires: [
      { id: 'w_p1', color: '#22c55e', fromCompId: 'ps_pot', fromPin: 'SIG', toBoardPin: 'A0' },
      { id: 'w_p2', color: '#ef4444', fromCompId: 'ps_pot', fromPin: '5V', toBoardPin: '5V' },
      { id: 'w_p3', color: '#1e293b', fromCompId: 'ps_pot', fromPin: 'GND', toBoardPin: 'GND2' },
      { id: 'w_l1', color: '#3b82f6', fromCompId: 'ps_led', fromPin: '+', toBoardPin: 'D6' },
      { id: 'w_l2', color: '#1e293b', fromCompId: 'ps_led', fromPin: 'GND', toBoardPin: 'GND' },
      { id: 'w_s1', color: '#f97316', fromCompId: 'ps_srv', fromPin: 'SIG', toBoardPin: 'D9' },
      { id: 'w_s2', color: '#ef4444', fromCompId: 'ps_srv', fromPin: '5V', toBoardPin: '5V' },
      { id: 'w_s3', color: '#1e293b', fromCompId: 'ps_srv', fromPin: 'GND', toBoardPin: 'GND' },
    ],
    code: `#include <Servo.h>
Servo servo;

void setup() {
  servo.attach(9);
  pinMode(6, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int okunan = analogRead(A0);
  int parlaklik = map(okunan, 0, 1023, 0, 255);
  int aci = map(okunan, 0, 1023, 0, 180);

  analogWrite(6, parlaklik);
  servo.write(aci);

  Serial.println("A0=" + okunan + " | LED=" + parlaklik + " | Servo=" + aci + " derece");
  delay(140);
}`,
  },
  {
    id: 'parking',
    title: 'HC-SR04 Park Sensörü',
    level: 'ileri',
    subtitle: 'HC-SR04 + 16×2 LCD + Buzzer + LED',
    description:
      'HC-SR04 kartındaki mesafe sürgüsünü oynat! Araç 25 cm altına yaklaşınca LCD uyarır, kırmızı LED yanar ve buzzer öter.',
    components: [
      { id: 'pk_us', type: 'ultrasonic', label: 'HC-SR04', x: 60, y: 45 },
      { id: 'pk_lcd', type: 'lcd', label: '16x2 LCD', x: 240, y: 45 },
      { id: 'pk_buz', type: 'buzzer', label: 'Buzzer', x: 485, y: 45 },
      { id: 'pk_led', type: 'led', label: 'Uyarı LED', x: 645, y: 45, color: 'red' },
    ],
    wires: [
      { id: 'w_u1', color: '#3b82f6', fromCompId: 'pk_us', fromPin: 'TRIG', toBoardPin: 'D4' },
      { id: 'w_u2', color: '#22c55e', fromCompId: 'pk_us', fromPin: 'ECHO', toBoardPin: 'D3' },
      { id: 'w_lcd1', color: '#eab308', fromCompId: 'pk_lcd', fromPin: 'SDA', toBoardPin: 'A4' },
      { id: 'w_lcd2', color: '#3b82f6', fromCompId: 'pk_lcd', fromPin: 'SCL', toBoardPin: 'A5' },
      { id: 'w_buz', color: '#f97316', fromCompId: 'pk_buz', fromPin: 'SIG', toBoardPin: 'D8' },
      { id: 'w_bzg', color: '#1e293b', fromCompId: 'pk_buz', fromPin: 'GND', toBoardPin: 'GND' },
      { id: 'w_led', color: '#ef4444', fromCompId: 'pk_led', fromPin: '+', toBoardPin: 'D13' },
      { id: 'w_ldg', color: '#1e293b', fromCompId: 'pk_led', fromPin: 'GND', toBoardPin: 'GND' },
    ],
    code: `#include <LiquidCrystal.h>
LiquidCrystal lcd(12, 11, 5, 4, 3, 2);

void setup() {
  lcd.begin(16, 2);
  pinMode(13, OUTPUT);
  pinMode(8, OUTPUT);
}

void loop() {
  int cm = okuMesafe();
  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("Mesafe: " + cm + " cm");

  lcd.setCursor(0, 1);
  if (cm < 25) {
    lcd.print("DUR! COK YAKIN");
    digitalWrite(13, HIGH);
    tone(8, 1040);
  } else if (cm < 60) {
    lcd.print("DIKKAT YAKLASMA");
    digitalWrite(13, LOW);
    tone(8, 520);
  } else {
    lcd.print("YOL ACIK :)");
    digitalWrite(13, LOW);
    noTone(8);
  }
  delay(200);
}`,
  },
];

const QUICK_SNIPPETS = [
  { label: 'pinMode(13, OUTPUT);', code: 'pinMode(13, OUTPUT);' },
  { label: 'digitalWrite(13, HIGH);', code: 'digitalWrite(13, HIGH);' },
  { label: 'digitalRead(2)', code: 'if (digitalRead(2) == HIGH) {\n  \n}' },
  { label: 'analogRead(A0)', code: 'int val = analogRead(A0);' },
  { label: 'servo.write(90);', code: 'servo.write(90);' },
  { label: 'tone(8, 880);', code: 'tone(8, 880);' },
  { label: 'lcd.print(...);', code: 'lcd.setCursor(0, 0);\nlcd.print("Merhaba!");' },
];

type PendingWireStart =
  | { kind: 'comp'; compId: string; pinId: string }
  | { kind: 'board'; boardPinId: string }
  | null;

export const ArduinoStudio: React.FC<{
  profile: PlayerProfile;
  onUpdateProfile: (updater: (p: PlayerProfile) => PlayerProfile) => void;
  onBack?: () => void;
}> = ({ profile, onUpdateProfile, onBack }) => {
  const [circuitIdx, setCircuitIdx] = useState(1); // Start on wired LED Blink so users immediately see wiring + can click "Boş Tezgah"
  const preset = CIRCUITS[circuitIdx];

  const [components, setComponents] = useState<ArduinoPlacedComponent[]>(() =>
    preset.components.map((c) => ({ ...c }))
  );
  const [wires, setWires] = useState<ArduinoWire[]>(() => preset.wires.map((w) => ({ ...w })));
  const [code, setCode] = useState(preset.code);
  const [board, setBoard] = useState<ArduinoBoardState>(() => createInitialBoardState());
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Interactive component states (per component id)
  const [btnPressedMap, setBtnPressedMap] = useState<Record<string, boolean>>({});
  const [potValMap, setPotValMap] = useState<Record<string, number>>({});
  const [distanceMap, setDistanceMap] = useState<Record<string, number>>({});

  // Wire creation & dragging state
  const [wireColor, setWireColor] = useState<string>('#ef4444');
  const [pendingWire, setPendingWire] = useState<PendingWireStart>(null);
  const [cursorSvg, setCursorSvg] = useState<{ x: number; y: number } | null>(null);
  const [selectedCompId, setSelectedCompId] = useState<string | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const compDragRef = useRef<{
    id: string;
    startSvgX: number;
    startSvgY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const controllerRef = useRef<ArduinoSimController | null>(null);

  // Compute live pin-mapped SensorInputs from placed components & wires
  const buildSensorInputs = useCallback((): ArduinoSensorInputs => {
    const buttonByPin: Record<number, boolean> = {};
    const analogByPin: Record<number, number> = {};
    let fallbackBtn = false;
    let fallbackA0 = 512;
    let fallbackA1 = 256;
    let fallbackDist = 48;

    for (const comp of components) {
      if (comp.type === 'button') {
        const isPressed = Boolean(btnPressedMap[comp.id]);
        if (isPressed) fallbackBtn = true;
        const sigWire = wires.find((w) => w.fromCompId === comp.id && w.fromPin === 'SIG');
        const bPin = sigWire ? BOARD_PIN_MAP.get(sigWire.toBoardPin) : null;
        if (bPin && bPin.pinNum !== null) {
          buttonByPin[bPin.pinNum] = isPressed;
        }
      } else if (comp.type === 'potentiometer') {
        const val = potValMap[comp.id] ?? 512;
        const sigWire = wires.find((w) => w.fromCompId === comp.id && w.fromPin === 'SIG');
        const bPin = sigWire ? BOARD_PIN_MAP.get(sigWire.toBoardPin) : null;
        if (bPin && bPin.pinNum !== null) {
          analogByPin[bPin.pinNum] = val;
          if (bPin.pinNum === 14) fallbackA0 = val;
          if (bPin.pinNum === 15) fallbackA1 = val;
        } else {
          fallbackA0 = val;
        }
      } else if (comp.type === 'ultrasonic') {
        fallbackDist = distanceMap[comp.id] ?? 48;
      }
    }

    return {
      buttonPressed: fallbackBtn,
      analogA0: fallbackA0,
      analogA1: fallbackA1,
      distanceCm: fallbackDist,
      buttonByPin,
      analogByPin,
    };
  }, [components, wires, btnPressedMap, potValMap, distanceMap]);

  const inputsRef = useRef<ArduinoSensorInputs>(buildSensorInputs());
  inputsRef.current = buildSensorInputs();

  // Web Audio Buzzer synth
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const stopBuzzerAudio = () => {
    try {
      if (oscRef.current) {
        oscRef.current.stop();
        oscRef.current.disconnect();
        oscRef.current = null;
      }
      if (gainRef.current) {
        gainRef.current.disconnect();
        gainRef.current = null;
      }
    } catch {
      // Ignore Web Audio cleanup errors
    }
  };

  useEffect(() => {
    if (!profile.soundEnabled || !board.running || board.buzzerFreq <= 0) {
      stopBuzzerAudio();
      return;
    }

    try {
      if (!audioCtxRef.current && typeof window !== 'undefined') {
        const AudioCtor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (AudioCtor) audioCtxRef.current = new AudioCtor();
      }
      const ctx = audioCtxRef.current;
      if (!ctx) return;

      if (!oscRef.current) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        gain.gain.value = 0.03;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        oscRef.current = osc;
        gainRef.current = gain;
      }
      oscRef.current.frequency.setValueAtTime(board.buzzerFreq, ctx.currentTime);
    } catch {
      // AudioContext not permitted
    }
  }, [board.buzzerFreq, board.running, profile.soundEnabled]);

  useEffect(() => {
    return () => {
      controllerRef.current?.stop();
      stopBuzzerAudio();
    };
  }, []);

  // ESC cancels pending wire
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPendingWire(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const toSvgPoint = (clientX: number, clientY: number): { x: number; y: number } => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / Math.max(1, rect.width)) * CANVAS_W,
      y: ((clientY - rect.top) / Math.max(1, rect.height)) * CANVAS_H,
    };
  };

  const getCompPinPos = (comp: ArduinoPlacedComponent, pinId: string): { x: number; y: number } => {
    const defs = COMP_PINS[comp.type] || [];
    const pinDef = defs.find((d) => d.id === pinId) || defs[0];
    const sz = COMP_SIZE[comp.type];
    return {
      x: comp.x + (pinDef ? pinDef.offsetX : sz.w / 2),
      y: comp.y + sz.h,
    };
  };

  const handleStop = () => {
    controllerRef.current?.stop();
    controllerRef.current = null;
    stopBuzzerAudio();
    setBoard((prev) => ({ ...prev, running: false, buzzerFreq: 0 }));
  };

  const handleStart = () => {
    handleStop();
    setErrorMsg(null);
    sound.click();

    const firstBadge = !profile.badges.includes('arduino_maker');
    if (firstBadge) {
      onUpdateProfile((p) => awardXp(p, 50, 'arduino_maker'));
    }

    controllerRef.current = startArduinoSimulation({
      code,
      getInputs: () => inputsRef.current,
      onState: (snap) => setBoard(snap),
      onError: (err) => {
        sound.wrong();
        setErrorMsg(err);
        emitMascotEvent({
          mood: 'oops',
          message: 'Arduino C++ kodunda ufak bir hata var! Satır sonu `;` ve parantezlere göz atalım.',
          contextTopic: preset.title,
          contextCode: code,
          lastError: err,
        });
      },
      onStopped: () => stopBuzzerAudio(),
    });
  };

  const loadPreset = (idx: number) => {
    handleStop();
    const p = CIRCUITS[idx];
    sound.click();
    setCircuitIdx(idx);
    setComponents(p.components.map((c) => ({ ...c })));
    setWires(p.wires.map((w) => ({ ...w })));
    setCode(p.code);
    setBoard(createInitialBoardState());
    setErrorMsg(null);
    setPendingWire(null);
    setSelectedCompId(null);
    setBtnPressedMap({});
  };

  const handleAddComponent = (item: (typeof PALETTE_ITEMS)[number]) => {
    sound.click();
    const sz = COMP_SIZE[item.type];
    const id = `cmp_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    const x = Math.min(CANVAS_W - sz.w - 20, 40 + (components.length % 5) * 145);
    const y = Math.min(UNO_Y - sz.h - 24, 30 + Math.floor(components.length / 5) * 125);
    const newComp: ArduinoPlacedComponent = {
      id,
      type: item.type,
      label: item.label,
      x,
      y,
      color: item.color,
    };
    setComponents((prev) => [...prev, newComp]);
    setSelectedCompId(id);
  };

  const handleDeleteComponent = (id: string) => {
    sound.click();
    setComponents((prev) => prev.filter((c) => c.id !== id));
    setWires((prev) => prev.filter((w) => w.fromCompId !== id));
    if (selectedCompId === id) setSelectedCompId(null);
  };

  const handleClickCompPin = (e: React.MouseEvent, compId: string, pinId: string) => {
    e.stopPropagation();
    sound.click();
    if (!pendingWire) {
      setPendingWire({ kind: 'comp', compId, pinId });
      return;
    }
    if (pendingWire.kind === 'board') {
      const newWire: ArduinoWire = {
        id: `w_${Date.now()}_${Math.random()}`,
        color: wireColor,
        fromCompId: compId,
        fromPin: pinId,
        toBoardPin: pendingWire.boardPinId,
      };
      setWires((prev) => [
        ...prev.filter((w) => !(w.fromCompId === compId && w.fromPin === pinId)),
        newWire,
      ]);
      setPendingWire(null);
    } else {
      // Switch start pin
      setPendingWire({ kind: 'comp', compId, pinId });
    }
  };

  const handleClickBoardPin = (e: React.MouseEvent, boardPinId: string) => {
    e.stopPropagation();
    sound.click();
    if (!pendingWire) {
      setPendingWire({ kind: 'board', boardPinId });
      return;
    }
    if (pendingWire.kind === 'comp') {
      const { compId, pinId } = pendingWire;
      const newWire: ArduinoWire = {
        id: `w_${Date.now()}_${Math.random()}`,
        color: wireColor,
        fromCompId: compId,
        fromPin: pinId,
        toBoardPin: boardPinId,
      };
      setWires((prev) => [
        ...prev.filter((w) => !(w.fromCompId === compId && w.fromPin === pinId)),
        newWire,
      ]);
      setPendingWire(null);
    } else {
      setPendingWire({ kind: 'board', boardPinId });
    }
  };

  const getPinNumForCompPin = (compId: string, compPin: string): number | null => {
    const w = wires.find((item) => item.fromCompId === compId && item.fromPin === compPin);
    if (!w) return null;
    return BOARD_PIN_MAP.get(w.toBoardPin)?.pinNum ?? null;
  };

  const isGroundConnected = (compId: string): boolean => {
    const w = wires.find((item) => item.fromCompId === compId && item.fromPin === 'GND');
    if (!w) return false;
    return w.toBoardPin === 'GND' || w.toBoardPin === 'GND2';
  };

  const getPendingWireOrigin = (): { x: number; y: number } | null => {
    if (!pendingWire) return null;
    if (pendingWire.kind === 'board') {
      const bp = BOARD_PIN_MAP.get(pendingWire.boardPinId);
      return bp ? { x: bp.x, y: bp.y } : null;
    }
    const comp = components.find((c) => c.id === pendingWire.compId);
    return comp ? getCompPinPos(comp, pendingWire.pinId) : null;
  };

  const pendingOrigin = getPendingWireOrigin();

  // Track which board pins are wired for glowing sockets
  const wiredBoardPins = useMemo(() => new Set(wires.map((w) => w.toBoardPin)), [wires]);

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-5 space-y-4 pb-24">
      <PageHeaderBar
        title="Arduino Uno Etkileşimli Devre & Kablolama Laboratuvarı"
        subtitle="Bileşen ekle, sürükle, pinlere tıklayıp renkli jumper kablo bağla ve gerçek Arduino C++ kodu çalıştır"
        onBack={onBack || (() => {})}
        aiQuestion={`Bu Arduino Uno devresindeki C++ kodu ve pin bağlantıları nasıl çalışıyor? Bana basitçe anlatır mısın?`}
        aiTopic={`Arduino: ${preset.title}`}
        aiCode={code}
      />

      {/* Preset Strip + Run Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-[#111827] px-3.5 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1">
            Hazır Devreler:
          </span>
          {CIRCUITS.map((c, idx) => {
            const active = idx === circuitIdx;
            const lvl = SKILL_LEVELS[c.level];
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => loadPreset(idx)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition cursor-pointer ${
                  active
                    ? 'bg-emerald-600 border-emerald-500 text-white'
                    : 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-300'
                }`}
              >
                <span>{lvl.emoji}</span>
                <span>{c.title}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          {!board.running ? (
            <button
              type="button"
              onClick={handleStart}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Devreyi Başlat
            </button>
          ) : (
            <button
              type="button"
              onClick={handleStop}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition cursor-pointer"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
              Durdur
            </button>
          )}
          <button
            type="button"
            onClick={() => loadPreset(circuitIdx)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs text-slate-300 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Sıfırla
          </button>
        </div>
      </div>

      {/* Main Layout: Wide Workbench Left (7 cols) + Code & Serial Right (5 cols) */}
      <div className="grid xl:grid-cols-12 gap-4 items-start">
        {/* LEFT (7 cols): Component Palette + Tinkercad/Wokwi Wiring Workbench */}
        <div className="xl:col-span-7 space-y-3">
          {/* Component Add Bar + Wire Color Bar */}
          <div className="rounded-xl border border-slate-800 bg-[#111827] p-3 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                <Plus className="w-3.5 h-3.5 text-emerald-400" />
                <span>Bileşen Ekle (Tıkla &amp; Tezgaha Koy):</span>
              </div>

              {/* Jumper Wire Color Picker */}
              <div className="flex items-center gap-1.5 text-xs">
                <Cable className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-slate-400 text-[11px]">Kablo Rengi:</span>
                {WIRE_COLORS.map((wc) => (
                  <button
                    key={wc.id}
                    type="button"
                    onClick={() => setWireColor(wc.id)}
                    title={wc.label}
                    className={`w-4 h-4 rounded-full border transition cursor-pointer ${
                      wireColor === wc.id ? 'border-white scale-125' : 'border-slate-600'
                    }`}
                    style={{ backgroundColor: wc.id }}
                  />
                ))}
                {wires.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      sound.click();
                      setWires([]);
                    }}
                    className="ml-2 px-2 py-0.5 rounded bg-slate-900 hover:bg-rose-950 border border-slate-700 text-[10px] text-rose-300 cursor-pointer"
                  >
                    Kabloları Temizle
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {PALETTE_ITEMS.map((item, i) => (
                <button
                  key={`${item.type}-${i}`}
                  type="button"
                  onClick={() => handleAddComponent(item)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/40 text-xs font-medium text-slate-200 transition cursor-pointer"
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            <div className="text-[11px] text-slate-400 flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-800/80">
              <span>
                {pendingWire ? (
                  <strong className="text-amber-300">
                    ⚡ Kablo ucu aktif! Şimdi hedef pine tıkla (İptal için ESC).
                  </strong>
                ) : (
                  '💡 Kablo çekmek için önce bir bileşen pinine, sonra Arduino pinine tıkla. Silmek için kablonun üzerine tıkla.'
                )}
              </span>
              <span className="font-mono text-slate-500">
                {components.length} bileşen · {wires.length} kablo
              </span>
            </div>
          </div>

          {/* Interactive SVG + HTML Workbench Canvas */}
          <div className="rounded-xl border border-slate-800 bg-[#0b1322] p-2 overflow-x-auto shadow-xl">
            <div
              className="relative mx-auto select-none rounded-lg border border-slate-800 overflow-hidden"
              style={{
                width: `${CANVAS_W}px`,
                height: `${CANVAS_H}px`,
                backgroundImage:
                  'radial-gradient(circle, rgba(148,163,184,0.16) 1px, transparent 1px)',
                backgroundSize: '18px 18px',
                backgroundColor: '#09101d',
              }}
              onMouseMove={(e) => {
                const pt = toSvgPoint(e.clientX, e.clientY);
                if (pendingWire) {
                  setCursorSvg(pt);
                }
                const drag = compDragRef.current;
                if (drag) {
                  const dx = pt.x - drag.startSvgX;
                  const dy = pt.y - drag.startSvgY;
                  setComponents((prev) =>
                    prev.map((c) => {
                      if (c.id !== drag.id) return c;
                      const sz = COMP_SIZE[c.type];
                      return {
                        ...c,
                        x: Math.max(8, Math.min(CANVAS_W - sz.w - 8, Math.round(drag.origX + dx))),
                        y: Math.max(8, Math.min(UNO_Y - sz.h - 14, Math.round(drag.origY + dy))),
                      };
                    })
                  );
                }
              }}
              onMouseUp={() => {
                compDragRef.current = null;
              }}
              onMouseLeave={() => {
                compDragRef.current = null;
              }}
              onClick={() => {
                if (pendingWire) setPendingWire(null);
              }}
            >
              {/* Arduino Uno R3 Board Visual */}
              <div
                className="absolute rounded-xl border-2 border-teal-500/60 bg-gradient-to-br from-teal-950 via-slate-900 to-teal-950 shadow-2xl pointer-events-none"
                style={{ left: `${UNO_X}px`, top: `${UNO_Y}px`, width: `${UNO_W}px`, height: `${UNO_H}px` }}
              >
                {/* USB Port & Power Barrel */}
                <div className="absolute -left-3 top-6 w-8 h-12 rounded bg-slate-300 border border-slate-500 shadow" />
                <div className="absolute -left-2 bottom-5 w-7 h-9 rounded bg-slate-800 border border-slate-600" />

                {/* Top Pin Labels */}
                {TOP_PIN_SPECS.map((spec, idx) => (
                  <span
                    key={spec.id}
                    className="absolute text-[9px] font-mono font-bold text-slate-200 -translate-x-1/2"
                    style={{ left: `${64 + idx * 24}px`, top: '26px' }}
                  >
                    {spec.label}
                  </span>
                ))}

                {/* Center MCU Chip & Power LED */}
                <div className="absolute inset-x-10 top-12 bottom-12 flex items-center justify-between px-4">
                  <div className="space-y-0.5">
                    <div className="text-xs font-black tracking-wider text-teal-300 flex items-center gap-1.5">
                      <Cpu className="w-4 h-4" />
                      <span>ARDUINO UNO R3</span>
                    </div>
                    <div className="text-[10px] font-mono text-slate-400">
                      ATmega328P · {board.running ? 'GÜÇ AKTİF (5V)' : 'BEKLEMEDE'}
                    </div>
                  </div>
                  <div className="w-24 h-8 rounded bg-slate-950 border border-slate-700 flex items-center justify-center text-[9px] font-mono text-slate-400">
                    MEGA328P
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-mono">
                    <span className="flex items-center gap-1 text-emerald-300">
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${
                          board.running
                            ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]'
                            : 'bg-slate-700'
                        }`}
                      />
                      ON
                    </span>
                    <span className="flex items-center gap-1 text-amber-300">
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${
                          board.digitalPins[13]
                            ? 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]'
                            : 'bg-slate-700'
                        }`}
                      />
                      L
                    </span>
                  </div>
                </div>

                {/* Bottom Pin Labels */}
                {BOTTOM_PIN_SPECS.map((spec, idx) => (
                  <span
                    key={spec.id}
                    className="absolute text-[9px] font-mono font-bold text-slate-200 -translate-x-1/2"
                    style={{ left: `${128 + idx * 28}px`, bottom: '24px' }}
                  >
                    {spec.label}
                  </span>
                ))}
              </div>

              {/* Placed Interactive Components */}
              {components.map((comp) => {
                const sz = COMP_SIZE[comp.type];
                const isSel = selectedCompId === comp.id;

                // Resolve live pin bindings for visual feedback
                const ledPin = comp.type === 'led' ? getPinNumForCompPin(comp.id, '+') : null;
                const ledGndOk = comp.type === 'led' ? isGroundConnected(comp.id) : true;
                const ledPwm =
                  ledPin !== null && ledGndOk
                    ? board.pwmPins[ledPin] ?? (board.digitalPins[ledPin] ? 255 : 0)
                    : 0;
                const ledIntensity = ledPwm / 255;

                const rgbPins =
                  comp.type === 'rgb-led'
                    ? {
                        r: getPinNumForCompPin(comp.id, 'R'),
                        g: getPinNumForCompPin(comp.id, 'G'),
                        b: getPinNumForCompPin(comp.id, 'B'),
                        gnd: isGroundConnected(comp.id),
                      }
                    : null;
                const rgbVals = rgbPins && rgbPins.gnd
                  ? {
                      r: rgbPins.r ? board.pwmPins[rgbPins.r] ?? (board.digitalPins[rgbPins.r] ? 255 : 0) : 0,
                      g: rgbPins.g ? board.pwmPins[rgbPins.g] ?? (board.digitalPins[rgbPins.g] ? 255 : 0) : 0,
                      b: rgbPins.b ? board.pwmPins[rgbPins.b] ?? (board.digitalPins[rgbPins.b] ? 255 : 0) : 0,
                    }
                  : { r: 0, g: 0, b: 0 };

                const buzzerPin = comp.type === 'buzzer' ? getPinNumForCompPin(comp.id, 'SIG') : null;
                const buzzerGnd = comp.type === 'buzzer' ? isGroundConnected(comp.id) : false;
                const activeHz =
                  buzzerPin !== null && buzzerGnd
                    ? board.buzzerPins[buzzerPin] ?? board.buzzerFreq
                    : 0;

                const servoPin = comp.type === 'servo' ? getPinNumForCompPin(comp.id, 'SIG') : null;
                const activeServoAngle =
                  servoPin !== null
                    ? board.servoPins[servoPin] ?? (board.servoAttachedPin === servoPin ? board.servoAngle : 90)
                    : 90;

                const ledFillMap: Record<string, string> = {
                  red: '#ef4444',
                  amber: '#f59e0b',
                  emerald: '#10b981',
                  sky: '#38bdf8',
                };
                const ledFill = ledFillMap[comp.color || 'red'] || '#ef4444';

                return (
                  <div
                    key={comp.id}
                    onMouseDown={(e) => {
                      e.stopPropagation();
                      setSelectedCompId(comp.id);
                      const pt = toSvgPoint(e.clientX, e.clientY);
                      compDragRef.current = {
                        id: comp.id,
                        startSvgX: pt.x,
                        startSvgY: pt.y,
                        origX: comp.x,
                        origY: comp.y,
                      };
                    }}
                    style={{
                      left: `${comp.x}px`,
                      top: `${comp.y}px`,
                      width: `${sz.w}px`,
                      height: `${sz.h}px`,
                    }}
                    className={`absolute rounded-xl border bg-slate-900/95 p-2 flex flex-col justify-between cursor-grab active:cursor-grabbing z-10 ${
                      isSel ? 'border-emerald-400 ring-1 ring-emerald-400/50' : 'border-slate-700'
                    }`}
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between gap-1 text-[10px] font-bold text-slate-200">
                      <span className="truncate">{comp.label}</span>
                      <button
                        type="button"
                        onMouseDown={(e) => e.stopPropagation()}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteComponent(comp.id);
                        }}
                        className="text-slate-500 hover:text-rose-400 cursor-pointer"
                        title="Bileşeni sil"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Visual Body */}
                    <div className="flex-1 flex flex-col items-center justify-center">
                      {comp.type === 'led' && (
                        <>
                          <div
                            className="w-7 h-7 rounded-full border-2 border-slate-500 transition-all"
                            style={{
                              backgroundColor: ledIntensity > 0 ? ledFill : '#1e293b',
                              opacity: ledIntensity > 0 ? Math.max(0.35, ledIntensity) : 0.7,
                              boxShadow:
                                ledIntensity > 0
                                  ? `0 0 ${Math.round(18 * ledIntensity)}px ${ledFill}`
                                  : undefined,
                            }}
                          />
                          <div className="text-[9px] font-mono text-slate-400 mt-1">
                            {ledPin === null
                              ? '+ Pin bağla'
                              : !ledGndOk
                              ? 'GND bağla!'
                              : `D${ledPin} (${Math.round(ledIntensity * 100)}%)`}
                          </div>
                        </>
                      )}

                      {comp.type === 'rgb-led' && (
                        <div
                          className="w-8 h-8 rounded-full border-2 border-slate-500 transition-all"
                          style={{
                            backgroundColor: `rgb(${rgbVals.r}, ${rgbVals.g}, ${rgbVals.b})`,
                            boxShadow:
                              rgbVals.r + rgbVals.g + rgbVals.b > 0
                                ? `0 0 16px rgb(${rgbVals.r}, ${rgbVals.g}, ${rgbVals.b})`
                                : undefined,
                          }}
                        />
                      )}

                      {comp.type === 'button' && (
                        <button
                          type="button"
                          onMouseDown={(e) => {
                            e.stopPropagation();
                            setBtnPressedMap((prev) => ({ ...prev, [comp.id]: true }));
                          }}
                          onMouseUp={(e) => {
                            e.stopPropagation();
                            setBtnPressedMap((prev) => ({ ...prev, [comp.id]: false }));
                          }}
                          onMouseLeave={() => {
                            if (btnPressedMap[comp.id]) {
                              setBtnPressedMap((prev) => ({ ...prev, [comp.id]: false }));
                            }
                          }}
                          className={`px-3 py-1.5 rounded-lg text-[10px] font-bold border transition cursor-pointer ${
                            btnPressedMap[comp.id]
                              ? 'bg-emerald-500 border-emerald-300 text-slate-950 scale-95'
                              : 'bg-slate-800 border-slate-600 text-slate-200 hover:bg-slate-700'
                          }`}
                        >
                          {btnPressedMap[comp.id] ? 'BASILI!' : 'BASILI TUT'}
                        </button>
                      )}

                      {comp.type === 'potentiometer' && (
                        <div className="w-full space-y-0.5" onMouseDown={(e) => e.stopPropagation()}>
                          <input
                            type="range"
                            min={0}
                            max={1023}
                            value={potValMap[comp.id] ?? 512}
                            onChange={(e) =>
                              setPotValMap((prev) => ({ ...prev, [comp.id]: Number(e.target.value) }))
                            }
                            className="w-full accent-emerald-400 cursor-pointer"
                          />
                          <div className="text-[9px] font-mono text-center text-emerald-300">
                            Değer: {potValMap[comp.id] ?? 512}
                          </div>
                        </div>
                      )}

                      {comp.type === 'buzzer' && (
                        <div className="text-center">
                          <Volume2
                            className={`w-6 h-6 mx-auto ${
                              activeHz > 0 ? 'text-amber-400 animate-pulse' : 'text-slate-500'
                            }`}
                          />
                          <div className="text-[9px] font-mono text-amber-300 mt-0.5">
                            {activeHz > 0 ? `${activeHz} Hz` : 'Sessiz'}
                          </div>
                        </div>
                      )}

                      {comp.type === 'servo' && (
                        <div className="flex flex-col items-center">
                          <div className="relative w-11 h-11 rounded-full border border-slate-600 bg-slate-950 flex items-center justify-center">
                            <div
                              className="absolute w-1 h-5 bg-amber-400 rounded-full origin-bottom transition-transform duration-150"
                              style={{
                                bottom: '50%',
                                transform: `rotate(${activeServoAngle - 90}deg)`,
                              }}
                            />
                            <div className="w-2.5 h-2.5 rounded-full bg-slate-300 z-10" />
                          </div>
                          <span className="text-[9px] font-mono text-sky-300 mt-0.5">
                            {activeServoAngle}°
                          </span>
                        </div>
                      )}

                      {comp.type === 'ultrasonic' && (
                        <div className="w-full space-y-0.5" onMouseDown={(e) => e.stopPropagation()}>
                          <input
                            type="range"
                            min={2}
                            max={200}
                            value={distanceMap[comp.id] ?? 48}
                            onChange={(e) =>
                              setDistanceMap((prev) => ({ ...prev, [comp.id]: Number(e.target.value) }))
                            }
                            className="w-full accent-cyan-400 cursor-pointer"
                          />
                          <div className="text-[9px] font-mono text-center text-cyan-300">
                            {distanceMap[comp.id] ?? 48} cm
                          </div>
                        </div>
                      )}

                      {comp.type === 'lcd' && (
                        <div className="w-full rounded bg-[#143d22] border border-emerald-700 px-1.5 py-1 font-mono text-[10px] leading-tight text-emerald-200 overflow-hidden">
                          <div className="truncate">{board.lcdLines[0] || '                '}</div>
                          <div className="truncate">{board.lcdLines[1] || '                '}</div>
                        </div>
                      )}
                    </div>

                    {/* Component Pin Labels */}
                    <div className="relative h-3.5 text-[8.5px] font-mono text-slate-400">
                      {(COMP_PINS[comp.type] || []).map((pin) => (
                        <span
                          key={pin.id}
                          className="absolute -translate-x-1/2 bottom-0"
                          style={{ left: `${pin.offsetX}px` }}
                        >
                          {pin.label}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}

              {/* SVG Wire Layer + Clickable Pin Sockets (overlaying canvas) */}
              <svg
                ref={svgRef}
                viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
                className="absolute inset-0 w-full h-full pointer-events-none z-20"
              >
                {/* Existing Wires */}
                {wires.map((w) => {
                  const comp = components.find((c) => c.id === w.fromCompId);
                  const bp = BOARD_PIN_MAP.get(w.toBoardPin);
                  if (!comp || !bp) return null;
                  const start = getCompPinPos(comp, w.fromPin);
                  const midY = (start.y + bp.y) / 2;
                  const pathD = `M ${start.x} ${start.y} C ${start.x} ${midY + 25}, ${bp.x} ${midY - 25}, ${bp.x} ${bp.y}`;
                  return (
                    <g
                      key={w.id}
                      className="pointer-events-auto cursor-pointer group"
                      onClick={(e) => {
                        e.stopPropagation();
                        sound.click();
                        setWires((prev) => prev.filter((item) => item.id !== w.id));
                      }}
                    >
                      <title>Kabloyu silmek için tıkla ({comp.label}.{w.fromPin} → {w.toBoardPin})</title>
                      <path d={pathD} fill="none" stroke="transparent" strokeWidth={12} />
                      <path
                        d={pathD}
                        fill="none"
                        stroke={w.color}
                        strokeWidth={3.2}
                        strokeLinecap="round"
                        className="group-hover:opacity-60 transition"
                      />
                    </g>
                  );
                })}

                {/* Live Pending Wire Preview */}
                {pendingOrigin && cursorSvg && (
                  <path
                    d={`M ${pendingOrigin.x} ${pendingOrigin.y} Q ${pendingOrigin.x} ${cursorSvg.y}, ${cursorSvg.x} ${cursorSvg.y}`}
                    fill="none"
                    stroke={wireColor}
                    strokeWidth={3}
                    strokeDasharray="6 4"
                    strokeLinecap="round"
                  />
                )}

                {/* Arduino Board Pin Sockets */}
                {BOARD_PINS.map((bp) => {
                  const isPending = pendingWire?.kind === 'board' && pendingWire.boardPinId === bp.id;
                  const isWired = wiredBoardPins.has(bp.id);
                  const activeHigh = bp.pinNum !== null && Boolean(board.digitalPins[bp.pinNum]);
                  return (
                    <circle
                      key={bp.id}
                      cx={bp.x}
                      cy={bp.y}
                      r={isPending ? 7 : 5.5}
                      fill={
                        isPending
                          ? '#fbbf24'
                          : activeHigh
                          ? '#34d399'
                          : isWired
                          ? '#38bdf8'
                          : '#0f172a'
                      }
                      stroke={isPending ? '#ffffff' : bp.kind === 'power' ? '#ef4444' : bp.kind === 'gnd' ? '#94a3b8' : '#2dd4bf'}
                      strokeWidth={2}
                      className="pointer-events-auto cursor-crosshair hover:r-[7px]"
                      onClick={(e) => handleClickBoardPin(e, bp.id)}
                    >
                      <title>{bp.id} pinine kablo bağla</title>
                    </circle>
                  );
                })}

                {/* Component Pin Sockets */}
                {components.map((comp) =>
                  (COMP_PINS[comp.type] || []).map((pin) => {
                    const pos = getCompPinPos(comp, pin.id);
                    const isPending =
                      pendingWire?.kind === 'comp' &&
                      pendingWire.compId === comp.id &&
                      pendingWire.pinId === pin.id;
                    const isWired = wires.some((w) => w.fromCompId === comp.id && w.fromPin === pin.id);
                    return (
                      <circle
                        key={`${comp.id}_${pin.id}`}
                        cx={pos.x}
                        cy={pos.y}
                        r={isPending ? 7 : 5.5}
                        fill={isPending ? '#fbbf24' : isWired ? '#34d399' : '#1e293b'}
                        stroke={isPending ? '#ffffff' : '#94a3b8'}
                        strokeWidth={2}
                        className="pointer-events-auto cursor-crosshair"
                        onClick={(e) => handleClickCompPin(e, comp.id, pin.id)}
                      >
                        <title>{comp.label} · {pin.id} pinine kablo bağla</title>
                      </circle>
                    );
                  })
                )}
              </svg>
            </div>
          </div>
        </div>

        {/* RIGHT (5 cols): Arduino C++ Editor + Quick Snippets + Serial Monitor */}
        <div className="xl:col-span-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
              <Activity className="w-4 h-4 text-emerald-400" />
              <span>sketch.ino (Arduino C++)</span>
              {board.running && (
                <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-[10px]">
                  Tur #{board.cycleCount}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                sound.click();
                emitMascotEvent({
                  openChat: true,
                  mood: 'thinking',
                  question: 'Bu Arduino kodumda pinMode, loop ve bağlı pinler nasıl çalışıyor? Anlatır mısın?',
                  contextTopic: preset.title,
                  contextCode: code,
                  aiMode: 'review',
                });
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-indigo-300 text-[11px] font-semibold cursor-pointer"
            >
              <Bot className="w-3.5 h-3.5" />
              Kod Hoca AI&apos;a Sor
            </button>
          </div>

          <CodeEditor
            value={code}
            onChange={(next) => {
              setCode(next);
              if (board.running) handleStop();
            }}
            language="cpp"
            allowedLanguages={['cpp']}
            onRun={handleStart}
            runLabel={board.running ? 'Yeniden Başlat' : 'Devreyi Başlat'}
            minHeight="310px"
          />

          {/* Quick Arduino Snippets */}
          <div className="rounded-xl border border-slate-800 bg-[#111827] p-2.5 flex flex-wrap gap-1.5">
            {QUICK_SNIPPETS.map((sn) => (
              <button
                key={sn.label}
                type="button"
                onClick={() => {
                  sound.click();
                  setCode((prev) => `${prev.trimEnd()}\n${sn.code}\n`);
                }}
                className="px-2 py-1 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[11px] font-mono text-emerald-300 cursor-pointer"
              >
                + {sn.label}
              </button>
            ))}
          </div>

          {errorMsg && (
            <div className="rounded-xl border border-rose-500/40 bg-rose-950/50 px-3.5 py-2.5 text-xs text-rose-200 font-mono">
              ❌ {errorMsg}
            </div>
          )}

          {/* Serial Monitor */}
          <div className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden">
            <div className="px-3.5 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                Seri Monitör (9600 baud)
              </span>
              <button
                type="button"
                onClick={() => setBoard((prev) => ({ ...prev, serialLines: [] }))}
                className="text-[11px] text-slate-400 hover:text-white cursor-pointer"
              >
                Temizle
              </button>
            </div>
            <div className="p-3 h-36 overflow-y-auto font-mono text-xs space-y-1 text-emerald-300">
              {board.serialLines.length === 0 ? (
                <div className="text-slate-500">
                  `Serial.println(...)` çıktıları burada gerçek zamanlı akacak...
                </div>
              ) : (
                board.serialLines.map((line, i) => <div key={i}>&gt; {line}</div>)
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
