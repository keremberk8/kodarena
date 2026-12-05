import { describe, expect, it } from 'vitest';
import { runArduinoCycles } from './arduinoRunner';

describe('Arduino Uno C++ Simülatör Motoru', () => {
  it('LED Blink (pinMode + digitalWrite + delay + Serial) calistirir', async () => {
    const code = `
void setup() {
  pinMode(13, OUTPUT);
  Serial.begin(9600);
}
void loop() {
  digitalWrite(13, HIGH);
  Serial.println("LED YANDI");
  delay(200);
}`;
    const res = await runArduinoCycles(
      code,
      { buttonPressed: false, analogA0: 512, analogA1: 0, distanceCm: 50 },
      1
    );
    expect(res.ok).toBe(true);
    expect(res.state.pinModes[13]).toBe(1);
    expect(res.state.digitalPins[13]).toBe(1);
    expect(res.state.serialLines).toEqual(['LED YANDI']);
  });

  it('digitalRead ile buton durumuna gore buzzer tone calistirir', async () => {
    const code = `
void setup() {
  pinMode(2, INPUT);
  pinMode(8, OUTPUT);
}
void loop() {
  if (digitalRead(2) == HIGH) {
    tone(8, 880);
    digitalWrite(13, HIGH);
  } else {
    noTone(8);
    digitalWrite(13, LOW);
  }
}`;
    const pressed = await runArduinoCycles(
      code,
      { buttonPressed: true, analogA0: 0, analogA1: 0, distanceCm: 100 },
      1
    );
    expect(pressed.ok).toBe(true);
    expect(pressed.state.buzzerFreq).toBe(880);
    expect(pressed.state.digitalPins[13]).toBe(1);

    const released = await runArduinoCycles(
      code,
      { buttonPressed: false, analogA0: 0, analogA1: 0, distanceCm: 100 },
      1
    );
    expect(released.ok).toBe(true);
    expect(released.state.buzzerFreq).toBe(0);
    expect(released.state.digitalPins[13]).toBe(0);
  });

  it('analogRead + map ile PWM parlaklik ve Servo acisi hesaplar', async () => {
    const code = `
void setup() {
  servo.attach(9);
  pinMode(6, OUTPUT);
}
void loop() {
  int pot = analogRead(A0);
  int parlaklik = map(pot, 0, 1023, 0, 255);
  int aci = map(pot, 0, 1023, 0, 180);
  analogWrite(6, parlaklik);
  servo.write(aci);
}`;
    const res = await runArduinoCycles(
      code,
      { buttonPressed: false, analogA0: 1023, analogA1: 0, distanceCm: 50 },
      1
    );
    expect(res.ok).toBe(true);
    expect(res.state.pwmPins[6]).toBe(255);
    expect(res.state.servoAngle).toBe(180);
  });

  it('HC-SR04 okuMesafe() ve 16x2 LCD ekran ciktilari calisir', async () => {
    const code = `
void setup() {
  lcd.begin(16, 2);
}
void loop() {
  int cm = okuMesafe();
  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("Mesafe: " + cm + " cm");
  lcd.setCursor(0, 1);
  if (cm < 20) {
    lcd.print("DUR! YAKIN");
  } else {
    lcd.print("YOL ACIK");
  }
}`;
    const res = await runArduinoCycles(
      code,
      { buttonPressed: false, analogA0: 0, analogA1: 0, distanceCm: 12 },
      1
    );
    expect(res.ok).toBe(true);
    expect(res.state.lcdLines[0].trim()).toBe('Mesafe: 12 cm');
    expect(res.state.lcdLines[1].trim()).toBe('DUR! YAKIN');
  });

  it('kablolu özel pin haritalari (buttonByPin, analogByPin, buzzerPins, servoPins) ile calisir', async () => {
    const code = `
void setup() {
  pinMode(4, INPUT);
  pinMode(10, OUTPUT);
  servo.attach(5);
}
void loop() {
  int b = digitalRead(4);
  int pot = analogRead(A2);
  if (b == HIGH) {
    tone(10, 660);
    servo.write(map(pot, 0, 1023, 0, 180));
  } else {
    noTone(10);
  }
}`;
    const res = await runArduinoCycles(
      code,
      {
        buttonPressed: false,
        analogA0: 0,
        analogA1: 0,
        distanceCm: 50,
        buttonByPin: { 4: true },
        analogByPin: { 16: 512 }, // A2 = 16
      },
      1
    );
    expect(res.ok).toBe(true);
    expect(res.state.buzzerPins[10]).toBe(660);
    expect(res.state.servoAttachedPin).toBe(5);
    expect(res.state.servoPins[5]).toBe(90);
  });

  it('DHT11 okuSicaklik/okuNem, 7-Segment ekranYaz ve Nano/Mega A6/D22 pinleri calisir', async () => {
    const code = `
void setup() {
  pinMode(22, OUTPUT);
}
void loop() {
  int t = okuSicaklik();
  int h = okuNem();
  int ldr = analogRead(A6);
  if (t >= 30 && ldr < 500) {
    digitalWrite(22, HIGH);
    ekranYaz(9);
  } else {
    digitalWrite(22, LOW);
    ekranYaz(h % 10);
  }
}`;
    const res = await runArduinoCycles(
      code,
      {
        buttonPressed: false,
        analogA0: 0,
        analogA1: 0,
        distanceCm: 50,
        tempC: 33,
        humidity: 62,
        analogByPin: { 20: 250 }, // A6 = 20
      },
      1
    );
    expect(res.ok).toBe(true);
    expect(res.state.digitalPins[22]).toBe(1);
    expect(res.state.sevenSegDigit).toBe(9);
  });
});
