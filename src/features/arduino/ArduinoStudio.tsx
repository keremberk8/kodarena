import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PlayerProfile, SkillLevel, SKILL_LEVELS } from '../../types';
import {
  ArduinoBoardState,
  ArduinoBoardType,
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
  Maximize2,
  Minimize2,
  Play,
  Plus,
  RotateCcw,
  Square,
  Terminal,
  Trash2,
  Zap,
} from 'lucide-react';

interface ArduinoCircuitPreset {
  id: string;
  title: string;
  level: SkillLevel;
  board: ArduinoBoardType;
  subtitle: string;
  components: ArduinoPlacedComponent[];
  wires: ArduinoWire[];
  code: string;
}

interface BoardPinDef {
  id: string;
  label: string;
  pinNum: number | null;
  x: number;
  y: number;
  row: 'top' | 'bottom';
  kind: 'digital' | 'pwm' | 'analog' | 'power' | 'gnd';
}

interface BoardGeometry {
  id: ArduinoBoardType;
  name: string;
  mcu: string;
  x: number;
  y: number;
  w: number;
  h: number;
  pins: BoardPinDef[];
}

const CANVAS_W = 1060;
const CANVAS_H = 660;

const BASE_TOP_PINS: { id: string; label: string; pinNum: number | null; kind: BoardPinDef['kind'] }[] = [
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

const MEGA_EXTRA_TOP: { id: string; label: string; pinNum: number; kind: BoardPinDef['kind'] }[] = [
  { id: 'D22', label: '22', pinNum: 22, kind: 'digital' },
  { id: 'D23', label: '23', pinNum: 23, kind: 'digital' },
  { id: 'D24', label: '24', pinNum: 24, kind: 'digital' },
  { id: 'D25', label: '25', pinNum: 25, kind: 'digital' },
  { id: 'D26', label: '26', pinNum: 26, kind: 'digital' },
  { id: 'D27', label: '27', pinNum: 27, kind: 'digital' },
];

const UNO_BOTTOM_PINS: { id: string; label: string; pinNum: number | null; kind: BoardPinDef['kind'] }[] = [
  { id: '5V', label: '5V', pinNum: null, kind: 'power' },
  { id: 'GND2', label: 'GND', pinNum: null, kind: 'gnd' },
  { id: 'A0', label: 'A0', pinNum: 14, kind: 'analog' },
  { id: 'A1', label: 'A1', pinNum: 15, kind: 'analog' },
  { id: 'A2', label: 'A2', pinNum: 16, kind: 'analog' },
  { id: 'A3', label: 'A3', pinNum: 17, kind: 'analog' },
  { id: 'A4', label: 'A4', pinNum: 18, kind: 'analog' },
  { id: 'A5', label: 'A5', pinNum: 19, kind: 'analog' },
];

const EXT_BOTTOM_PINS: { id: string; label: string; pinNum: number | null; kind: BoardPinDef['kind'] }[] = [
  ...UNO_BOTTOM_PINS,
  { id: 'A6', label: 'A6', pinNum: 20, kind: 'analog' },
  { id: 'A7', label: 'A7', pinNum: 21, kind: 'analog' },
];

function getBoardGeometry(boardType: ArduinoBoardType): BoardGeometry {
  if (boardType === 'nano') {
    const x = 330;
    const y = 485;
    const w = 400;
    const h = 148;
    return {
      id: 'nano',
      name: 'Arduino Nano',
      mcu: 'ATmega328P · 14 Digital · 8 Analog (A0-A7)',
      x,
      y,
      w,
      h,
      pins: [
        ...BASE_TOP_PINS.map((s, idx) => ({ ...s, x: x + 64 + idx * 25, y: y + 14, row: 'top' as const })),
        ...EXT_BOTTOM_PINS.map((s, idx) => ({ ...s, x: x + 94 + idx * 28, y: y + h - 14, row: 'bottom' as const })),
      ],
    };
  }
  if (boardType === 'mega') {
    const x = 215;
    const y = 450;
    const w = 630;
    const h = 186;
    const topAll = [...BASE_TOP_PINS, ...MEGA_EXTRA_TOP];
    return {
      id: 'mega',
      name: 'Arduino Mega 2560',
      mcu: 'ATmega2560 · Ekstra Pinler D22-D27 · A0-A7',
      x,
      y,
      w,
      h,
      pins: [
        ...topAll.map((s, idx) => ({ ...s, x: x + 64 + idx * 29, y: y + 14, row: 'top' as const })),
        ...EXT_BOTTOM_PINS.map((s, idx) => ({ ...s, x: x + 160 + idx * 36, y: y + h - 14, row: 'bottom' as const })),
      ],
    };
  }
  const x = 325;
  const y = 450;
  const w = 410;
  const h = 186;
  return {
    id: 'uno',
    name: 'Arduino Uno R3',
    mcu: 'ATmega328P · 14 Digital · 6 Analog (A0-A5)',
    x,
    y,
    w,
    h,
    pins: [
      ...BASE_TOP_PINS.map((s, idx) => ({ ...s, x: x + 68 + idx * 25, y: y + 14, row: 'top' as const })),
      ...UNO_BOTTOM_PINS.map((s, idx) => ({ ...s, x: x + 132 + idx * 30, y: y + h - 14, row: 'bottom' as const })),
    ],
  };
}

const COMP_PINS: Record<ArduinoComponentType, { id: string; label: string; offsetX: number }[]> = {
  led: [
    { id: '+', label: '+', offsetX: 34 },
    { id: 'GND', label: 'GND', offsetX: 78 },
  ],
  'rgb-led': [
    { id: 'R', label: 'R', offsetX: 22 },
    { id: 'G', label: 'G', offsetX: 48 },
    { id: 'B', label: 'B', offsetX: 74 },
    { id: 'GND', label: 'GND', offsetX: 104 },
  ],
  button: [
    { id: 'SIG', label: 'SIG', offsetX: 36 },
    { id: '5V', label: '5V', offsetX: 86 },
  ],
  switch: [
    { id: 'SIG', label: 'SIG', offsetX: 36 },
    { id: '5V', label: '5V', offsetX: 86 },
  ],
  potentiometer: [
    { id: 'SIG', label: 'A-OUT', offsetX: 32 },
    { id: '5V', label: '5V', offsetX: 74 },
    { id: 'GND', label: 'GND', offsetX: 112 },
  ],
  ldr: [
    { id: 'SIG', label: 'A-OUT', offsetX: 32 },
    { id: '5V', label: '5V', offsetX: 74 },
    { id: 'GND', label: 'GND', offsetX: 112 },
  ],
  dht11: [
    { id: 'DATA', label: 'DATA', offsetX: 34 },
    { id: '5V', label: '5V', offsetX: 76 },
    { id: 'GND', label: 'GND', offsetX: 114 },
  ],
  pir: [
    { id: 'SIG', label: 'OUT', offsetX: 34 },
    { id: '5V', label: '5V', offsetX: 74 },
    { id: 'GND', label: 'GND', offsetX: 110 },
  ],
  buzzer: [
    { id: 'SIG', label: '+', offsetX: 38 },
    { id: 'GND', label: 'GND', offsetX: 84 },
  ],
  servo: [
    { id: 'SIG', label: 'PWM', offsetX: 32 },
    { id: '5V', label: '5V', offsetX: 74 },
    { id: 'GND', label: 'GND', offsetX: 112 },
  ],
  ultrasonic: [
    { id: 'TRIG', label: 'TRIG', offsetX: 42 },
    { id: 'ECHO', label: 'ECHO', offsetX: 98 },
  ],
  lcd: [
    { id: 'SDA', label: 'SDA', offsetX: 36 },
    { id: 'SCL', label: 'SCL', offsetX: 82 },
    { id: '5V', label: '5V', offsetX: 128 },
    { id: 'GND', label: 'GND', offsetX: 170 },
  ],
  sevenseg: [
    { id: 'SIG', label: 'IN', offsetX: 36 },
    { id: '5V', label: '5V', offsetX: 72 },
    { id: 'GND', label: 'GND', offsetX: 106 },
  ],
  relay: [
    { id: 'IN', label: 'IN', offsetX: 34 },
    { id: '5V', label: 'VCC', offsetX: 74 },
    { id: 'GND', label: 'GND', offsetX: 112 },
  ],
  motor: [
    { id: 'SIG', label: 'PWM', offsetX: 38 },
    { id: 'GND', label: 'GND', offsetX: 90 },
  ],
  oled: [
    { id: 'SDA', label: 'SDA', offsetX: 32 },
    { id: 'SCL', label: 'SCL', offsetX: 68 },
    { id: '5V', label: 'VCC', offsetX: 104 },
    { id: 'GND', label: 'GND', offsetX: 140 },
  ],
  joystick: [
    { id: 'SIG', label: 'VRx', offsetX: 34 },
    { id: '5V', label: '5V', offsetX: 76 },
    { id: 'GND', label: 'GND', offsetX: 116 },
  ],
  soil: [
    { id: 'SIG', label: 'A0', offsetX: 34 },
    { id: '5V', label: 'VCC', offsetX: 74 },
    { id: 'GND', label: 'GND', offsetX: 112 },
  ],
  gas: [
    { id: 'SIG', label: 'AOUT', offsetX: 34 },
    { id: '5V', label: 'VCC', offsetX: 76 },
    { id: 'GND', label: 'GND', offsetX: 114 },
  ],
  stepper: [
    { id: 'SIG', label: 'IN1', offsetX: 38 },
    { id: '5V', label: '5V', offsetX: 76 },
    { id: 'GND', label: 'GND', offsetX: 112 },
  ],
  neopixel: [
    { id: 'SIG', label: 'DIN', offsetX: 36 },
    { id: '5V', label: '5V', offsetX: 90 },
    { id: 'GND', label: 'GND', offsetX: 140 },
  ],
};

const COMP_SIZE: Record<ArduinoComponentType, { w: number; h: number }> = {
  led: { w: 112, h: 116 },
  'rgb-led': { w: 132, h: 118 },
  button: { w: 124, h: 108 },
  switch: { w: 124, h: 108 },
  potentiometer: { w: 146, h: 118 },
  ldr: { w: 146, h: 118 },
  dht11: { w: 148, h: 126 },
  pir: { w: 142, h: 112 },
  buzzer: { w: 124, h: 116 },
  servo: { w: 144, h: 126 },
  ultrasonic: { w: 142, h: 118 },
  lcd: { w: 206, h: 118 },
  sevenseg: { w: 136, h: 122 },
  relay: { w: 144, h: 116 },
  motor: { w: 130, h: 122 },
  oled: { w: 172, h: 122 },
  joystick: { w: 148, h: 126 },
  soil: { w: 144, h: 122 },
  gas: { w: 146, h: 122 },
  stepper: { w: 146, h: 126 },
  neopixel: { w: 176, h: 114 },
};

const WIRE_COLORS = [
  { id: '#ef4444', label: 'Kırmızı' },
  { id: '#1e293b', label: 'Siyah' },
  { id: '#22c55e', label: 'Yeşil' },
  { id: '#eab308', label: 'Sarı' },
  { id: '#3b82f6', label: 'Mavi' },
  { id: '#f97316', label: 'Turuncu' },
];

const PALETTE_GROUPS: {
  title: string;
  items: { type: ArduinoComponentType; label: string; icon: string; color?: string }[];
}[] = [
  {
    title: 'Işık & Ekran',
    items: [
      { type: 'led', label: 'Kırmızı LED', icon: '🔴', color: 'red' },
      { type: 'led', label: 'Sarı LED', icon: '🟡', color: 'amber' },
      { type: 'led', label: 'Yeşil LED', icon: '🟢', color: 'emerald' },
      { type: 'led', label: 'Mavi LED', icon: '🔵', color: 'sky' },
      { type: 'rgb-led', label: 'RGB LED', icon: '🌈' },
      { type: 'sevenseg', label: '7-Segment', icon: '8️⃣' },
      { type: 'lcd', label: '16×2 LCD', icon: '📟' },
      { type: 'oled', label: 'OLED 0.96"', icon: '🖥️' },
      { type: 'neopixel', label: 'NeoPixel Şerit', icon: '✨' },
    ],
  },
  {
    title: 'Giriş & Sensör',
    items: [
      { type: 'button', label: 'Push Buton', icon: '🔘' },
      { type: 'switch', label: 'Anahtar (Switch)', icon: '🔀' },
      { type: 'potentiometer', label: 'Potansiyometre', icon: '🎛️' },
      { type: 'joystick', label: 'XY Joystick', icon: '🕹️' },
      { type: 'ldr', label: 'LDR Işık', icon: '☀️' },
      { type: 'dht11', label: 'DHT11 Isı/Nem', icon: '🌡️' },
      { type: 'soil', label: 'Toprak Nem', icon: '🌱' },
      { type: 'gas', label: 'MQ-2 Gaz/Duman', icon: '💨' },
      { type: 'pir', label: 'PIR Hareket', icon: '🏃' },
      { type: 'ultrasonic', label: 'HC-SR04 Mesafe', icon: '📏' },
    ],
  },
  {
    title: 'Motor, Ses & Güç',
    items: [
      { type: 'buzzer', label: 'Piezo Buzzer', icon: '🔊' },
      { type: 'servo', label: 'Servo Motor', icon: '⚙️' },
      { type: 'stepper', label: 'Step Motor', icon: '🛞' },
      { type: 'relay', label: '5V Röle', icon: '🔌' },
      { type: 'motor', label: 'DC Motor / Fan', icon: '🌀' },
    ],
  },
];

const CIRCUITS: ArduinoCircuitPreset[] = [
  {
    id: 'blank',
    title: 'Boş Tezgah (Sıfırdan)',
    level: 'baslangic',
    board: 'uno',
    subtitle: 'Bileşen ekle, kablo çek veya ⚡ Test ile elle tetikle',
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
    title: 'LED Blink',
    level: 'baslangic',
    board: 'uno',
    subtitle: 'D13 Kırmızı LED + GND',
    components: [{ id: 'c_led13', type: 'led', label: 'Kırmızı LED', x: 170, y: 55, color: 'red' }],
    wires: [
      { id: 'w1', color: '#ef4444', fromCompId: 'c_led13', fromPin: '+', toBoardPin: 'D13' },
      { id: 'w2', color: '#1e293b', fromCompId: 'c_led13', fromPin: 'GND', toBoardPin: 'GND' },
    ],
    code: `void setup() {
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
    title: 'Trafik Lambası',
    level: 'baslangic',
    board: 'uno',
    subtitle: 'D13 Kırmızı · D12 Sarı · D11 Yeşil',
    components: [
      { id: 'tl_r', type: 'led', label: 'Kırmızı', x: 110, y: 45, color: 'red' },
      { id: 'tl_y', type: 'led', label: 'Sarı', x: 280, y: 45, color: 'amber' },
      { id: 'tl_g', type: 'led', label: 'Yeşil', x: 450, y: 45, color: 'emerald' },
    ],
    wires: [
      { id: 'w_r1', color: '#ef4444', fromCompId: 'tl_r', fromPin: '+', toBoardPin: 'D13' },
      { id: 'w_r2', color: '#1e293b', fromCompId: 'tl_r', fromPin: 'GND', toBoardPin: 'GND' },
      { id: 'w_y1', color: '#eab308', fromCompId: 'tl_y', fromPin: '+', toBoardPin: 'D12' },
      { id: 'w_y2', color: '#1e293b', fromCompId: 'tl_y', fromPin: 'GND', toBoardPin: 'GND' },
      { id: 'w_g1', color: '#22c55e', fromCompId: 'tl_g', fromPin: '+', toBoardPin: 'D11' },
      { id: 'w_g2', color: '#1e293b', fromCompId: 'tl_g', fromPin: 'GND', toBoardPin: 'GND' },
    ],
    code: `int kirmizi = 13, sari = 12, yesil = 11;

void setup() {
  pinMode(kirmizi, OUTPUT);
  pinMode(sari, OUTPUT);
  pinMode(yesil, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  digitalWrite(kirmizi, HIGH); digitalWrite(sari, LOW); digitalWrite(yesil, LOW);
  Serial.println("KIRMIZI - DUR!");
  delay(1100);
  digitalWrite(kirmizi, LOW); digitalWrite(sari, HIGH);
  Serial.println("SARI - HAZIRLAN");
  delay(600);
  digitalWrite(sari, LOW); digitalWrite(yesil, HIGH);
  Serial.println("YESIL - GEC!");
  delay(1100);
}`,
  },
  {
    id: 'button_alarm',
    title: 'Buton & Buzzer',
    level: 'orta',
    board: 'nano',
    subtitle: 'Nano · D2 Buton + D8 Buzzer + D13 LED',
    components: [
      { id: 'ba_btn', type: 'button', label: 'Alarm Butonu', x: 560, y: 50 },
      { id: 'ba_buz', type: 'buzzer', label: 'Piezo Buzzer', x: 350, y: 50 },
      { id: 'ba_led', type: 'led', label: 'Alarm LED', x: 150, y: 50, color: 'red' },
    ],
    wires: [
      { id: 'w_b1', color: '#3b82f6', fromCompId: 'ba_btn', fromPin: 'SIG', toBoardPin: 'D2' },
      { id: 'w_b2', color: '#ef4444', fromCompId: 'ba_btn', fromPin: '5V', toBoardPin: '5V' },
      { id: 'w_z1', color: '#f97316', fromCompId: 'ba_buz', fromPin: 'SIG', toBoardPin: 'D8' },
      { id: 'w_z2', color: '#1e293b', fromCompId: 'ba_buz', fromPin: 'GND', toBoardPin: 'GND' },
      { id: 'w_l1', color: '#ef4444', fromCompId: 'ba_led', fromPin: '+', toBoardPin: 'D13' },
      { id: 'w_l2', color: '#1e293b', fromCompId: 'ba_led', fromPin: 'GND', toBoardPin: 'GND' },
    ],
    code: `const int BUTON = 2, BUZZER = 8, LED = 13;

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
    title: 'Pot & Servo',
    level: 'orta',
    board: 'uno',
    subtitle: 'A0 Pot + D6 PWM LED + D9 Servo',
    components: [
      { id: 'ps_pot', type: 'potentiometer', label: 'Potansiyometre', x: 95, y: 120 },
      { id: 'ps_led', type: 'led', label: 'PWM LED', x: 350, y: 40, color: 'sky' },
      { id: 'ps_srv', type: 'servo', label: 'Servo Motor', x: 545, y: 40 },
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
  Serial.println("A0=" + okunan + " | LED=" + parlaklik + " | Servo=" + aci);
  delay(140);
}`,
  },
  {
    id: 'smart_home',
    title: 'Akıllı Ev (Mega)',
    level: 'ileri',
    board: 'mega',
    subtitle: 'Mega 2560 · PIR + DHT11 + Röle + Fan + 7-Seg',
    components: [
      { id: 'sh_pir', type: 'pir', label: 'PIR Hareket', x: 40, y: 40 },
      { id: 'sh_dht', type: 'dht11', label: 'DHT11 Isı/Nem', x: 205, y: 40 },
      { id: 'sh_rel', type: 'relay', label: '5V Röle', x: 380, y: 40 },
      { id: 'sh_fan', type: 'motor', label: 'Soğutma Fanı', x: 545, y: 40 },
      { id: 'sh_seg', type: 'sevenseg', label: '7-Segment', x: 695, y: 40 },
    ],
    wires: [
      { id: 'w_sh1', color: '#22c55e', fromCompId: 'sh_pir', fromPin: 'SIG', toBoardPin: 'D4' },
      { id: 'w_sh2', color: '#3b82f6', fromCompId: 'sh_dht', fromPin: 'DATA', toBoardPin: 'D7' },
      { id: 'w_sh3', color: '#eab308', fromCompId: 'sh_rel', fromPin: 'IN', toBoardPin: 'D22' },
      { id: 'w_sh4', color: '#1e293b', fromCompId: 'sh_rel', fromPin: 'GND', toBoardPin: 'GND' },
      { id: 'w_sh5', color: '#ef4444', fromCompId: 'sh_fan', fromPin: 'SIG', toBoardPin: 'D6' },
      { id: 'w_sh6', color: '#1e293b', fromCompId: 'sh_fan', fromPin: 'GND', toBoardPin: 'GND' },
      { id: 'w_sh7', color: '#f97316', fromCompId: 'sh_seg', fromPin: 'SIG', toBoardPin: 'D23' },
    ],
    code: `// Arduino Mega 2560 - Akilli Ev Otomasyonu
void setup() {
  pinMode(4, INPUT);    // PIR Hareket
  pinMode(22, OUTPUT);  // Role (Mega D22)
  pinMode(6, OUTPUT);   // DC Fan PWM
  Serial.begin(9600);
}

void loop() {
  int hareket = digitalRead(4);
  int isi = okuSicaklik();
  if (hareket == HIGH) {
    digitalWrite(22, HIGH);
    ekranYaz(1);
    Serial.println("Hareket algilandi! Role ACILDI");
  } else {
    digitalWrite(22, LOW);
    ekranYaz(0);
  }
  if (isi >= 28) {
    analogWrite(6, 220);
    Serial.println("Sicaklik " + isi + "C -> Fan calisiyor!");
  } else {
    analogWrite(6, 0);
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
  { label: 'okuSicaklik()', code: 'int t = okuSicaklik();' },
  { label: 'ekranYaz(5);', code: 'ekranYaz(5);' },
  { label: 'servo.write(90);', code: 'servo.write(90);' },
  { label: 'tone(8, 880);', code: 'tone(8, 880);' },
  { label: 'lcd.print(...);', code: 'lcd.setCursor(0, 0);\nlcd.print("Merhaba!");' },
];

type PendingWireStart =
  | { kind: 'comp'; compId: string; pinId: string }
  | { kind: 'board'; boardPinId: string }
  | null;

interface ManualTriggerState {
  active?: boolean; // LED, Relay, Motor, Buzzer, RGB, LCD
  angle?: number; // Servo
  digit?: number; // 7-Segment
}

export const ArduinoStudio: React.FC<{
  profile: PlayerProfile;
  onUpdateProfile: (updater: (p: PlayerProfile) => PlayerProfile) => void;
  onBack?: () => void;
}> = ({ profile, onUpdateProfile, onBack }) => {
  const [circuitIdx, setCircuitIdx] = useState(1);
  const preset = CIRCUITS[circuitIdx];

  const [boardType, setBoardType] = useState<ArduinoBoardType>(preset.board);
  const boardGeo = useMemo(() => getBoardGeometry(boardType), [boardType]);
  const boardPinMap = useMemo(
    () => new Map(boardGeo.pins.map((p) => [p.id, p])),
    [boardGeo]
  );

  const [components, setComponents] = useState<ArduinoPlacedComponent[]>(() =>
    preset.components.map((c) => ({ ...c }))
  );
  const [wires, setWires] = useState<ArduinoWire[]>(() => preset.wires.map((w) => ({ ...w })));
  const [code, setCode] = useState(preset.code);
  const [board, setBoard] = useState<ArduinoBoardState>(() => createInitialBoardState());
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [errorLine, setErrorLine] = useState<number | null>(null);
  const [mobilePane, setMobilePane] = useState<'palette' | 'workbench' | 'code'>('workbench');

  // Live sensor states (per component)
  const [btnPressedMap, setBtnPressedMap] = useState<Record<string, boolean>>({});
  const [potValMap, setPotValMap] = useState<Record<string, number>>({});
  const [distanceMap, setDistanceMap] = useState<Record<string, number>>({});
  const [tempMap, setTempMap] = useState<Record<string, number>>({});
  const [humidityMap, setHumidityMap] = useState<Record<string, number>>({});

  // Manual output override/test trigger state (per component)
  const [manualMap, setManualMap] = useState<Record<string, ManualTriggerState>>({});

  // Wire creation & dragging
  const [wireColor, setWireColor] = useState<string>('#ef4444');
  const [pendingWire, setPendingWire] = useState<PendingWireStart>(null);
  const [cursorSvg, setCursorSvg] = useState<{ x: number; y: number } | null>(null);
  const [selectedCompId, setSelectedCompId] = useState<string | null>(null);

  // 2.5D / 3D Perspective Camera State
  const [view3D, setView3D] = useState<boolean>(true);
  const [wideWorkbench, setWideWorkbench] = useState<boolean>(false);
  const [camRotateX, setCamRotateX] = useState<number>(28);
  const [camRotateY, setCamRotateY] = useState<number>(-10);
  const [camZoom, setCamZoom] = useState<number>(1);
  const [orbitMode, setOrbitMode] = useState<boolean>(false);
  const [isOrbitDragging, setIsOrbitDragging] = useState<boolean>(false);
  const workbenchScrollRef = useRef<HTMLDivElement | null>(null);
  const panDragRef = useRef<{
    startX: number;
    startY: number;
    origScrollLeft: number;
    origScrollTop: number;
  } | null>(null);
  const orbitDragRef = useRef<{
    startX: number;
    startY: number;
    origRotX: number;
    origRotY: number;
  } | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const compDragRef = useRef<{
    id: string;
    startSvgX: number;
    startSvgY: number;
    origX: number;
    origY: number;
  } | null>(null);
  const controllerRef = useRef<ArduinoSimController | null>(null);

  // Build dynamic sensor inputs from placed components + wires
  const buildSensorInputs = useCallback((): ArduinoSensorInputs => {
    const buttonByPin: Record<number, boolean> = {};
    const analogByPin: Record<number, number> = {};
    let fallbackBtn = false;
    let fallbackA0 = 512;
    let fallbackA1 = 256;
    let fallbackDist = 48;
    let fallbackTemp = 24;
    let fallbackHum = 55;

    for (const comp of components) {
      if (comp.type === 'button' || comp.type === 'switch' || comp.type === 'pir') {
        const isPressed = Boolean(btnPressedMap[comp.id]);
        if (isPressed) fallbackBtn = true;
        const sigWire = wires.find((w) => w.fromCompId === comp.id && w.fromPin === 'SIG');
        const bPin = sigWire ? boardPinMap.get(sigWire.toBoardPin) : null;
        if (bPin && bPin.pinNum !== null) {
          buttonByPin[bPin.pinNum] = isPressed;
        }
      } else if (
        comp.type === 'potentiometer' ||
        comp.type === 'ldr' ||
        comp.type === 'joystick' ||
        comp.type === 'soil' ||
        comp.type === 'gas'
      ) {
        const val = potValMap[comp.id] ?? 512;
        const sigWire = wires.find((w) => w.fromCompId === comp.id && w.fromPin === 'SIG');
        const bPin = sigWire ? boardPinMap.get(sigWire.toBoardPin) : null;
        if (bPin && bPin.pinNum !== null) {
          analogByPin[bPin.pinNum] = val;
          if (bPin.pinNum === 14) fallbackA0 = val;
          if (bPin.pinNum === 15) fallbackA1 = val;
        } else {
          fallbackA0 = val;
        }
      } else if (comp.type === 'ultrasonic') {
        fallbackDist = distanceMap[comp.id] ?? 48;
      } else if (comp.type === 'dht11') {
        fallbackTemp = tempMap[comp.id] ?? 26;
        fallbackHum = humidityMap[comp.id] ?? 58;
      }
    }

    return {
      buttonPressed: fallbackBtn,
      analogA0: fallbackA0,
      analogA1: fallbackA1,
      distanceCm: fallbackDist,
      tempC: fallbackTemp,
      humidity: fallbackHum,
      buttonByPin,
      analogByPin,
    };
  }, [components, wires, boardPinMap, btnPressedMap, potValMap, distanceMap, tempMap, humidityMap]);

  const inputsRef = useRef<ArduinoSensorInputs>(buildSensorInputs());
  inputsRef.current = buildSensorInputs();

  // Web Audio Buzzer synth (works both for simulation and manual buzzer trigger!)
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const manualBuzzerActive = useMemo(
    () =>
      components.some(
        (c) => c.type === 'buzzer' && Boolean(manualMap[c.id]?.active)
      ),
    [components, manualMap]
  );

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
      // Ignore audio cleanup errors
    }
  };

  useEffect(() => {
    const activeFreq = manualBuzzerActive
      ? 880
      : board.running && board.buzzerFreq > 0
      ? board.buzzerFreq
      : 0;

    if (!profile.soundEnabled || activeFreq <= 0) {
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
      oscRef.current.frequency.setValueAtTime(activeFreq, ctx.currentTime);
    } catch {
      // Ignore AudioContext restriction
    }
  }, [board.buzzerFreq, board.running, manualBuzzerActive, profile.soundEnabled]);

  useEffect(() => {
    return () => {
      controllerRef.current?.stop();
      stopBuzzerAudio();
    };
  }, []);

  // Delete selected component with Delete / Backspace + ESC cancels pending wire
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPendingWire(null);
        return;
      }
      if (!selectedCompId) return;
      if (e.key !== 'Delete' && e.key !== 'Backspace') return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toUpperCase() || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) {
        return;
      }
      e.preventDefault();
      sound.click();
      setComponents((prev) => prev.filter((c) => c.id !== selectedCompId));
      setWires((prev) => prev.filter((w) => w.fromCompId !== selectedCompId));
      setSelectedCompId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedCompId]);

  const toSvgPoint = (clientX: number, clientY: number): { x: number; y: number } => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const ctm = typeof svg.getScreenCTM === 'function' ? svg.getScreenCTM() : null;
    if (ctm && typeof DOMPoint !== 'undefined') {
      try {
        const pt = new DOMPoint(clientX, clientY).matrixTransform(ctm.inverse());
        if (Number.isFinite(pt.x) && Number.isFinite(pt.y)) {
          return { x: pt.x, y: pt.y };
        }
      } catch {
        // fallback to rect projection
      }
    }
    const rect = svg.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / Math.max(1, rect.width)) * CANVAS_W,
      y: ((clientY - rect.top) / Math.max(1, rect.height)) * CANVAS_H,
    };
  };

  useEffect(() => {
    const onPointerMove = (ev: PointerEvent) => {
      const pDrag = panDragRef.current;
      if (pDrag && workbenchScrollRef.current) {
        const dx = ev.clientX - pDrag.startX;
        const dy = ev.clientY - pDrag.startY;
        workbenchScrollRef.current.scrollLeft = pDrag.origScrollLeft - dx;
        workbenchScrollRef.current.scrollTop = pDrag.origScrollTop - dy;
        return;
      }
      const oDrag = orbitDragRef.current;
      if (oDrag) {
        const dx = ev.clientX - oDrag.startX;
        const dy = ev.clientY - oDrag.startY;
        setCamRotateY(Math.max(-45, Math.min(45, oDrag.origRotY + dx * 0.28)));
        setCamRotateX(Math.max(0, Math.min(58, oDrag.origRotX - dy * 0.28)));
        return;
      }
      const drag = compDragRef.current;
      if (drag) {
        const pt = toSvgPoint(ev.clientX, ev.clientY);
        const dx = pt.x - drag.startSvgX;
        const dy = pt.y - drag.startSvgY;
        setComponents((prev) =>
          prev.map((c) => {
            if (c.id !== drag.id) return c;
            const sz = COMP_SIZE[c.type];
            return {
              ...c,
              x: Math.max(8, Math.min(CANVAS_W - sz.w - 8, Math.round(drag.origX + dx))),
              y: Math.max(8, Math.min(boardGeo.y - sz.h - 10, Math.round(drag.origY + dy))),
            };
          })
        );
      }
    };

    const onPointerUp = () => {
      compDragRef.current = null;
      panDragRef.current = null;
      if (orbitDragRef.current) {
        orbitDragRef.current = null;
        setIsOrbitDragging(false);
      }
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  }, [boardGeo.y]);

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
    setErrorLine(null);
    setManualMap({});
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
        const lm = err.match(/(?:Satır|line)\s*(\d+)/i);
        setErrorLine(lm ? parseInt(lm[1], 10) : 1);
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
    setBoardType(p.board);
    setComponents(p.components.map((c) => ({ ...c })));
    setWires(p.wires.map((w) => ({ ...w })));
    setCode(p.code);
    setBoard(createInitialBoardState());
    setErrorMsg(null);
    setErrorLine(null);
    setPendingWire(null);
    setSelectedCompId(null);
    setBtnPressedMap({});
    setManualMap({});
  };

  const handleSwitchBoard = (nextBoard: ArduinoBoardType) => {
    if (nextBoard === boardType) return;
    sound.click();
    const nextGeo = getBoardGeometry(nextBoard);
    const validPins = new Set(nextGeo.pins.map((p) => p.id));
    setBoardType(nextBoard);
    setWires((prev) => prev.filter((w) => validPins.has(w.toBoardPin)));
    setPendingWire(null);
  };

  const handleAddComponent = (item: { type: ArduinoComponentType; label: string; color?: string }) => {
    sound.click();
    const sz = COMP_SIZE[item.type];
    const id = `cmp_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    const x = Math.min(CANVAS_W - sz.w - 16, 32 + (components.length % 5) * 155);
    const y = Math.min(boardGeo.y - sz.h - 20, 22 + Math.floor(components.length / 5) * 135);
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
    setMobilePane('workbench');
  };

  const handleDeleteComponent = (id: string) => {
    sound.click();
    setComponents((prev) => prev.filter((c) => c.id !== id));
    setWires((prev) => prev.filter((w) => w.fromCompId !== id));
    if (selectedCompId === id) setSelectedCompId(null);
  };

  const handleToggleManualTrigger = (comp: ArduinoPlacedComponent) => {
    sound.click();
    setManualMap((prev) => {
      const cur = prev[comp.id] || {};
      if (comp.type === 'servo') {
        const nextAngle = ((cur.angle ?? 0) + 45) % 225;
        return { ...prev, [comp.id]: { ...cur, angle: nextAngle > 180 ? 0 : nextAngle } };
      }
      if (comp.type === 'sevenseg') {
        const nextDigit = ((cur.digit ?? -1) + 1) % 10;
        return { ...prev, [comp.id]: { ...cur, digit: nextDigit } };
      }
      return { ...prev, [comp.id]: { ...cur, active: !cur.active } };
    });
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
    return boardPinMap.get(w.toBoardPin)?.pinNum ?? null;
  };

  const isGroundConnected = (compId: string): boolean => {
    const w = wires.find((item) => item.fromCompId === compId && item.fromPin === 'GND');
    if (!w) return false;
    return w.toBoardPin === 'GND' || w.toBoardPin === 'GND2';
  };

  const pendingOrigin = useMemo(() => {
    if (!pendingWire) return null;
    if (pendingWire.kind === 'board') {
      const bp = boardPinMap.get(pendingWire.boardPinId);
      return bp ? { x: bp.x, y: bp.y } : null;
    }
    const comp = components.find((c) => c.id === pendingWire.compId);
    return comp ? getCompPinPos(comp, pendingWire.pinId) : null;
  }, [pendingWire, boardPinMap, components]);

  const wiredBoardPins = useMemo(() => new Set(wires.map((w) => w.toBoardPin)), [wires]);

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-5 space-y-4 pb-24 overflow-x-clip">
      <PageHeaderBar
        title="Arduino Devre, Kart & Kablolama Laboratuvarı"
        subtitle="Uno R3 / Nano / Mega 2560 seç · 21 farklı modül ekle, kablo çek, ⚡ Test ile elle tetikle veya C++ kodunu çalıştır"
        onBack={onBack || (() => {})}
        aiQuestion={`Bu ${boardGeo.name} devresindeki C++ kodu ve modül pin bağlantıları nasıl çalışıyor? Bana basitçe anlatır mısın?`}
        aiTopic={`Arduino (${boardGeo.name}): ${preset.title}`}
        aiCode={code}
      />

      {/* Preset Strip + Board Switcher + Run Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-[#111827] px-3.5 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1">
            Devreler:
          </span>
          {CIRCUITS.map((c, idx) => {
            const active = idx === circuitIdx;
            const lvl = SKILL_LEVELS[c.level];
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => loadPreset(idx)}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition cursor-pointer ${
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

        <div className="flex flex-wrap items-center gap-2">
          {/* Board Switcher */}
          <div className="inline-flex items-center rounded-lg bg-slate-950 border border-slate-800 p-0.5 text-xs">
            {(
              [
                { id: 'uno', label: 'Uno R3' },
                { id: 'nano', label: 'Nano' },
                { id: 'mega', label: 'Mega 2560' },
              ] as { id: ArduinoBoardType; label: string }[]
            ).map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => handleSwitchBoard(b.id)}
                className={`px-2.5 py-1 rounded-md font-semibold transition cursor-pointer ${
                  boardType === b.id
                    ? 'bg-teal-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>

          {!board.running ? (
            <button
              type="button"
              onClick={handleStart}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Başlat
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

      {/* Dedicated Mobile 3-Tab Switcher (< xl) */}
      <div className="xl:hidden grid grid-cols-3 gap-1.5 rounded-xl border border-slate-800 bg-[#111827] p-1.5">
        {(
          [
            { id: 'palette', label: '🧰 Modüller' },
            { id: 'workbench', label: '🔌 Devre Tezgahı' },
            { id: 'code', label: '💻 Kod & Seri Port' },
          ] as const
        ).map((tab) => {
          const active = mobilePane === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                sound.click();
                setMobilePane(tab.id);
              }}
              className={`px-2 py-2 rounded-lg text-xs font-semibold transition cursor-pointer text-center truncate ${
                active
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        {/* LEFT (8 cols or 12 wide): Categorized Module Palette + Workbench */}
        <div
          className={`${
            mobilePane === 'palette' || mobilePane === 'workbench' ? 'block' : 'hidden xl:block'
          } ${wideWorkbench ? 'xl:col-span-12' : 'xl:col-span-8'} min-w-0 space-y-3`}
        >
          <div className={`${mobilePane === 'palette' ? 'block' : 'hidden xl:block'} rounded-xl border border-slate-800 bg-[#111827] p-3 space-y-2.5`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                <Plus className="w-3.5 h-3.5 text-emerald-400" />
                <span>Modül Paleti (21 Farklı Modül — Tıkla &amp; Tezgaha Ekle):</span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <Cable className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-slate-400 text-[11px]">Kablo:</span>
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
                    Kabloları Sil
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              {PALETTE_GROUPS.map((grp) => (
                <div key={grp.title} className="flex flex-wrap items-center gap-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 w-full sm:w-24 shrink-0">
                    {grp.title}:
                  </span>
                  {grp.items.map((item, i) => (
                    <button
                      key={`${item.type}-${i}`}
                      type="button"
                      onClick={() => handleAddComponent(item)}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/40 text-[11px] font-medium text-slate-200 transition cursor-pointer"
                    >
                      <span>{item.icon}</span>
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              ))}
            </div>

            <div className="text-[11px] text-slate-400 flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-800/80">
              <span>
                {pendingWire ? (
                  <strong className="text-amber-300">
                    ⚡ Kablo ucu aktif! Şimdi hedef pine tıkla (İptal: ESC).
                  </strong>
                ) : (
                  '💡 Pinlere tıklayıp kablo bağla, modül kartındaki ⚡ Test ile elle tetikle, seçili modülü Delete ile sil.'
                )}
              </span>
              <span className="font-mono text-slate-500">
                {boardGeo.name} · {components.length} modül · {wires.length} kablo
              </span>
            </div>
          </div>

          {/* 2D / 2.5D 3D Perspective Camera Toolbar */}
          <div className={`${mobilePane === 'workbench' ? 'flex' : 'hidden xl:flex'} min-w-0 max-w-full rounded-xl border border-slate-800 bg-[#111827] px-3 py-2 flex-wrap items-center justify-between gap-2`}>
            <div className="flex flex-wrap items-center gap-1.5 min-w-0 max-w-full">
              <div className="inline-flex flex-wrap rounded-lg bg-slate-950 border border-slate-800 p-0.5 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    setView3D(false);
                    setOrbitMode(false);
                  }}
                  className={`px-2.5 py-1.5 sm:py-1 rounded-md transition cursor-pointer ${
                    !view3D ? 'bg-sky-500 text-slate-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  2D Düz
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    setView3D(true);
                  }}
                  className={`px-2.5 py-1.5 sm:py-1 rounded-md transition cursor-pointer ${
                    view3D ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  🧊 3D Perspektif
                </button>
              </div>

              {view3D && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      sound.click();
                      setOrbitMode((v) => !v);
                    }}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 sm:py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer whitespace-normal text-left ${
                      orbitMode
                        ? 'bg-amber-400 text-slate-950 border-amber-300'
                        : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-700'
                    }`}
                    title="Aktifken tezgah üzerinde sürükleyerek devreyi 3D döndürebilirsin"
                  >
                    <span>🔄 Kamera Döndür (Sürükle)</span>
                  </button>

                  <div className="inline-flex flex-wrap items-center gap-1 text-[10px] font-semibold">
                    <button
                      type="button"
                      onClick={() => {
                        sound.click();
                        setCamRotateX(28);
                        setCamRotateY(-10);
                      }}
                      className="px-2 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 cursor-pointer"
                    >
                      İzometrik
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        sound.click();
                        setCamRotateX(10);
                        setCamRotateY(0);
                      }}
                      className="px-2 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 cursor-pointer"
                    >
                      Üst Açı
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        sound.click();
                        setCamRotateX(34);
                        setCamRotateY(16);
                      }}
                      className="px-2 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 cursor-pointer"
                    >
                      Sağ Açı
                    </button>
                  </div>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
              {view3D && (
                <span className="hidden md:inline text-[10px] text-slate-400 mr-1">
                  X:{Math.round(camRotateX)}° Y:{Math.round(camRotateY)}°
                </span>
              )}
              <button
                type="button"
                onClick={() => setCamZoom((z) => Math.max(0.72, Number((z - 0.08).toFixed(2))))}
                className="w-6 h-6 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 cursor-pointer"
                title="Uzaklaştır"
              >
                -
              </button>
              <span className="w-10 text-center text-slate-300">{Math.round(camZoom * 100)}%</span>
              <button
                type="button"
                onClick={() => setCamZoom((z) => Math.min(1.2, Number((z + 0.08).toFixed(2))))}
                className="w-6 h-6 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 cursor-pointer"
                title="Yakınlaştır"
              >
                +
              </button>
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setCamRotateX(28);
                  setCamRotateY(-10);
                  setCamZoom(1);
                }}
                className="px-2 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-[10px] font-sans cursor-pointer"
              >
                Sıfırla
              </button>
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setWideWorkbench((v) => !v);
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-[10px] font-sans font-bold border transition cursor-pointer ${
                  wideWorkbench
                    ? 'bg-indigo-500/25 border-indigo-400 text-indigo-200'
                    : 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-300'
                }`}
                title="Tezgahı tam genişliğe büyüt/küçült"
              >
                {wideWorkbench ? (
                  <>
                    <Minimize2 className="w-3 h-3" /> Normal Görünüm
                  </>
                ) : (
                  <>
                    <Maximize2 className="w-3 h-3" /> Geniş Tezgah
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Interactive Workbench (2D / 2.5D Rotatable 3D Stage) */}
          <div
            ref={workbenchScrollRef}
            onContextMenu={(e) => e.preventDefault()}
            className={`${mobilePane === 'workbench' ? 'block' : 'hidden xl:block'} rounded-xl border border-slate-800 bg-[#0b1322] p-2 sm:p-4 overflow-x-auto ${
              orbitMode && view3D ? 'cursor-grab active:cursor-grabbing touch-none' : ''
            }`}
            style={{ perspective: '1150px' }}
            onPointerDown={(e) => {
              if (e.pointerType === 'mouse' && e.button === 2) {
                e.preventDefault();
                if (view3D) {
                  setIsOrbitDragging(true);
                  orbitDragRef.current = {
                    startX: e.clientX,
                    startY: e.clientY,
                    origRotX: camRotateX,
                    origRotY: camRotateY,
                  };
                } else if (workbenchScrollRef.current) {
                  panDragRef.current = {
                    startX: e.clientX,
                    startY: e.clientY,
                    origScrollLeft: workbenchScrollRef.current.scrollLeft,
                    origScrollTop: workbenchScrollRef.current.scrollTop,
                  };
                }
                return;
              }
              if (e.pointerType === 'mouse' && e.button !== 0) return;
              if (view3D && (orbitMode || e.shiftKey)) {
                e.preventDefault();
                setIsOrbitDragging(true);
                orbitDragRef.current = {
                  startX: e.clientX,
                  startY: e.clientY,
                  origRotX: camRotateX,
                  origRotY: camRotateY,
                };
              }
            }}
          >
            <div
              className="relative mx-auto select-none rounded-lg border border-slate-700/80 overflow-hidden"
              style={{
                width: `${CANVAS_W}px`,
                height: `${CANVAS_H}px`,
                backgroundImage:
                  'radial-gradient(circle, rgba(148,163,184,0.16) 1px, transparent 1px)',
                backgroundSize: '18px 18px',
                backgroundColor: '#09101d',
                transform: view3D
                  ? `rotateX(${camRotateX}deg) rotateY(${camRotateY}deg) scale(${camZoom})`
                  : `scale(${camZoom})`,
                transformStyle: 'preserve-3d',
                transformOrigin: 'center center',
                transition: isOrbitDragging
                  ? 'none'
                  : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                boxShadow: view3D
                  ? '0 28px 50px -12px rgba(2,6,23,0.92), 0 10px 0 0 rgba(15,23,42,0.95)'
                  : undefined,
              }}
              onPointerMove={(e) => {
                if (orbitDragRef.current || (view3D && orbitMode)) return;
                if (pendingWire) {
                  setCursorSvg(toSvgPoint(e.clientX, e.clientY));
                }
              }}
              onClick={() => {
                if (orbitMode) return;
                if (pendingWire) setPendingWire(null);
                setSelectedCompId(null);
              }}
            >
              {/* Arduino Board Visual (Uno / Nano / Mega) — Gerçekçi PCB & Bileşenler */}
              <div
                className={`absolute rounded-xl border-2 pointer-events-none ${
                  boardType === 'nano'
                    ? 'border-sky-400/70 bg-gradient-to-br from-[#0c4a6e] via-[#075985] to-[#082f49]'
                    : boardType === 'mega'
                    ? 'border-teal-400/70 bg-gradient-to-br from-[#0f5156] via-[#0d3b42] to-[#08262b]'
                    : 'border-teal-400/70 bg-gradient-to-br from-[#0d5c63] via-[#0a434a] to-[#072b30]'
                }`}
                style={{
                  left: `${boardGeo.x}px`,
                  top: `${boardGeo.y}px`,
                  width: `${boardGeo.w}px`,
                  height: `${boardGeo.h}px`,
                  transform: view3D ? 'translateZ(10px)' : undefined,
                  boxShadow: view3D
                    ? '0 7px 0 #06282d, 0 15px 26px rgba(0,0,0,0.65)'
                    : '0 4px 14px rgba(0,0,0,0.45)',
                }}
              >
                {/* Gümüş USB Konnektör (Uno/Mega: USB-B, Nano: Mini-USB) */}
                <div
                  className={`absolute -left-3.5 rounded-r bg-gradient-to-b from-slate-200 via-slate-300 to-slate-400 border border-slate-500 shadow-md ${
                    boardType === 'nano' ? 'top-12 w-7 h-9' : 'top-5 w-9 h-14'
                  }`}
                  style={{
                    boxShadow: view3D ? '0 3px 0 #64748b' : undefined,
                  }}
                >
                  <div className="w-1.5 h-6 bg-slate-600/40 rounded-r mt-2 ml-1" />
                </div>

                {/* Siyah DC Güç Jakı (Barrel Jack) */}
                {boardType !== 'nano' && (
                  <div
                    className="absolute -left-2.5 bottom-4 w-8 h-10 rounded-r bg-gradient-to-b from-slate-800 to-slate-950 border border-slate-600"
                    style={{ boxShadow: view3D ? '0 3px 0 #020617' : undefined }}
                  >
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-500/60 mx-auto mt-3.5" />
                  </div>
                )}

                {/* Köşe Montaj Vida Delikleri */}
                <div className="absolute right-2 top-2 w-2.5 h-2.5 rounded-full border-2 border-amber-300/70 bg-slate-950" />
                <div className="absolute right-2 bottom-2 w-2.5 h-2.5 rounded-full border-2 border-amber-300/70 bg-slate-950" />

                {/* Pin Header Siyah Plastik Şeritler */}
                <div
                  className="absolute top-1.5 h-5 rounded bg-slate-950/90 border border-slate-700/80"
                  style={{
                    left: boardType === 'nano' ? '48px' : '48px',
                    right: '24px',
                    boxShadow: view3D ? '0 2px 0 #020617' : undefined,
                  }}
                />
                <div
                  className="absolute bottom-1.5 h-5 rounded bg-slate-950/90 border border-slate-700/80"
                  style={{
                    left: boardType === 'nano' ? '78px' : boardType === 'mega' ? '144px' : '78px',
                    right: '24px',
                    boxShadow: view3D ? '0 2px 0 #020617' : undefined,
                  }}
                />

                {/* Pin Labels */}
                {boardGeo.pins.map((bp) => (
                  <span
                    key={`lbl_${bp.id}`}
                    className="absolute text-[8px] font-mono font-bold text-slate-100 -translate-x-1/2"
                    style={{
                      left: `${bp.x - boardGeo.x}px`,
                      top: bp.row === 'top' ? '26px' : undefined,
                      bottom: bp.row === 'bottom' ? '26px' : undefined,
                    }}
                  >
                    {bp.label}
                  </span>
                ))}

                {/* Center MCU Chip + Reset Button + Crystal + Power LED */}
                <div className="absolute inset-x-10 top-10 bottom-10 flex items-center justify-between px-3 gap-3">
                  {/* Reset Button + Kristal */}
                  <div className="flex flex-col items-center gap-1.5 shrink-0">
                    <div
                      className="w-5 h-5 rounded bg-slate-200 border border-slate-400 flex items-center justify-center"
                      title="Reset"
                    >
                      <div className="w-2.5 h-2.5 rounded-full bg-rose-500 border border-rose-700" />
                    </div>
                    <div className="w-6 h-2.5 rounded-full bg-gradient-to-r from-slate-300 via-white to-slate-400 border border-slate-500" />
                  </div>

                  {/* ATmega DIP / TQFP Mikrodenetleyici Çipi */}
                  <div className="flex flex-col items-center gap-0.5">
                    <div className="text-[10px] font-black tracking-wider text-white flex items-center gap-1">
                      <Cpu className="w-3.5 h-3.5 text-teal-200" />
                      <span>{boardGeo.name.toUpperCase()}</span>
                    </div>
                    <div
                      className="relative px-3 py-1.5 rounded bg-slate-950 border border-slate-700 text-[8.5px] font-mono text-slate-300 flex items-center gap-2"
                      style={{ boxShadow: view3D ? '0 3px 0 #020617' : undefined }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                      <span>{boardType === 'mega' ? 'ATMEGA2560' : 'ATMEGA328P'}</span>
                    </div>
                  </div>

                  {/* ON & L SMD LEDleri */}
                  <div className="flex flex-col gap-1 text-[9px] font-mono shrink-0">
                    <span className="flex items-center gap-1 text-emerald-200">
                      <span
                        className={`w-2.5 h-2.5 rounded-full border border-emerald-950 ${
                          board.running
                            ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.95)]'
                            : 'bg-slate-700'
                        }`}
                      />
                      ON
                    </span>
                    <span className="flex items-center gap-1 text-amber-200">
                      <span
                        className={`w-2.5 h-2.5 rounded-full border border-amber-950 ${
                          board.digitalPins[13]
                            ? 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.95)]'
                            : 'bg-slate-700'
                        }`}
                      />
                      L
                    </span>
                  </div>
                </div>
              </div>

              {/* Placed Interactive Modules */}
              {components.map((comp) => {
                const sz = COMP_SIZE[comp.type];
                const isSel = selectedCompId === comp.id;
                const manual = manualMap[comp.id];

                // LED state (sim OR manual test)
                const ledPin = comp.type === 'led' ? getPinNumForCompPin(comp.id, '+') : null;
                const ledGndOk = comp.type === 'led' ? isGroundConnected(comp.id) : true;
                const simLedPwm =
                  ledPin !== null && ledGndOk
                    ? board.pwmPins[ledPin] ?? (board.digitalPins[ledPin] ? 255 : 0)
                    : 0;
                const ledIntensity = manual?.active ? 1 : simLedPwm / 255;

                // RGB LED
                const rgbPins =
                  comp.type === 'rgb-led'
                    ? {
                        r: getPinNumForCompPin(comp.id, 'R'),
                        g: getPinNumForCompPin(comp.id, 'G'),
                        b: getPinNumForCompPin(comp.id, 'B'),
                        gnd: isGroundConnected(comp.id),
                      }
                    : null;
                const rgbVals = manual?.active
                  ? { r: 236, g: 72, b: 255 }
                  : rgbPins && rgbPins.gnd
                  ? {
                      r: rgbPins.r ? board.pwmPins[rgbPins.r] ?? (board.digitalPins[rgbPins.r] ? 255 : 0) : 0,
                      g: rgbPins.g ? board.pwmPins[rgbPins.g] ?? (board.digitalPins[rgbPins.g] ? 255 : 0) : 0,
                      b: rgbPins.b ? board.pwmPins[rgbPins.b] ?? (board.digitalPins[rgbPins.b] ? 255 : 0) : 0,
                    }
                  : { r: 0, g: 0, b: 0 };

                // Buzzer
                const buzzerPin = comp.type === 'buzzer' ? getPinNumForCompPin(comp.id, 'SIG') : null;
                const buzzerGnd = comp.type === 'buzzer' ? isGroundConnected(comp.id) : false;
                const activeHz = manual?.active
                  ? 880
                  : buzzerPin !== null && buzzerGnd
                  ? board.buzzerPins[buzzerPin] ?? board.buzzerFreq
                  : 0;

                // Servo
                const servoPin = comp.type === 'servo' ? getPinNumForCompPin(comp.id, 'SIG') : null;
                const activeServoAngle =
                  manual?.angle !== undefined
                    ? manual.angle
                    : servoPin !== null
                    ? board.servoPins[servoPin] ?? (board.servoAttachedPin === servoPin ? board.servoAngle : 90)
                    : 90;

                // Relay
                const relayPin = comp.type === 'relay' ? getPinNumForCompPin(comp.id, 'IN') : null;
                const relayOn = Boolean(
                  manual?.active || (relayPin !== null && board.digitalPins[relayPin])
                );

                // DC Motor / Fan
                const motorPin = comp.type === 'motor' ? getPinNumForCompPin(comp.id, 'SIG') : null;
                const motorGnd = comp.type === 'motor' ? isGroundConnected(comp.id) : true;
                const motorPwm = manual?.active
                  ? 255
                  : motorPin !== null && motorGnd
                  ? board.pwmPins[motorPin] ?? (board.digitalPins[motorPin] ? 255 : 0)
                  : 0;

                // 7-Segment
                const segDigit =
                  manual?.digit !== undefined
                    ? manual.digit
                    : board.sevenSegDigit;

                const ledFillMap: Record<string, string> = {
                  red: '#ef4444',
                  amber: '#f59e0b',
                  emerald: '#10b981',
                  sky: '#38bdf8',
                };
                const ledFill = ledFillMap[comp.color || 'red'] || '#ef4444';

                const isOutputModule = [
                  'led',
                  'rgb-led',
                  'buzzer',
                  'servo',
                  'relay',
                  'motor',
                  'sevenseg',
                  'lcd',
                  'oled',
                  'stepper',
                  'neopixel',
                ].includes(comp.type);

                return (
                  <div
                    key={comp.id}
                    onContextMenu={(e) => e.preventDefault()}
                    onPointerDown={(e) => {
                      if (view3D && orbitMode) return;
                      if (e.pointerType === 'mouse' && e.button !== 0 && e.button !== 2) return;
                      e.stopPropagation();
                      if (e.button === 2) e.preventDefault();
                      try {
                        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                      } catch {
                        // Ignore
                      }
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
                    onPointerUp={(e) => {
                      try {
                        if ((e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) {
                          (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
                        }
                      } catch {
                        // Ignore
                      }
                    }}
                    onClick={(e) => e.stopPropagation()}
                    style={{
                      left: `${comp.x}px`,
                      top: `${comp.y}px`,
                      width: `${sz.w}px`,
                      height: `${sz.h}px`,
                      transform: view3D ? `translateZ(${isSel ? 18 : 12}px)` : undefined,
                      boxShadow: view3D
                        ? '0 5px 0 #1e293b, 0 10px 18px rgba(0,0,0,0.52)'
                        : undefined,
                    }}
                    className={`absolute rounded-xl border bg-slate-900/95 p-2 flex flex-col justify-between cursor-grab active:cursor-grabbing touch-none z-10 ${
                      isSel ? 'border-emerald-400 ring-1 ring-emerald-400/50' : 'border-slate-700'
                    }`}
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between gap-1 text-[10px] font-bold text-slate-200">
                      <span className="truncate">{comp.label}</span>
                      <button
                        type="button"
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteComponent(comp.id);
                        }}
                        className="text-slate-500 hover:text-rose-400 cursor-pointer"
                        title="Modülü sil (Delete)"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Visual & Interactive Body — Gerçekçi Parça Görünümleri */}
                    <div className="flex-1 flex flex-col items-center justify-center">
                      {comp.type === 'led' && (
                        <>
                          {/* Kubbeli 5mm LED + Yaka + Metal Bacaklar */}
                          <div className="flex flex-col items-center">
                            <div
                              className="relative w-6 h-7 border border-white/25 transition-all flex items-end justify-center overflow-hidden"
                              style={{
                                borderRadius: '14px 14px 4px 4px',
                                backgroundColor: ledIntensity > 0 ? ledFill : '#334155',
                                opacity: ledIntensity > 0 ? Math.max(0.45, ledIntensity) : 0.85,
                                boxShadow:
                                  ledIntensity > 0
                                    ? `0 0 ${Math.round(20 * ledIntensity)}px ${ledFill}, inset 0 2px 4px rgba(255,255,255,0.6)`
                                    : 'inset 0 2px 4px rgba(255,255,255,0.2)',
                              }}
                            >
                              <div className="w-1 h-3 bg-white/45 rounded-t mb-0.5 mr-1" />
                              <div className="w-1.5 h-2 bg-white/30 rounded-t mb-0.5" />
                            </div>
                            <div
                              className="w-7 h-1.5 rounded-sm border border-white/20"
                              style={{ backgroundColor: ledIntensity > 0 ? ledFill : '#475569' }}
                            />
                            <div className="flex gap-2">
                              <div className="w-0.5 h-2.5 bg-slate-300" />
                              <div className="w-0.5 h-2 bg-slate-400" />
                            </div>
                          </div>
                          <div className="text-[8.5px] font-mono text-slate-400">
                            {manual?.active
                              ? 'ELLE AÇIK'
                              : ledPin === null
                              ? '+ Pin bağla'
                              : !ledGndOk
                              ? 'GND bağla!'
                              : `D${ledPin} (${Math.round(ledIntensity * 100)}%)`}
                          </div>
                        </>
                      )}

                      {comp.type === 'rgb-led' && (
                        <div className="flex flex-col items-center">
                          <div
                            className="w-7 h-8 border border-white/30 transition-all flex items-end justify-center pb-1 gap-0.5"
                            style={{
                              borderRadius: '16px 16px 4px 4px',
                              backgroundColor: `rgba(${Math.max(40, rgbVals.r)}, ${Math.max(45, rgbVals.g)}, ${Math.max(55, rgbVals.b)}, 0.9)`,
                              boxShadow:
                                rgbVals.r + rgbVals.g + rgbVals.b > 0
                                  ? `0 0 18px rgb(${rgbVals.r}, ${rgbVals.g}, ${rgbVals.b}), inset 0 2px 5px rgba(255,255,255,0.5)`
                                  : 'inset 0 2px 5px rgba(255,255,255,0.25)',
                            }}
                          >
                            <span className="w-1 h-2.5 bg-rose-400/80 rounded-t" />
                            <span className="w-1 h-2.5 bg-emerald-400/80 rounded-t" />
                            <span className="w-1 h-2.5 bg-sky-400/80 rounded-t" />
                          </div>
                          <div className="flex gap-1.5">
                            <span className="w-0.5 h-2 bg-slate-300" />
                            <span className="w-0.5 h-2 bg-slate-300" />
                            <span className="w-0.5 h-2 bg-slate-300" />
                            <span className="w-0.5 h-2 bg-slate-300" />
                          </div>
                        </div>
                      )}

                      {comp.type === 'button' && (
                        <button
                          type="button"
                          onPointerDown={(e) => {
                            e.stopPropagation();
                            setBtnPressedMap((prev) => ({ ...prev, [comp.id]: true }));
                          }}
                          onPointerUp={(e) => {
                            e.stopPropagation();
                            setBtnPressedMap((prev) => ({ ...prev, [comp.id]: false }));
                          }}
                          onPointerCancel={() => {
                            if (btnPressedMap[comp.id]) {
                              setBtnPressedMap((prev) => ({ ...prev, [comp.id]: false }));
                            }
                          }}
                          onPointerLeave={() => {
                            if (btnPressedMap[comp.id]) {
                              setBtnPressedMap((prev) => ({ ...prev, [comp.id]: false }));
                            }
                          }}
                          className="group relative w-11 h-11 rounded-md bg-slate-300 border-2 border-slate-500 flex items-center justify-center cursor-pointer shadow touch-none"
                          title="Basılı tutarak tetikle"
                        >
                          <span className="absolute top-0.5 left-0.5 w-1.5 h-1.5 rounded-full bg-slate-700" />
                          <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-slate-700" />
                          <span className="absolute bottom-0.5 left-0.5 w-1.5 h-1.5 rounded-full bg-slate-700" />
                          <span className="absolute bottom-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-slate-700" />
                          <span
                            className={`w-6 h-6 rounded-full border-2 transition-transform ${
                              btnPressedMap[comp.id]
                                ? 'bg-rose-600 border-rose-900 scale-90 translate-y-0.5'
                                : 'bg-rose-500 border-rose-700 shadow-md'
                            }`}
                          />
                        </button>
                      )}

                      {comp.type === 'switch' && (
                        <button
                          type="button"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation();
                            sound.click();
                            setBtnPressedMap((prev) => ({ ...prev, [comp.id]: !prev[comp.id] }));
                          }}
                          className="flex flex-col items-center gap-1 cursor-pointer"
                        >
                          <div className="w-12 h-6 rounded bg-slate-800 border-2 border-slate-400 p-0.5 flex items-center">
                            <div
                              className={`w-5 h-4 rounded-sm transition-transform ${
                                btnPressedMap[comp.id]
                                  ? 'translate-x-5 bg-emerald-400'
                                  : 'translate-x-0 bg-slate-400'
                              }`}
                            />
                          </div>
                          <span className="text-[8.5px] font-mono text-slate-300">
                            {btnPressedMap[comp.id] ? 'ON (HIGH)' : 'OFF (LOW)'}
                          </span>
                        </button>
                      )}

                      {comp.type === 'pir' && (
                        <button
                          type="button"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation();
                            sound.click();
                            setBtnPressedMap((prev) => ({ ...prev, [comp.id]: !prev[comp.id] }));
                          }}
                          className="flex flex-col items-center gap-1 cursor-pointer"
                        >
                          {/* Yeşil HC-SR501 PCB + Beyaz Fresnel Kubbe */}
                          <div className="w-11 h-11 rounded-md bg-emerald-800 border border-emerald-500 flex items-center justify-center p-1">
                            <div
                              className={`w-8 h-8 rounded-full border transition-all ${
                                btnPressedMap[comp.id]
                                  ? 'bg-amber-200 border-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.9)]'
                                  : 'bg-slate-100 border-slate-300'
                              }`}
                              style={{
                                backgroundImage:
                                  'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.95), rgba(148,163,184,0.45))',
                              }}
                            />
                          </div>
                          <span className="text-[8.5px] font-mono text-amber-300">
                            {btnPressedMap[comp.id] ? 'HAREKET!' : 'Tetikle'}
                          </span>
                        </button>
                      )}

                      {comp.type === 'potentiometer' && (
                        <div className="w-full flex flex-col items-center gap-0.5" onPointerDown={(e) => e.stopPropagation()}>
                          {/* Gerçek Döner Potansiyometre Düğmesi */}
                          <div className="w-8 h-8 rounded-full bg-sky-700 border-2 border-slate-400 flex items-center justify-center shadow">
                            <div
                              className="w-5 h-5 rounded-full bg-slate-900 border border-slate-600 relative"
                              style={{
                                transform: `rotate(${Math.round(((potValMap[comp.id] ?? 512) / 1023) * 270 - 135)}deg)`,
                              }}
                            >
                              <div className="w-0.5 h-2 bg-white mx-auto rounded-full" />
                            </div>
                          </div>
                          <input
                            type="range"
                            min={0}
                            max={1023}
                            value={potValMap[comp.id] ?? 512}
                            onChange={(e) =>
                              setPotValMap((prev) => ({ ...prev, [comp.id]: Number(e.target.value) }))
                            }
                            className="w-full h-1.5 accent-emerald-400 cursor-pointer"
                          />
                          <div className="text-[8.5px] font-mono text-emerald-300">
                            {potValMap[comp.id] ?? 512}
                          </div>
                        </div>
                      )}

                      {comp.type === 'ldr' && (
                        <div className="w-full flex flex-col items-center gap-0.5" onPointerDown={(e) => e.stopPropagation()}>
                          {/* Seramik CdS Fotoresistor Kıvrım Yüzeyi */}
                          <div className="w-8 h-7 rounded-full bg-amber-700 border-2 border-amber-300/70 flex flex-col justify-center gap-0.5 px-1.5 shadow">
                            <span className="h-0.5 w-full bg-rose-400 rounded-full" />
                            <span className="h-0.5 w-full bg-rose-400 rounded-full" />
                            <span className="h-0.5 w-full bg-rose-400 rounded-full" />
                          </div>
                          <input
                            type="range"
                            min={0}
                            max={1023}
                            value={potValMap[comp.id] ?? 512}
                            onChange={(e) =>
                              setPotValMap((prev) => ({ ...prev, [comp.id]: Number(e.target.value) }))
                            }
                            className="w-full h-1.5 accent-amber-400 cursor-pointer"
                          />
                          <div className="text-[8.5px] font-mono text-amber-300">
                            Işık: {potValMap[comp.id] ?? 512}
                          </div>
                        </div>
                      )}

                      {comp.type === 'dht11' && (
                        <div className="w-full flex items-center gap-1.5" onPointerDown={(e) => e.stopPropagation()}>
                          {/* Mavi Izgaralı DHT11 Plastik Kasası */}
                          <div className="w-8 h-10 rounded-sm bg-sky-500 border border-sky-300 p-1 grid grid-cols-3 gap-0.5 shrink-0 shadow">
                            {Array.from({ length: 9 }).map((_, idx) => (
                              <span key={idx} className="bg-sky-950/70 rounded-[1px]" />
                            ))}
                          </div>
                          <div className="flex-1 space-y-1 text-[8.5px] font-mono min-w-0">
                            <div className="text-amber-300 truncate">{tempMap[comp.id] ?? 26}°C</div>
                            <input
                              type="range"
                              min={0}
                              max={50}
                              value={tempMap[comp.id] ?? 26}
                              onChange={(e) => setTempMap((prev) => ({ ...prev, [comp.id]: Number(e.target.value) }))}
                              className="w-full h-1.5 accent-amber-400 cursor-pointer"
                            />
                            <div className="text-sky-300 truncate">%{humidityMap[comp.id] ?? 58}</div>
                            <input
                              type="range"
                              min={10}
                              max={95}
                              value={humidityMap[comp.id] ?? 58}
                              onChange={(e) => setHumidityMap((prev) => ({ ...prev, [comp.id]: Number(e.target.value) }))}
                              className="w-full h-1.5 accent-sky-400 cursor-pointer"
                            />
                          </div>
                        </div>
                      )}

                      {comp.type === 'buzzer' && (
                        <div className="flex flex-col items-center">
                          {/* Siyah Silindirik Piezo Buzzer */}
                          <div
                            className={`w-9 h-9 rounded-full bg-slate-950 border-2 flex items-center justify-center relative ${
                              activeHz > 0
                                ? 'border-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.75)]'
                                : 'border-slate-600'
                            }`}
                          >
                            <div className="w-2.5 h-2.5 rounded-full bg-slate-400 border border-slate-700" />
                            <span className="absolute top-0.5 right-1.5 text-[8px] font-bold text-slate-300">+</span>
                          </div>
                          <div className="text-[8.5px] font-mono text-amber-300 mt-0.5">
                            {activeHz > 0 ? `${activeHz} Hz` : 'Sessiz'}
                          </div>
                        </div>
                      )}

                      {comp.type === 'servo' && (
                        <div className="flex flex-col items-center">
                          {/* Mavi SG90 Servo Gövdesi + Dönen Beyaz Kol */}
                          <div className="relative w-14 h-9 rounded bg-sky-600 border border-sky-400 flex items-center justify-center shadow">
                            <span className="absolute -left-2 w-2 h-3 bg-sky-500 border border-sky-400 rounded-l" />
                            <span className="absolute -right-2 w-2 h-3 bg-sky-500 border border-sky-400 rounded-r" />
                            <div className="relative w-6 h-6 rounded-full bg-sky-800 border border-sky-300 flex items-center justify-center">
                              <div
                                className="absolute w-1.5 h-5 bg-white rounded-full origin-bottom transition-transform duration-150 shadow"
                                style={{
                                  bottom: '50%',
                                  transform: `rotate(${activeServoAngle - 90}deg)`,
                                }}
                              />
                              <div className="w-2 h-2 rounded-full bg-slate-300 z-10" />
                            </div>
                          </div>
                          <span className="text-[8.5px] font-mono text-sky-300 mt-0.5">{activeServoAngle}°</span>
                        </div>
                      )}

                      {comp.type === 'ultrasonic' && (
                        <div className="w-full flex flex-col items-center gap-0.5" onPointerDown={(e) => e.stopPropagation()}>
                          {/* Mavi HC-SR04 PCB + Çift Gümüş Ultrasonik Kapsül + Kristal */}
                          <div className="w-24 h-8 rounded bg-sky-700 border border-sky-400 px-1.5 flex items-center justify-between shadow">
                            <div className="w-6 h-6 rounded-full bg-slate-300 border-2 border-slate-500 flex items-center justify-center">
                              <div className="w-3.5 h-3.5 rounded-full bg-slate-700 border border-slate-500" />
                            </div>
                            <div className="w-3 h-1.5 rounded-full bg-slate-200 border border-slate-500" />
                            <div className="w-6 h-6 rounded-full bg-slate-300 border-2 border-slate-500 flex items-center justify-center">
                              <div className="w-3.5 h-3.5 rounded-full bg-slate-700 border border-slate-500" />
                            </div>
                          </div>
                          <input
                            type="range"
                            min={2}
                            max={200}
                            value={distanceMap[comp.id] ?? 48}
                            onChange={(e) =>
                              setDistanceMap((prev) => ({ ...prev, [comp.id]: Number(e.target.value) }))
                            }
                            className="w-full h-1.5 accent-cyan-400 cursor-pointer"
                          />
                          <div className="text-[8.5px] font-mono text-cyan-300">
                            {distanceMap[comp.id] ?? 48} cm
                          </div>
                        </div>
                      )}

                      {comp.type === 'lcd' && (
                        <div className="w-full rounded bg-emerald-950 border-2 border-emerald-700 p-1 shadow-inner">
                          <div className="w-full rounded-sm bg-[#2d7a36] border border-emerald-900 px-1.5 py-0.5 font-mono text-[9.5px] leading-tight text-[#d9f99d] overflow-hidden shadow-inner">
                            <div className="truncate">
                              {manual?.active ? 'LCD TEST OK!    ' : board.lcdLines[0] || '                '}
                            </div>
                            <div className="truncate">
                              {manual?.active ? 'KODARENA UNO/M  ' : board.lcdLines[1] || '                '}
                            </div>
                          </div>
                        </div>
                      )}

                      {comp.type === 'sevenseg' && (
                        <div className="w-10 h-11 rounded bg-slate-950 border-2 border-slate-700 flex items-center justify-center font-mono text-2xl font-black text-rose-500 shadow-inner relative">
                          <span>{segDigit !== null ? segDigit : '-'}</span>
                          <span className="absolute bottom-1 right-1 w-1 h-1 rounded-full bg-rose-400" />
                        </div>
                      )}

                      {comp.type === 'relay' && (
                        <div className="flex items-center gap-1.5">
                          {/* Mavi SRD-05VDC Küp Röle */}
                          <div className="w-8 h-8 rounded bg-sky-600 border border-sky-400 flex flex-col items-center justify-center text-[6px] font-mono text-white leading-tight shadow">
                            <span>SRD</span>
                            <span>05V</span>
                          </div>
                          <div className="text-[9px] font-mono">
                            <div className={relayOn ? 'text-emerald-300 font-bold' : 'text-slate-400'}>
                              {relayOn ? '● AÇIK' : '○ KAPALI'}
                            </div>
                          </div>
                        </div>
                      )}

                      {comp.type === 'motor' && (
                        <div className="flex flex-col items-center">
                          {/* Metal Şaft + 4 Kanatlı Fan Pervanesi */}
                          <div
                            className={`w-9 h-9 rounded-full border border-slate-600 bg-slate-950 flex items-center justify-center relative ${
                              motorPwm > 0 ? 'animate-spin' : ''
                            }`}
                          >
                            <span className="absolute w-7 h-1.5 rounded-full bg-cyan-400/80" />
                            <span className="absolute w-1.5 h-7 rounded-full bg-cyan-400/80" />
                            <span className="w-2.5 h-2.5 rounded-full bg-slate-300 border border-slate-600 z-10" />
                          </div>
                          <span className="text-[8.5px] font-mono text-cyan-300 mt-0.5">
                            {motorPwm > 0 ? `%${Math.round((motorPwm / 255) * 100)}` : 'Durgun'}
                          </span>
                        </div>
                      )}

                      {comp.type === 'oled' && (
                        <div className="w-full rounded bg-sky-950/90 border border-sky-700 p-1 shadow-inner">
                          <div className="rounded bg-slate-950 border border-slate-800 px-1.5 py-1 font-mono text-[9px] leading-tight text-cyan-300">
                            <div className="truncate font-bold">
                              {manual?.active ? 'SSD1306 OLED OK' : board.lcdLines[0] || 'OLED 128×64 I2C'}
                            </div>
                            <div className="truncate text-sky-400/80">
                              {manual?.active ? 'KODARENA LAB v2' : board.lcdLines[1] || 'SDA/SCL Hazır'}
                            </div>
                          </div>
                        </div>
                      )}

                      {comp.type === 'joystick' && (
                        <div className="w-full flex flex-col items-center gap-1" onPointerDown={(e) => e.stopPropagation()}>
                          <div className="w-9 h-9 rounded-full bg-slate-950 border-2 border-slate-600 flex items-center justify-center shadow-inner">
                            <div
                              className="w-5 h-5 rounded-full bg-slate-700 border border-slate-400 shadow transition-transform"
                              style={{
                                transform: `translateX(${Math.round(((potValMap[comp.id] ?? 512) - 512) / 90)}px)`,
                              }}
                            />
                          </div>
                          <input
                            type="range"
                            min={0}
                            max={1023}
                            value={potValMap[comp.id] ?? 512}
                            onChange={(e) =>
                              setPotValMap((prev) => ({ ...prev, [comp.id]: Number(e.target.value) }))
                            }
                            className="w-full h-1.5 accent-indigo-400 cursor-pointer"
                          />
                          <div className="text-[8.5px] font-mono text-indigo-300">
                            X:{potValMap[comp.id] ?? 512}
                          </div>
                        </div>
                      )}

                      {comp.type === 'soil' && (
                        <div className="w-full flex flex-col items-center gap-1" onPointerDown={(e) => e.stopPropagation()}>
                          <div className="flex items-end gap-1">
                            <span className="w-1.5 h-6 rounded-b bg-amber-300/80 border border-amber-500" />
                            <span className="w-4 h-3 rounded-t bg-rose-700 border border-rose-500 text-[7px] text-white flex items-center justify-center">
                              YL
                            </span>
                            <span className="w-1.5 h-6 rounded-b bg-amber-300/80 border border-amber-500" />
                          </div>
                          <input
                            type="range"
                            min={0}
                            max={1023}
                            value={potValMap[comp.id] ?? 420}
                            onChange={(e) =>
                              setPotValMap((prev) => ({ ...prev, [comp.id]: Number(e.target.value) }))
                            }
                            className="w-full h-1.5 accent-emerald-400 cursor-pointer"
                          />
                          <div className="text-[8.5px] font-mono text-emerald-300">
                            Nem:{Math.round(((potValMap[comp.id] ?? 420) / 1023) * 100)}%
                          </div>
                        </div>
                      )}

                      {comp.type === 'gas' && (
                        <div className="w-full flex flex-col items-center gap-1" onPointerDown={(e) => e.stopPropagation()}>
                          <div
                            className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-[8px] font-bold ${
                              (potValMap[comp.id] ?? 180) > 600
                                ? 'bg-rose-950 border-rose-400 text-rose-200 animate-pulse'
                                : 'bg-slate-800 border-slate-500 text-slate-200'
                            }`}
                          >
                            MQ2
                          </div>
                          <input
                            type="range"
                            min={0}
                            max={1023}
                            value={potValMap[comp.id] ?? 180}
                            onChange={(e) =>
                              setPotValMap((prev) => ({ ...prev, [comp.id]: Number(e.target.value) }))
                            }
                            className="w-full h-1.5 accent-rose-400 cursor-pointer"
                          />
                          <div className="text-[8.5px] font-mono text-amber-300">
                            PPM:{potValMap[comp.id] ?? 180}
                          </div>
                        </div>
                      )}

                      {comp.type === 'stepper' && (() => {
                        const sPin = getPinNumForCompPin(comp.id, 'SIG');
                        const sSpinning = Boolean(
                          manual?.active || (sPin !== null && (board.digitalPins[sPin] || (board.pwmPins[sPin] ?? 0) > 0))
                        );
                        return (
                          <div className="flex flex-col items-center">
                            <div
                              className={`w-9 h-9 rounded-full bg-slate-800 border-2 border-slate-400 flex items-center justify-center ${
                                sSpinning ? 'animate-spin' : ''
                              }`}
                            >
                              <div className="w-6 h-1.5 rounded bg-amber-300" />
                              <div className="w-2 h-2 rounded-full bg-slate-200 absolute" />
                            </div>
                            <span className="text-[8.5px] font-mono text-amber-300 mt-0.5">
                              {sSpinning ? '28BYJ Aktif' : 'Beklemede'}
                            </span>
                          </div>
                        );
                      })()}

                      {comp.type === 'neopixel' && (() => {
                        const npPin = getPinNumForCompPin(comp.id, 'SIG');
                        const npOn = Boolean(
                          manual?.active || (npPin !== null && (board.digitalPins[npPin] || (board.pwmPins[npPin] ?? 0) > 0))
                        );
                        const npColors = ['#ef4444', '#f59e0b', '#10b981', '#38bdf8', '#a855f7'];
                        return (
                          <div className="flex flex-col items-center gap-1">
                            <div className="flex items-center gap-1.5 px-2 py-1.5 rounded bg-slate-950 border border-slate-700">
                              {npColors.map((col, idx) => (
                                <span
                                  key={idx}
                                  className="w-3.5 h-3.5 rounded-sm border border-slate-600 transition-all"
                                  style={{
                                    backgroundColor: npOn ? col : '#1e293b',
                                    boxShadow: npOn ? `0 0 8px ${col}` : 'none',
                                  }}
                                />
                              ))}
                            </div>
                            <span className="text-[8.5px] font-mono text-fuchsia-300">
                              {npOn ? 'WS2812 RGB' : 'Kapalı'}
                            </span>
                          </div>
                        );
                      })()}

                      {/* Manual Test / Trigger Button for Output Modules */}
                      {isOutputModule && (
                        <button
                          type="button"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleManualTrigger(comp);
                          }}
                          className={`mt-1 inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[9px] font-bold border transition cursor-pointer ${
                            manual?.active || manual?.angle !== undefined || manual?.digit !== undefined
                              ? 'bg-amber-500/25 border-amber-400/60 text-amber-200'
                              : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300'
                          }`}
                          title="Kodu çalıştırmadan modülü elle tetikle/test et"
                        >
                          <Zap className="w-2.5 h-2.5" />
                          <span>
                            {comp.type === 'servo'
                              ? '↻ +45°'
                              : comp.type === 'sevenseg'
                              ? '+1 Say'
                              : manual?.active
                              ? 'Kapat'
                              : '⚡ Test'}
                          </span>
                        </button>
                      )}
                    </div>

                    {/* Pin Labels */}
                    <div className="relative h-3 text-[8px] font-mono text-slate-400">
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

              {/* SVG Wire Layer + Clickable Pin Sockets */}
              <svg
                ref={svgRef}
                viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
                className="absolute inset-0 w-full h-full pointer-events-none z-20"
                style={{ transform: view3D ? 'translateZ(18px)' : undefined }}
              >
                {wires.map((w) => {
                  const comp = components.find((c) => c.id === w.fromCompId);
                  const bp = boardPinMap.get(w.toBoardPin);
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

                {boardGeo.pins.map((bp) => {
                  const isPending = pendingWire?.kind === 'board' && pendingWire.boardPinId === bp.id;
                  const isWired = wiredBoardPins.has(bp.id);
                  const activeHigh = bp.pinNum !== null && Boolean(board.digitalPins[bp.pinNum]);
                  return (
                    <circle
                      key={bp.id}
                      cx={bp.x}
                      cy={bp.y}
                      r={isPending ? 7 : 5}
                      fill={
                        isPending
                          ? '#fbbf24'
                          : activeHigh
                          ? '#34d399'
                          : isWired
                          ? '#38bdf8'
                          : '#0f172a'
                      }
                      stroke={
                        isPending
                          ? '#ffffff'
                          : bp.kind === 'power'
                          ? '#ef4444'
                          : bp.kind === 'gnd'
                          ? '#94a3b8'
                          : '#2dd4bf'
                      }
                      strokeWidth={2}
                      className="pointer-events-auto cursor-crosshair"
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={(e) => handleClickBoardPin(e, bp.id)}
                    >
                      <title>{bp.id} pinine kablo bağla</title>
                    </circle>
                  );
                })}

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
                        r={isPending ? 7 : 5}
                        fill={isPending ? '#fbbf24' : isWired ? '#34d399' : '#1e293b'}
                        stroke={isPending ? '#ffffff' : '#94a3b8'}
                        strokeWidth={2}
                        className="pointer-events-auto cursor-crosshair"
                        onPointerDown={(e) => e.stopPropagation()}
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

        {/* RIGHT (4 cols or 12 wide): Arduino C++ Editor + Quick Snippets + Serial Monitor */}
        <div
          className={`${mobilePane === 'code' ? 'block' : 'hidden xl:block'} ${
            wideWorkbench ? 'xl:col-span-12' : 'xl:col-span-4'
          } space-y-3`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
              <Activity className="w-4 h-4 text-emerald-400" />
              <span>sketch.ino ({boardGeo.name})</span>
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
                  question: `Bu ${boardGeo.name} kodumda pinMode, loop ve bağlı modüller nasıl çalışıyor? Anlatır mısın?`,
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
              setErrorLine(null);
              setErrorMsg(null);
              if (board.running) handleStop();
            }}
            language="cpp"
            allowedLanguages={['cpp']}
            errorLine={errorLine}
            onRun={handleStart}
            runLabel={board.running ? 'Yeniden Başlat' : 'Devreyi Başlat'}
            minHeight="310px"
          />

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
              ❌ {errorLine ? `Satır ${errorLine}: ` : ''}{errorMsg}
            </div>
          )}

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
