import React, { useRef } from 'react';
import { CodeLanguage, LANGUAGES } from '../types';
import { TraceStep } from '../engine/codeRunner';
import { CodeTelemetry, createEmptyTelemetry } from '../utils/aiCodeDetector';
import { AlertTriangle, Play, RotateCcw, Sparkles } from 'lucide-react';

interface CodeEditorProps {
  value: string;
  onChange: (val: string) => void;
  language: CodeLanguage;
  onLanguageChange?: (lang: CodeLanguage) => void;
  allowedLanguages?: CodeLanguage[];
  onRun?: () => void;
  onReset?: () => void;
  runLabel?: string;
  activeLine?: number | null;
  errorLine?: number | null;
  errorMessage?: string | null;
  placeholder?: string;
  minHeight?: string;
  readOnly?: boolean;
  compact?: boolean;
  accentClass?: string;
  hideHeader?: boolean;
  onTelemetryChange?: (telemetry: CodeTelemetry) => void;
}

const ALL_LANGS: CodeLanguage[] = ['python', 'csharp', 'javascript', 'cpp', 'java', 'typescript'];

export const CodeEditor: React.FC<CodeEditorProps> = ({
  value,
  onChange,
  language,
  onLanguageChange,
  allowedLanguages = ALL_LANGS,
  onRun,
  onReset,
  runLabel = 'Çalıştır',
  activeLine = null,
  errorLine = null,
  errorMessage = null,
  placeholder,
  minHeight = '180px',
  readOnly = false,
  compact = false,
  accentClass: _accentClass = 'bg-indigo-600',
  hideHeader = false,
  onTelemetryChange,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const telemetryRef = useRef<CodeTelemetry>(createEmptyTelemetry());
  const lines = value.split('\n');
  const langMeta = LANGUAGES[language];
  const resolvedPlaceholder =
    placeholder ??
    (language === 'python'
      ? '# Python kodunu buraya yaz...'
      : language === 'csharp'
      ? '// C# kodunu buraya yaz (Console.WriteLine(...))...'
      : language === 'cpp'
      ? '// C++ kodunu buraya yaz (cout << ... << endl;)...'
      : language === 'java'
      ? '// Java kodunu buraya yaz (System.out.println(...);)...'
      : language === 'typescript'
      ? '// TypeScript kodunu buraya yaz...'
      : '// JavaScript kodunu buraya yaz...');

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      onRun?.();
      return;
    }

    if (readOnly) return;

    if (!e.ctrlKey && !e.metaKey && !e.altKey && (e.key.length === 1 || e.key === 'Enter' || e.key === 'Tab')) {
      telemetryRef.current.typedChars += 1;
      onTelemetryChange?.({ ...telemetryRef.current });
    }

    const el = e.currentTarget;
    const start = el.selectionStart;
    const end = el.selectionEnd;

    if (e.key === 'Tab') {
      e.preventDefault();
      const indent = '    ';
      const next = value.substring(0, start) + indent + value.substring(end);
      onChange(next);
      requestAnimationFrame(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + indent.length;
        }
      });
      return;
    }

    if (e.key === 'Enter') {
      const before = value.substring(0, start);
      const currentLineText = before.split('\n').pop() ?? '';
      const leadingSpaces = currentLineText.match(/^(\s*)/)?.[1] ?? '';
      const trimmed = currentLineText.trim();
      const extraIndent =
        (language === 'python' && trimmed.endsWith(':')) ||
        (language !== 'python' && trimmed.endsWith('{'))
          ? '    '
          : '';
      if (leadingSpaces.length > 0 || extraIndent.length > 0) {
        e.preventDefault();
        const insert = '\n' + leadingSpaces + extraIndent;
        const next = value.substring(0, start) + insert + value.substring(end);
        onChange(next);
        requestAnimationFrame(() => {
          if (textareaRef.current) {
            const pos = start + insert.length;
            textareaRef.current.selectionStart = textareaRef.current.selectionEnd = pos;
          }
        });
      }
    }
  };

  return (
    <div className="flex flex-col rounded-xl border border-slate-800 bg-[#0B0F17] overflow-hidden">
      {!hideHeader && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 bg-[#111827] border-b border-slate-800">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 mr-1">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
            </div>
            {onLanguageChange ? (
              <div className="inline-flex flex-wrap rounded-lg bg-slate-950 p-0.5 border border-slate-800 text-xs font-semibold gap-0.5">
                {allowedLanguages.map((langId) => {
                  const m = LANGUAGES[langId];
                  const active = language === langId;
                  return (
                    <button
                      key={langId}
                      type="button"
                      onClick={() => onLanguageChange(langId)}
                      className={`px-2 py-1 rounded-md transition cursor-pointer border ${
                        active
                          ? m.badgeClass
                          : 'text-slate-400 hover:text-slate-200 border-transparent'
                      }`}
                    >
                      {m.icon} {compact ? m.short : m.name}
                    </button>
                  );
                })}
              </div>
            ) : (
              <span className="text-xs font-mono font-semibold text-slate-300 px-2 py-0.5 rounded bg-slate-800/80">
                {langMeta.icon} main.{langMeta.fileExt}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-[11px] text-slate-500 font-mono">Ctrl+Enter</span>
            {onReset && (
              <button
                type="button"
                onClick={() => {
                  telemetryRef.current = createEmptyTelemetry();
                  onTelemetryChange?.({ ...telemetryRef.current });
                  onReset();
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 transition cursor-pointer"
                title="Kodu Sıfırla"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {!compact && <span>Sıfırla</span>}
              </button>
            )}
            {onRun && (
              <button
                type="button"
                onClick={onRun}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 active:scale-95 transition cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{runLabel}</span>
              </button>
            )}
          </div>
        </div>
      )}

      <div className="relative flex font-mono text-sm leading-6 overflow-auto" style={{ minHeight }}>
        {/* Line numbers gutter */}
        <div
          aria-hidden="true"
          className="select-none py-3 px-2.5 text-right text-slate-500 bg-slate-900/50 border-r border-slate-800/80 shrink-0"
        >
          {lines.map((_, idx) => {
            const ln = idx + 1;
            const isActive = activeLine === ln;
            const isErr = errorLine === ln;
            return (
              <div
                key={ln}
                className={`px-1 rounded text-xs leading-6 ${
                  isErr
                    ? 'bg-rose-500/30 text-rose-300 font-bold'
                    : isActive
                    ? 'bg-amber-400/30 text-amber-300 font-bold'
                    : ''
                }`}
              >
                {ln}
              </div>
            );
          })}
        </div>

        {/* Editable textarea */}
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onPaste={(e) => {
            if (readOnly) return;
            const pasted = e.clipboardData?.getData('text') ?? '';
            if (pasted.length > 0) {
              const t = telemetryRef.current;
              t.pasteEvents += 1;
              t.pastedChars += pasted.length;
              if (pasted.length > t.largestPasteChars) {
                t.largestPasteChars = pasted.length;
              }
              onTelemetryChange?.({ ...t });
            }
          }}
          readOnly={readOnly}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          placeholder={resolvedPlaceholder}
          className="code-font flex-1 w-full resize-none bg-transparent py-3 px-3.5 text-slate-100 placeholder:text-slate-600 focus:outline-none leading-6 whitespace-pre overflow-x-auto"
          style={{ minHeight }}
        />
      </div>

      {(errorMessage || errorLine) && (
        <div className="flex items-start gap-2 px-3.5 py-2.5 bg-rose-950/60 border-t border-rose-500/40 text-xs text-rose-200">
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <div className="leading-relaxed break-words">
            {errorLine ? (
              <span className="font-mono font-semibold text-rose-100 mr-1.5">
                Satır {errorLine}:
              </span>
            ) : null}
            <span>
              {errorMessage
                ? errorLine
                  ? errorMessage.replace(new RegExp(`^Satır\\s+${errorLine}:\\s*`), '')
                  : errorMessage
                : 'Bu satırda bir hata tespit edildi.'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export interface TraceTimelineProps {
  trace?: TraceStep[];
  ok: boolean;
  errorLine?: number | null;
  errorMessage?: string | null;
  emptyNote?: string;
}

export const TraceTimeline: React.FC<TraceTimelineProps> = ({
  trace,
  ok,
  errorLine = null,
  errorMessage = null,
  emptyNote = 'Bu çalıştırmada izlenen adım yok.',
}) => {
  if (!trace || trace.length === 0) {
    return (
      <div className="rounded-xl border border-slate-800 bg-[#0B0F17] p-3 text-xs text-slate-400">
        {emptyNote}
      </div>
    );
  }

  const lastIdx = trace.length - 1;
  const lastStep = trace[lastIdx];
  const needsSeparateErrorRow = !ok && errorLine != null && lastStep.line !== errorLine;

  return (
    <div className="rounded-xl border border-slate-800 bg-[#0B0F17] overflow-hidden">
      <div className="flex items-center justify-between px-3.5 py-2 bg-[#111827] border-b border-slate-800 text-xs">
        <span className="font-semibold text-slate-200">
          🔍 Adım Adım Değer Akışı ({trace.length} adım)
        </span>
        {trace.length >= 50 && (
          <span className="text-[11px] text-slate-400">İlk 50 adım</span>
        )}
      </div>

      <div className="max-h-64 overflow-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-900/70 border-b border-slate-800 text-[11px] text-slate-400">
              <th className="py-1.5 px-3 font-medium">Adım #</th>
              <th className="py-1.5 px-2.5 font-medium">Satır</th>
              <th className="py-1.5 px-3 font-medium">Değişken Değerleri</th>
              <th className="py-1.5 px-3 font-medium">Çıktı</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70 font-mono">
            {trace.map((item, idx) => {
              const isErrorStep = !ok && idx === lastIdx && !needsSeparateErrorRow;
              const varEntries = Object.entries(item.vars);
              return (
                <tr
                  key={`${item.step}-${idx}`}
                  className={
                    isErrorStep
                      ? 'bg-rose-950/50 text-rose-200'
                      : 'hover:bg-slate-900/50 text-slate-200'
                  }
                >
                  <td className="py-1.5 px-3 whitespace-nowrap font-semibold">
                    #{item.step}
                  </td>
                  <td className="py-1.5 px-2.5 whitespace-nowrap">
                    <span
                      className={`px-1.5 py-0.5 rounded text-[11px] ${
                        isErrorStep
                          ? 'bg-rose-500/30 text-rose-200 font-bold'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      Satır {item.line}
                    </span>
                  </td>
                  <td className="py-1.5 px-3">
                    {varEntries.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {varEntries.map(([k, v]) => (
                          <span
                            key={k}
                            className="inline-flex items-center px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[11px]"
                          >
                            <span className="text-sky-300">{k}</span>
                            <span className="text-slate-500 mx-0.5">=</span>
                            <span className="text-slate-100 break-all">{v}</span>
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="text-slate-500 font-sans">—</span>
                    )}
                    {isErrorStep && errorMessage && (
                      <div className="mt-1 font-sans text-[11px] text-rose-300">
                        ⚠️ {errorMessage}
                      </div>
                    )}
                  </td>
                  <td className="py-1.5 px-3 text-emerald-300 whitespace-pre-wrap">
                    {item.output ? item.output : <span className="text-slate-600">—</span>}
                  </td>
                </tr>
              );
            })}
            {needsSeparateErrorRow && (
              <tr className="bg-rose-950/50 text-rose-200">
                <td className="py-1.5 px-3 whitespace-nowrap font-semibold">Hata</td>
                <td className="py-1.5 px-2.5 whitespace-nowrap">
                  <span className="px-1.5 py-0.5 rounded text-[11px] bg-rose-500/30 text-rose-200 font-bold">
                    Satır {errorLine}
                  </span>
                </td>
                <td colSpan={2} className="py-1.5 px-3 font-sans text-[11px] text-rose-300">
                  ⚠️ {errorMessage || 'Çalıştırma bu satırda durdu.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const CodeSnippetBar: React.FC<{
  chips: { label: string; insert: string }[];
  onInsert: (code: string) => void;
}> = ({ chips, onInsert }) => (
  <div className="flex flex-wrap items-center gap-1.5">
    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 mr-1">
      <Sparkles className="w-3 h-3 text-amber-400" /> Hızlı Ekle:
    </span>
    {chips.map((c) => (
      <button
        key={c.label}
        type="button"
        onClick={() => onInsert(c.insert)}
        className="px-2 py-0.5 rounded-md text-xs font-mono bg-slate-800/90 hover:bg-indigo-500/30 text-sky-300 border border-slate-700 hover:border-indigo-400/60 transition cursor-pointer"
      >
        {c.label}
      </button>
    ))}
  </div>
);
