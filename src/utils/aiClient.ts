import { CodeLanguage, SkillLevel } from '../types';

export type AiAssistMode = 'chat' | 'explain' | 'review' | 'hint';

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

export async function askKodHocaAI(payload: AiChatRequest): Promise<AiChatResponse> {
  try {
    const resp = await fetch('/api/ai/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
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
