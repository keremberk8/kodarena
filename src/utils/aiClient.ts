import { CodeLanguage, SkillLevel } from '../types';
import { loadUserAiSettings, UserAiSettings } from './aiSettings';

export type AiAssistMode = 'chat' | 'explain' | 'review' | 'hint' | 'generate' | 'advisor' | 'github';

export interface AiChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

export interface AiStatusResponse {
  configured: boolean;
  hasPlaceholder?: boolean;
  model: string;
  remainingDaily: number;
}

export interface AiChatRequest {
  messages: AiChatTurn[];
  context?: {
    route?: string;
    language?: CodeLanguage;
    skillLevel?: SkillLevel;
    topic?: string;
    code?: string;
    error?: string;
    mode?: AiAssistMode;
  };
}

export interface AiChatResponse {
  ok: boolean;
  reply?: string;
  model?: string;
  remainingDaily?: number;
  fallback?: boolean;
  error?: string;
  detail?: string;
}

export async function fetchAiStatus(): Promise<AiStatusResponse> {
  try {
    const resp = await fetch('/api/ai/status');
    if (!resp.ok) {
      return { configured: false, model: '', remainingDaily: 0 };
    }
    const data = await resp.json();
    return {
      configured: Boolean(data?.configured),
      hasPlaceholder: Boolean(data?.hasPlaceholder),
      model: typeof data?.model === 'string' ? data.model : '',
      remainingDaily: typeof data?.remainingDaily === 'number' ? data.remainingDaily : 0,
    };
  } catch {
    return { configured: false, model: '', remainingDaily: 0 };
  }
}

export async function askKodHocaAI(
  payload: AiChatRequest,
  overrideSettings?: UserAiSettings
): Promise<AiChatResponse> {
  try {
    const settings = overrideSettings ?? loadUserAiSettings();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (settings.provider !== 'server' && settings.apiKey.trim()) {
      headers['X-User-Api-Key'] = settings.apiKey.trim();
      headers['X-User-Ai-Provider'] = settings.provider;
      headers['X-User-Ai-Model'] = settings.model.trim();
    } else if (settings.model.trim()) {
      headers['X-User-Ai-Model'] = settings.model.trim();
    }

    const resp = await fetch('/api/ai/chat', {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
    });
    const data = await resp.json().catch(() => null);
    if (!data) {
      return { ok: false, fallback: true, error: 'Sunucu yanıtı okunamadı.' };
    }
    return data as AiChatResponse;
  } catch {
    return { ok: false, fallback: true, error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function testUserAiConnection(settings: UserAiSettings): Promise<AiChatResponse> {
  return askKodHocaAI(
    {
      messages: [{ role: 'user', content: 'Sadece "Hazırım" yaz.' }],
      context: { mode: 'chat', skillLevel: 'baslangic' },
    },
    settings
  );
}

/**
 * AI cevabindaki ```...``` kod blogunu duz metinden ayirir ki arayuzde
 * kopyalanabilir temiz kod kutusu olarak gosterilebilsin.
 */
export function parseAiCodeBlock(replyText: string): {
  prose: string;
  codeExample?: string;
  codeLangHint?: string;
} {
  const match = replyText.match(/```([a-zA-Z0-9#+-]*)\s*\n([\s\S]*?)```/);
  if (!match) {
    return { prose: replyText.trim() };
  }
  const codeLangHint = match[1]?.trim().toLowerCase() || undefined;
  const codeExample = match[2].trim();
  const prose = replyText.replace(match[0], '').replace(/\n{3,}/g, '\n\n').trim();
  return { prose, codeExample, codeLangHint };
}

export interface GeneratedChallengePayload {
  title: string;
  description: string;
  sampleInput: string;
  expectedOutput: string;
  hint: string;
  starterCode: string;
}

export function parseAiChallengeJson(replyText: string): GeneratedChallengePayload | null {
  try {
    const fenced = replyText.match(/```(?:json)?\s*\n([\s\S]*?)```/i);
    const candidate = fenced ? fenced[1] : replyText;
    const start = candidate.indexOf('{');
    const end = candidate.lastIndexOf('}');
    if (start === -1 || end <= start) return null;
    const obj = JSON.parse(candidate.slice(start, end + 1)) as Record<string, unknown>;
    const title = typeof obj.title === 'string' ? obj.title.trim() : '';
    const description = typeof obj.description === 'string' ? obj.description.trim() : '';
    const sampleInput = typeof obj.sampleInput === 'string' ? obj.sampleInput : String(obj.sampleInput ?? '');
    const expectedOutput =
      typeof obj.expectedOutput === 'string' ? obj.expectedOutput.trim() : String(obj.expectedOutput ?? '').trim();
    const hint = typeof obj.hint === 'string' ? obj.hint.trim() : 'Girdiyi okuyup adım adım değişkenlerde işle.';
    const starterCode = typeof obj.starterCode === 'string' ? obj.starterCode : '';
    if (!title || !description || !expectedOutput) return null;
    return { title, description, sampleInput, expectedOutput, hint, starterCode };
  } catch {
    return null;
  }
}
