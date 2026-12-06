export type ArduinoBoardType = 'uno' | 'nano' | 'mega';

export type ArduinoComponentType =
  | 'led'
  | 'rgb-led'
  | 'button'
  | 'switch'
  | 'potentiometer'
  | 'ldr'
  | 'dht11'
  | 'pir'
  | 'buzzer'
  | 'servo'
  | 'ultrasonic'
  | 'lcd'
  | 'sevenseg'
  | 'relay'
  | 'motor'
  | 'oled'
  | 'joystick'
  | 'soil'
  | 'gas'
  | 'stepper'
  | 'neopixel';

export interface ArduinoWire {
  id: string;
  color: string;
  fromCompId: string;
  fromPin: string;
  toBoardPin: string; // 'D2'..'D13', 'D22'..'D27', 'A0'..'A7', '5V', 'GND', 'GND2'
}

export interface ArduinoPlacedComponent {
  id: string;
  type: ArduinoComponentType;
  label: string;
  x: number;
  y: number;
  color?: string;
}

export interface ArduinoWiringContext {
  components: ArduinoPlacedComponent[];
  wires: ArduinoWire[];
}

export interface ArduinoSensorInputs {
  buttonPressed: boolean;
  analogA0: number; // 0..1023 (Potentiometer / Temp / LDR)
  analogA1: number; // 0..1023
  distanceCm: number; // 2..250 (HC-SR04 Ultrasonic)
  tempC?: number; // DHT11 C
  humidity?: number; // DHT11 %
  buttonByPin?: Record<number, boolean>;
  analogByPin?: Record<number, number>;
}

export interface ArduinoBoardState {
  pinModes: Record<number, number>; // 0=INPUT, 1=OUTPUT, 2=INPUT_PULLUP
  digitalPins: Record<number, number>; // 0 | 1
  pwmPins: Record<number, number>; // 0..255
  servoAngle: number; // 0..180
  servoAttachedPin: number | null;
  servoPins: Record<number, number>;
  buzzerFreq: number; // Hz (0 = off)
  buzzerPins: Record<number, number>;
  sevenSegDigit: number | null; // 0..9 or null
  lcdLines: [string, string];
  serialLines: string[];
  cycleCount: number;
  running: boolean;
}

export function createInitialBoardState(): ArduinoBoardState {
  return {
    pinModes: {},
    digitalPins: {},
    pwmPins: {},
    servoAngle: 90,
    servoAttachedPin: null,
    servoPins: {},
    buzzerFreq: 0,
    buzzerPins: {},
    sevenSegDigit: null,
    lcdLines: ['                ', '                '],
    serialLines: [],
    cycleCount: 0,
    running: false,
  };
}

function writeToLcdRow(current: string, col: number, text: string): string {
  const arr = (current + '                ').slice(0, 16).split('');
  const clean = String(text);
  for (let i = 0; i < clean.length; i++) {
    const pos = col + i;
    if (pos >= 0 && pos < 16) {
      arr[pos] = clean[i];
    }
  }
  return arr.join('');
}

/**
 * Arduino C++ kodunu adim adim calistirilabilir guvenli async JS'e donusturur.
 */
