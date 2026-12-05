import React, { useRef } from 'react';
import { CodeLanguage, LANGUAGES } from '../types';
import { Play, RotateCcw, Sparkles } from 'lucide-react';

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
  placeholder?: string;
  minHeight?: string;
  readOnly?: boolean;
  compact?: boolean;
  accentClass?: string;
  hideHeader?: boolean;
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
  placeholder,
  minHeight = '180px',
  readOnly = false,
  compact = false,
  accentClass = 'from-indigo-500 to-cyan-500',
  hideHeader = false,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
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
    <div className="flex flex-col rounded-2xl border border-slate-700/80 bg-slate-950/95 shadow-xl overflow-hidden">
      {!hideHeader && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 bg-slate-900/90 border-b border-slate-800">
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
                onClick={onReset}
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
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold text-white bg-gradient-to-r ${accentClass} hover:brightness-110 active:scale-95 transition shadow-lg cursor-pointer`}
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
