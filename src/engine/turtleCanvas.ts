import { TurtleCommand } from '../types';

export interface TurtleState {
  x: number;
  y: number;
  angle: number; // degrees, -90 = facing up
  color: string;
  width: number;
  penDown: boolean;
}

export function renderTurtleCommands(
  canvas: HTMLCanvasElement,
  commands: TurtleCommand[],
  upToStep?: number
): TurtleState {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  const state: TurtleState = {
    x: w / 2,
    y: h / 2,
    angle: -90,
    color: '#38bdf8',
    width: 3,
    penDown: true,
  };

  if (!ctx) return state;

  // Dark Blueprint Grid Background
  ctx.fillStyle = '#090d16';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
  ctx.lineWidth = 1;
  for (let gx = 0; gx <= w; gx += 30) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, h);
    ctx.stroke();
  }
  for (let gy = 0; gy <= h; gy += 30) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(w, gy);
    ctx.stroke();
  }

  // Center crosshair
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
  ctx.beginPath();
  ctx.moveTo(w / 2, 0);
  ctx.lineTo(w / 2, h);
  ctx.moveTo(0, h / 2);
  ctx.lineTo(w, h / 2);
  ctx.stroke();

  const limit = upToStep !== undefined ? Math.min(upToStep, commands.length) : commands.length;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  for (let i = 0; i < limit; i++) {
    const cmd = commands[i];
    switch (cmd.type) {
      case 'clear': {
        ctx.fillStyle = '#090d16';
        ctx.fillRect(0, 0, w, h);
        break;
      }
      case 'color': {
        state.color = cmd.color || '#38bdf8';
        break;
      }
      case 'width': {
        state.width = Math.max(1, Math.min(24, cmd.value ?? 3));
        break;
      }
      case 'pen': {
        state.penDown = Boolean(cmd.down);
        break;
      }
      case 'turn': {
        state.angle += cmd.value ?? 0;
        break;
      }
      case 'move': {
        const rad = (state.angle * Math.PI) / 180;
        const dist = cmd.value ?? 0;
        const nx = state.x + Math.cos(rad) * dist;
        const ny = state.y + Math.sin(rad) * dist;
        if (state.penDown) {
          ctx.save();
          ctx.strokeStyle = state.color;
          ctx.lineWidth = state.width;
          ctx.shadowColor = state.color;
          ctx.shadowBlur = 6;
          ctx.beginPath();
          ctx.moveTo(state.x, state.y);
          ctx.lineTo(nx, ny);
          ctx.stroke();
          ctx.restore();
        }
        state.x = nx;
        state.y = ny;
        break;
      }
      case 'goto': {
        const nx = w / 2 + (cmd.x ?? 0);
        const ny = h / 2 - (cmd.y ?? 0);
        if (state.penDown) {
          ctx.save();
          ctx.strokeStyle = state.color;
          ctx.lineWidth = state.width;
          ctx.beginPath();
          ctx.moveTo(state.x, state.y);
          ctx.lineTo(nx, ny);
          ctx.stroke();
          ctx.restore();
        }
        state.x = nx;
        state.y = ny;
        break;
      }
      case 'circle': {
        const r = Math.abs(cmd.value ?? 30);
        if (state.penDown) {
          ctx.save();
          ctx.strokeStyle = state.color;
          ctx.lineWidth = state.width;
          ctx.shadowColor = state.color;
          ctx.shadowBlur = 6;
          ctx.beginPath();
          ctx.arc(state.x, state.y, r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
        break;
      }
      case 'dot': {
        const r = Math.max(2, cmd.value ?? 6);
        ctx.save();
        ctx.fillStyle = state.color;
        ctx.shadowColor = state.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(state.x, state.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        break;
      }
    }
  }

  // Draw glowing cyber-turtle pointer at final position
  ctx.save();
  ctx.translate(state.x, state.y);
  ctx.rotate((state.angle * Math.PI) / 180);
  ctx.fillStyle = '#f8fafc';
  ctx.strokeStyle = state.color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(10, 0);
  ctx.lineTo(-7, -6);
  ctx.lineTo(-4, 0);
  ctx.lineTo(-7, 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  return state;
}