export function transpileArduinoToAsyncJs(sketchCode: string): string {
  const lines = sketchCode.replace(/\r\n/g, '\n').split('\n');
  const out: string[] = [];

  for (let raw of lines) {
    // Strip trailing // comments carefully outside quotes
    let inStr: string | null = null;
    let commentAt = -1;
    for (let i = 0; i < raw.length - 1; i++) {
      const ch = raw[i];
      if (inStr) {
        if (ch === '\\') i++;
        else if (ch === inStr) inStr = null;
      } else {
        if (ch === '"' || ch === "'") inStr = ch;
        else if (ch === '/' && raw[i + 1] === '/') {
          commentAt = i;
          break;
        }
      }
    }
    if (commentAt >= 0) raw = raw.slice(0, commentAt);
    const trimmed = raw.trim();

    if (!trimmed) {
      out.push('');
      continue;
    }

    // Ignore #include <...> and Servo/LiquidCrystal object declarations (we inject lcd & servo globals)
    if (trimmed.startsWith('#include')) {
      continue;
    }
    if (/^(?:Servo|LiquidCrystal(?:_I2C)?)\s+[A-Za-z_]\w*\s*(?:\([^)]*\))?\s*;?$/.test(trimmed)) {
      continue;
    }

    // #define NAME VAL -> const NAME = VAL;
    const defMatch = trimmed.match(/^#define\s+([A-Za-z_]\w*)\s+(.+)$/);
    if (defMatch) {
      out.push(`const ${defMatch[1]} = ${defMatch[2]};`);
      continue;
    }

    let line = raw;

    // Function definitions: void setup(), void loop(), int hesapla(...)
    line = line.replace(
      /\b(?:void|int|long|float|double|bool|boolean|String)\s+([A-Za-z_]\w*)\s*\(([^)]*)\)\s*\{/,
      (_m, fnName, params) => {
        const cleanParams = params
          .split(',')
          .map((p: string) => p.trim())
          .filter(Boolean)
          .map((p: string) => p.replace(/^(?:const\s+)?(?:int|long|float|double|bool|boolean|String|char)\s+/, ''))
          .join(', ');
        return `async function ${fnName}(${cleanParams}) {`;
      }
    );

    // for (int i = 0; ...)
    line = line.replace(
      /\bfor\s*\(\s*(?:int|long|float|double)\s+/g,
      'for (let '
    );

    // const int / int / float / String / bool variable declarations -> let / const
    line = line.replace(
      /\bconst\s+(?:int|long|float|double|bool|boolean|String|char)\s+/g,
      'const '
    );
    line = line.replace(
      /(^\s*)(?:unsigned\s+)?(?:int|long|float|double|bool|boolean|String|char)\s+(?=[A-Za-z_]\w*)/gm,
      '$1let '
    );

    // Casts like (int)x or (float)x -> Number(x)
    line = line.replace(/\(\s*(?:int|long|float|double)\s*\)\s*/g, '');

    // Async delay & user helper await support
    line = line.replace(/\bdelay\s*\(/g, 'await __delay(');

    out.push(line);
  }

  let result = out.join('\n');

  // Guard while (...) loops with tiny step counter to avoid locking browser if student writes infinite while without delay
  result = result.replace(/\bwhile\s*\(([^)]+)\)\s*\{/g, 'while ($1) { await __tick();');

  // Auto-await custom user functions other than setup/loop if called
  return result;
}

function createArduinoRuntimeEnv(
  getInputs: () => ArduinoSensorInputs,
  state: ArduinoBoardState,
  onStateChange?: (snap: ArduinoBoardState) => void
) {
  let cursorCol = 0;
  let cursorRow = 0;
  let serialBuffer = '';
  let stepsInTick = 0;
  const startedAt = Date.now();

  const emitSnapshot = () => {
    if (onStateChange) {
      onStateChange({
        pinModes: { ...state.pinModes },
        digitalPins: { ...state.digitalPins },
        pwmPins: { ...state.pwmPins },
        servoAngle: state.servoAngle,
        servoAttachedPin: state.servoAttachedPin,
        servoPins: { ...state.servoPins },
        buzzerFreq: state.buzzerFreq,
        buzzerPins: { ...state.buzzerPins },
        sevenSegDigit: state.sevenSegDigit,
        lcdLines: [state.lcdLines[0], state.lcdLines[1]],
        serialLines: [...state.serialLines],
        cycleCount: state.cycleCount,
        running: state.running,
      });
    }
  };

  const mapPin = (p: number): number => Math.round(Number(p) || 0);

  const globals = {
    HIGH: 1,
    LOW: 0,
    INPUT: 0,
    OUTPUT: 1,
    INPUT_PULLUP: 2,
    LED_BUILTIN: 13,
    A0: 14,
    A1: 15,
    A2: 16,
    A3: 17,
    A4: 18,
    A5: 19,
    A6: 20,
    A7: 21,
    Math,
    pinMode: (pin: number, mode: number) => {
      state.pinModes[mapPin(pin)] = Number(mode) || 0;
    },
    digitalWrite: (pin: number, val: number) => {
      const p = mapPin(pin);
      const v = Number(val) ? 1 : 0;
      state.digitalPins[p] = v;
      state.pwmPins[p] = v ? 255 : 0;
      emitSnapshot();
    },
    analogWrite: (pin: number, val: number) => {
      const p = mapPin(pin);
      const clamped = Math.max(0, Math.min(255, Math.round(Number(val) || 0)));
      state.pwmPins[p] = clamped;
      state.digitalPins[p] = clamped > 0 ? 1 : 0;
      emitSnapshot();
    },
    digitalRead: (pin: number) => {
      const p = mapPin(pin);
      const inp = getInputs();
      if (inp.buttonByPin && Object.prototype.hasOwnProperty.call(inp.buttonByPin, p)) {
        return inp.buttonByPin[p] ? 1 : 0;
      }
      // Default button on pin 2 or 7 or any INPUT pin
      if (p === 2 || p === 7 || state.pinModes[p] !== 1) {
        return inp.buttonPressed ? 1 : 0;
      }
      return state.digitalPins[p] ? 1 : 0;
    },
    analogRead: (pin: number) => {
      const p = mapPin(pin);
      const inp = getInputs();
      const mappedAnalog = p >= 0 && p <= 7 ? p + 14 : p;
      if (inp.analogByPin) {
        if (Object.prototype.hasOwnProperty.call(inp.analogByPin, mappedAnalog)) {
          return Math.max(0, Math.min(1023, Math.round(inp.analogByPin[mappedAnalog])));
        }
        if (Object.prototype.hasOwnProperty.call(inp.analogByPin, p)) {
          return Math.max(0, Math.min(1023, Math.round(inp.analogByPin[p])));
        }
      }
      if (p === 15 || p === 1) return Math.max(0, Math.min(1023, Math.round(inp.analogA1)));
      return Math.max(0, Math.min(1023, Math.round(inp.analogA0)));
    },
    okuMesafe: () => Math.max(2, Math.min(250, Math.round(getInputs().distanceCm))),
    okuSicaklik: () => Math.max(-20, Math.min(80, Math.round(getInputs().tempC ?? 24))),
    okuNem: () => Math.max(0, Math.min(100, Math.round(getInputs().humidity ?? 55))),
    ekranYaz: (n: number) => {
      const d = Math.abs(Math.round(Number(n) || 0)) % 10;
      state.sevenSegDigit = d;
      emitSnapshot();
    },
    tone: (pin: number, freq: number) => {
      const p = mapPin(pin);
      const hz = Math.max(0, Math.min(4000, Math.round(Number(freq) || 0)));
      state.buzzerFreq = hz;
      state.buzzerPins[p] = hz;
      emitSnapshot();
    },
    noTone: (pin?: number) => {
      state.buzzerFreq = 0;
      if (pin !== undefined) {
        state.buzzerPins[mapPin(pin)] = 0;
      } else {
        for (const k of Object.keys(state.buzzerPins)) {
          state.buzzerPins[Number(k)] = 0;
        }
      }
      emitSnapshot();
    },
    millis: () => Date.now() - startedAt,
    map: (val: number, inMin: number, inMax: number, outMin: number, outMax: number) => {
      if (inMax === inMin) return outMin;
      return Math.round(((val - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin);
    },
    constrain: (val: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, val)),
    abs: Math.abs,
    min: Math.min,
    max: Math.max,
    Serial: {
      begin: () => {},
      print: (v: unknown) => {
        serialBuffer += String(v ?? '');
      },
      println: (v: unknown = '') => {
        const line = serialBuffer + String(v ?? '');
        serialBuffer = '';
        state.serialLines = [...state.serialLines.slice(-49), line];
        emitSnapshot();
      },
    },
    servo: {
      attach: (pin: number = 9) => {
        state.servoAttachedPin = mapPin(pin);
      },
      write: (angle: number) => {
        const clamped = Math.max(0, Math.min(180, Math.round(Number(angle) || 0)));
        state.servoAngle = clamped;
        if (state.servoAttachedPin !== null) {
          state.servoPins[state.servoAttachedPin] = clamped;
        }
        emitSnapshot();
      },
    },
    lcd: {
      begin: () => {},
      clear: () => {
        state.lcdLines = ['                ', '                '];
        cursorCol = 0;
        cursorRow = 0;
        emitSnapshot();
      },
      setCursor: (col: number, row: number) => {
        cursorCol = Math.max(0, Math.min(15, Math.round(Number(col) || 0)));
        cursorRow = Number(row) === 1 ? 1 : 0;
      },
      print: (val: unknown) => {
        const txt = String(val ?? '');
        state.lcdLines[cursorRow] = writeToLcdRow(state.lcdLines[cursorRow], cursorCol, txt);
        cursorCol = Math.min(15, cursorCol + txt.length);
        emitSnapshot();
      },
    },
    __tickCheck: () => {
      stepsInTick++;
      return stepsInTick > 400;
    },
    __resetTicks: () => {
      stepsInTick = 0;
    },
  };

  return { globals, emitSnapshot };
}

/**
 * Tek seferde belirli sayida Arduino loop() turu calistirir (birim testler & hizli dogrulama icin).
 */
export async function runArduinoCycles(
  sketchCode: string,
  inputs: ArduinoSensorInputs,
  cycles = 2
): Promise<{ ok: boolean; state: ArduinoBoardState; error?: string }> {
  const state = createInitialBoardState();
  state.running = true;
  const { globals } = createArduinoRuntimeEnv(() => inputs, state);

  try {
    const js = transpileArduinoToAsyncJs(sketchCode);
    const wrapped = `
      "use strict";
      ${js}
      return async function __run(cycles) {
        if (typeof setup === 'function') await setup();
        for (let __c = 0; __c < cycles; __c++) {
          if (typeof loop === 'function') await loop();
        }
      };
    `;

    const argNames = [...Object.keys(globals), '__delay', '__tick'];
    const argVals = [
      ...Object.values(globals),
      async (_ms: number) => {}, // Instant in unit test mode
      async () => {
        if (globals.__tickCheck()) {
          throw new Error('Döngü sınırı aşıldı (sonsuz while döngüsü olabilir).');
        }
      },
    ];

    const factory = new Function(...argNames, wrapped);
    const runner = factory(...argVals);
    await runner(cycles);
    state.cycleCount = cycles;
    state.running = false;
    return { ok: true, state };
  } catch (err) {
    state.running = false;
    return {
      ok: false,
      state,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

export interface ArduinoSimController {
  stop: () => void;
}

/**
 * Canli tarayici simulasyonu baslatir (delay() surelerini gercek zamanli bekler ve Durdur ile aninda kesilir).
 */
export function startArduinoSimulation(opts: {
  code: string;
  getInputs: () => ArduinoSensorInputs;
  onState: (state: ArduinoBoardState) => void;
  onError: (err: string) => void;
  onStopped: () => void;
}): ArduinoSimController {
  let aborted = false;
  const state = createInitialBoardState();
  state.running = true;
  const { globals, emitSnapshot } = createArduinoRuntimeEnv(opts.getInputs, state, opts.onState);
  emitSnapshot();

  const waitMs = (ms: number) =>
    new Promise<void>((resolve, reject) => {
      if (aborted) {
        reject(new Error('__ABORTED__'));
        return;
      }
      const clamped = Math.max(15, Math.min(5000, Number(ms) || 15));
      const id = window.setTimeout(() => {
        if (aborted) reject(new Error('__ABORTED__'));
        else resolve();
      }, clamped);
      void id;
    });

  (async () => {
    try {
      const js = transpileArduinoToAsyncJs(opts.code);
      const wrapped = `
        "use strict";
        ${js}
        return {
          setupFn: typeof setup === 'function' ? setup : null,
          loopFn: typeof loop === 'function' ? loop : null,
        };
      `;

      const argNames = [...Object.keys(globals), '__delay', '__tick'];
      const argVals = [
        ...Object.values(globals),
        async (ms: number) => {
          emitSnapshot();
          await waitMs(ms);
        },
        async () => {
          if (aborted) throw new Error('__ABORTED__');
          if (globals.__tickCheck()) {
            globals.__resetTicks();
            await waitMs(30);
          }
        },
      ];

      const factory = new Function(...argNames, wrapped);
      const hooks = factory(...argVals) as {
        setupFn: (() => Promise<void>) | null;
        loopFn: (() => Promise<void>) | null;
      };

      if (hooks.setupFn) {
        await hooks.setupFn();
        emitSnapshot();
      }

      while (!aborted) {
        globals.__resetTicks();
        if (hooks.loopFn) {
          await hooks.loopFn();
        }
        state.cycleCount += 1;
        emitSnapshot();
        // Always yield briefly so fast loops without delay() stay responsive
        await waitMs(45);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg !== '__ABORTED__') {
        opts.onError(msg);
      }
    } finally {
      state.running = false;
      state.buzzerFreq = 0;
      emitSnapshot();
      opts.onStopped();
    }
  })();

  return {
    stop: () => {
      aborted = true;
    },
  };
}
