import React, { useEffect, useState } from 'react';
import { CodeEditor } from '../../components/CodeEditor';
import { WinFormsControlKind, WinFormsTask } from '../../types';
import { sound } from '../../utils/sound';
import {
  AppWindow,
  Check,
  CheckSquare,
  List,
  MousePointerClick,
  Play,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  Tag,
  Trash2,
  Type,
} from 'lucide-react';

interface PlacedWinControl {
  id: string;
  type: WinFormsControlKind;
  name: string;
  text: string;
}

interface MiniWinFormsExerciseProps {
  task: WinFormsTask;
  solved: boolean;
  onPass: () => void;
  onFail: (reason: string) => void;
}

const TOOLBOX_ITEMS: {
  type: WinFormsControlKind;
  label: string;
  prefix: string;
  defaultText: string;
  icon: React.ReactNode;
}[] = [
  {
    type: 'Button',
    label: 'Button',
    prefix: 'button',
    defaultText: 'Tıkla',
    icon: <MousePointerClick className="w-3.5 h-3.5" />,
  },
  {
    type: 'Label',
    label: 'Label',
    prefix: 'label',
    defaultText: 'Sonuç:',
    icon: <Tag className="w-3.5 h-3.5" />,
  },
  {
    type: 'TextBox',
    label: 'TextBox',
    prefix: 'textBox',
    defaultText: '',
    icon: <Type className="w-3.5 h-3.5" />,
  },
  {
    type: 'ListBox',
    label: 'ListBox',
    prefix: 'listBox',
    defaultText: 'Örnek Satır',
    icon: <List className="w-3.5 h-3.5" />,
  },
  {
    type: 'CheckBox',
    label: 'CheckBox',
    prefix: 'checkBox',
    defaultText: 'Onaylıyorum',
    icon: <CheckSquare className="w-3.5 h-3.5" />,
  },
];

function normalizeCs(str: string): string {
  return str.replace(/\s+/g, '').toLowerCase();
}

export const MiniWinFormsExercise: React.FC<MiniWinFormsExerciseProps> = ({
  task,
  solved,
  onPass,
  onFail,
}) => {
  const [controls, setControls] = useState<PlacedWinControl[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [code, setCode] = useState(task.starterCode);
  const [previewMsg, setPreviewMsg] = useState<string | null>(null);
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
  const [listItemsMap, setListItemsMap] = useState<Record<string, string[]>>({});

  useEffect(() => {
    setControls([]);
    setSelectedId(null);
    setCode(task.starterCode);
    setPreviewMsg(null);
    setCheckedMap({});
    setListItemsMap({});
  }, [task]);

  const addControl = (kind: WinFormsControlKind) => {
    if (solved) return;
    sound.click();
    const meta = TOOLBOX_ITEMS.find((t) => t.type === kind) || TOOLBOX_ITEMS[0];
    const countOfKind = controls.filter((c) => c.type === kind).length + 1;
    const item: PlacedWinControl = {
      id: `${kind}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type: kind,
      name: `${meta.prefix}${countOfKind}`,
      text: meta.defaultText ? `${meta.defaultText}` : '',
    };
    setControls((prev) => [...prev, item]);
    setSelectedId(item.id);
    setPreviewMsg(`${item.name} (${kind}) forma eklendi.`);
  };

  const selectedControl = controls.find((c) => c.id === selectedId) || null;

  const updateSelected = (patch: Partial<PlacedWinControl>) => {
    if (!selectedId || solved) return;
    setControls((prev) => prev.map((c) => (c.id === selectedId ? { ...c, ...patch } : c)));
  };

  const removeSelected = () => {
    if (!selectedId || solved) return;
    sound.click();
    setControls((prev) => prev.filter((c) => c.id !== selectedId));
    setSelectedId(null);
  };

  const handleReset = () => {
    sound.click();
    setControls([]);
    setSelectedId(null);
    setCode(task.starterCode);
    setPreviewMsg(null);
    setCheckedMap({});
    setListItemsMap({});
  };

  const simulateFormButtonClick = () => {
    sound.click();
    const tb1 = controls.find((c) => c.type === 'TextBox');
    const tb2 = controls.filter((c) => c.type === 'TextBox')[1];
    const lbl = controls.find((c) => c.type === 'Label');
    const lb = controls.find((c) => c.type === 'ListBox');
    const cb = controls.find((c) => c.type === 'CheckBox');

    const norm = normalizeCs(code);
    let didAction = false;

    // 1. Convert.ToInt32 / toplam simülasyonu
    if (lbl && norm.includes('convert.toint32') && tb1 && tb2) {
      const n1 = Number(tb1.text) || 0;
      const n2 = Number(tb2.text) || 0;
      const sum = n1 + n2;
      setControls((prev) =>
        prev.map((c) => (c.id === lbl.id ? { ...c, text: `Sonuç: ${sum}` } : c))
      );
      setPreviewMsg(`▶ Canlı Çalıştırma: ${n1} + ${n2} = ${sum} (${lbl.name}.Text güncellendi)`);
      didAction = true;
    } else if (lbl) {
      const lblAssign = code.match(/([a-zA-Z0-9_]+)\.Text\s*=\s*"([^"]*)"/);
      if (lblAssign) {
        const targetName = lblAssign[1].toLowerCase();
        const nextText = lblAssign[2];
        setControls((prev) =>
          prev.map((c) =>
            c.name.toLowerCase() === targetName || c.id === lbl.id ? { ...c, text: nextText } : c
          )
        );
        setPreviewMsg(`▶ Canlı Çalıştırma: ${lblAssign[1]}.Text = "${nextText}" uygulandı.`);
        didAction = true;
      }
    }

    // 2. ListBox.Items.Add simülasyonu
    if (lb && norm.includes('.items.add')) {
      const isCbChecked = cb ? Boolean(checkedMap[cb.id]) : false;
      const needsCheck = norm.includes('checked');
      if (needsCheck && cb && !isCbChecked) {
        setPreviewMsg(`▶ Canlı Çalıştırma: ${cb.name}.Checked false olduğu için if bloğuna girilmedi.`);
        didAction = true;
      } else {
        const val = tb1?.text?.trim() || 'Yeni Öğe';
        const line = norm.includes('newogrenci')
          ? `${val} - Geçti`
          : isCbChecked
          ? `⭐ ${val}`
          : val;
        setListItemsMap((prev) => ({
          ...prev,
          [lb.id]: [...(prev[lb.id] || []), line],
        }));
        setPreviewMsg(`▶ Canlı Çalıştırma: "${line}" → ${lb.name} listesine eklendi!`);
        didAction = true;
      }
    }

    if (!didAction) {
      setPreviewMsg('▶ Form önizlemesi test edildi! Gerekli nesne ve kodları tamamlayıp kontrol et.');
    }
  };

  const handleVerify = () => {
    // 1. Validate placed form controls
    for (const req of task.requiredControls) {
      const matched = controls.filter((c) => c.type === req.type);
      const minNeed = req.minCount ?? 1;
      if (matched.length < minNeed) {
        onFail(
          `Araç Kutusundan forma en az ${minNeed} adet "${req.type}" nesnesi eklemelisin! (Şu an: ${matched.length})`
        );
        return;
      }
      if (req.textContains) {
        const needle = req.textContains.toLowerCase();
        const hasText = matched.some((c) => c.text.toLowerCase().includes(needle));
        if (!hasText) {
          onFail(
            `Eklediğin ${req.type} nesnesinin Text özelliğinde "${req.textContains}" ifadesi geçmeli.`
          );
          return;
        }
      }
      if (req.nameContains) {
        const needle = req.nameContains.toLowerCase();
        const hasName = matched.some((c) => c.name.toLowerCase().includes(needle));
        if (!hasName) {
          onFail(
            `Eklediğin ${req.type} nesnesinin Name özelliğinde "${req.nameContains}" bulunmalı.`
          );
          return;
        }
      }
    }

    // 2. Validate C# event handler code
    const normCode = normalizeCs(code);
    for (const snippet of task.mustIncludeCode) {
      if (!normCode.includes(normalizeCs(snippet))) {
        onFail(
          `C# olay kodunda şu ifade eksik görünüyor: "${snippet}". İpucu: ${task.hint}`
        );
        return;
      }
    }

    onPass();
  };

  return (
    <div className="space-y-4">
      {/* Toolbox */}
      <div className="rounded-2xl border border-slate-800 bg-slate-950/85 p-3.5 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-violet-300 flex items-center gap-1.5">
            <Plus className="w-3.5 h-3.5" />
            Araç Kutusu (Toolbox) — Forma Nesne Ekle
          </span>
          <button
            type="button"
            disabled={solved}
            onClick={handleReset}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] font-semibold text-slate-300 cursor-pointer disabled:opacity-40"
          >
            <RotateCcw className="w-3 h-3" /> Formu Temizle
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {TOOLBOX_ITEMS.map((tool) => (
            <button
              key={tool.type}
              type="button"
              disabled={solved}
              onClick={() => addControl(tool.type)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-violet-500/35 bg-violet-500/10 hover:bg-violet-500/20 text-xs font-bold text-violet-100 transition cursor-pointer active:scale-95 disabled:opacity-40"
            >
              {tool.icon}
              <span>+ {tool.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Form Designer + Properties */}
      <div className="grid lg:grid-cols-12 gap-4">
        {/* Live Windows Form Preview */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-700 bg-slate-900 overflow-hidden shadow-lg">
          <div className="px-3.5 py-2 bg-slate-800 border-b border-slate-700 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-100 min-w-0">
              <AppWindow className="w-4 h-4 text-sky-400 shrink-0" />
              <span className="truncate">{task.formTitle} (Form1.cs [Design])</span>
            </div>
            <div className="flex items-center gap-2">
              {controls.length > 0 && (
                <button
                  type="button"
                  onClick={simulateFormButtonClick}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-[11px] font-bold text-emerald-200 cursor-pointer"
                >
                  <Play className="w-3 h-3 fill-current" />
                  Formu Çalıştır
                </button>
              )}
              <div className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              </div>
            </div>
          </div>

          <div className="p-4 min-h-[210px] bg-slate-950/75 space-y-2.5">
            {controls.length === 0 ? (
              <div className="h-40 rounded-xl border-2 border-dashed border-slate-800 flex flex-col items-center justify-center text-center px-4 text-xs text-slate-500 gap-1">
                <span>Formun şu an boş.</span>
                <span>Yukarıdaki Araç Kutusundan Button, TextBox, Label veya ListBox ekle!</span>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2.5 items-start">
                {controls.map((ctrl) => {
                  const isSel = ctrl.id === selectedId;
                  const ring = isSel
                    ? 'ring-2 ring-amber-400 border-amber-400'
                    : 'border-slate-700 hover:border-slate-500';
                  return (
                    <div
                      key={ctrl.id}
                      onClick={() => setSelectedId(ctrl.id)}
                      className={`rounded-xl border p-2.5 bg-slate-900/90 cursor-pointer transition min-w-[130px] ${ring}`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[10px] font-mono font-bold text-violet-300">
                          {ctrl.name}
                        </span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                          {ctrl.type}
                        </span>
                      </div>

                      {ctrl.type === 'Button' && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedId(ctrl.id);
                            simulateFormButtonClick();
                          }}
                          className="w-full px-3 py-1.5 rounded-lg bg-sky-500/25 hover:bg-sky-500/35 border border-sky-400/60 text-center text-xs font-bold text-sky-100 cursor-pointer active:scale-95 transition"
                        >
                          {ctrl.text || 'Button'}
                        </button>
                      )}
                      {ctrl.type === 'Label' && (
                        <div className="px-2 py-1 text-xs font-semibold text-emerald-200">
                          {ctrl.text || 'Label'}
                        </div>
                      )}
                      {ctrl.type === 'TextBox' && (
                        <input
                          type="text"
                          value={ctrl.text}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedId(ctrl.id);
                          }}
                          onChange={(e) => {
                            const val = e.target.value;
                            setControls((prev) =>
                              prev.map((c) => (c.id === ctrl.id ? { ...c, text: val } : c))
                            );
                          }}
                          placeholder="değer yaz..."
                          className="w-full px-2.5 py-1 rounded bg-white text-slate-900 text-xs font-mono border border-slate-300 min-w-[110px] focus:outline-none focus:ring-2 focus:ring-sky-400"
                        />
                      )}
                      {ctrl.type === 'ListBox' && (
                        <div className="px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-[11px] font-mono text-slate-300 min-h-[44px] space-y-0.5">
                          {(listItemsMap[ctrl.id]?.length ? listItemsMap[ctrl.id] : [ctrl.text || 'Öğe 1']).map(
                            (itemTxt, idx) => (
                              <div key={idx} className="truncate">
                                • {itemTxt}
                              </div>
                            )
                          )}
                        </div>
                      )}
                      {ctrl.type === 'CheckBox' && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedId(ctrl.id);
                            setCheckedMap((prev) => ({ ...prev, [ctrl.id]: !prev[ctrl.id] }));
                          }}
                          className="flex items-center gap-1.5 text-xs text-slate-200 cursor-pointer"
                        >
                          <span
                            className={`w-4 h-4 rounded border inline-flex items-center justify-center text-[10px] ${
                              checkedMap[ctrl.id]
                                ? 'border-emerald-400 bg-emerald-500 text-slate-950 font-bold'
                                : 'border-slate-500 bg-slate-950 text-transparent'
                            }`}
                          >
                            ✓
                          </span>
                          <span>{ctrl.text || 'Seçenek'}</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {previewMsg && (
              <div className="text-[11px] text-slate-400 pt-1">{previewMsg}</div>
            )}
          </div>
        </div>

        {/* Properties Inspector */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-950/90 p-4 space-y-3">
          <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Özellikler (Properties)
          </div>

          {selectedControl ? (
            <div className="space-y-3">
              <div className="text-[11px] text-slate-400">
                Seçili Nesne: <strong className="text-white">{selectedControl.type}</strong>
              </div>
              <div className="space-y-1">
                <label className="text-[11px] text-slate-400 font-semibold">Name (Kod Adı)</label>
                <input
                  type="text"
                  disabled={solved}
                  value={selectedControl.name}
                  onChange={(e) => updateSelected({ name: e.target.value })}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-mono text-white focus:border-amber-400 focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] text-slate-400 font-semibold">Text (Görünen Yazı)</label>
                <input
                  type="text"
                  disabled={solved}
                  value={selectedControl.text}
                  onChange={(e) => updateSelected({ text: e.target.value })}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-white focus:border-amber-400 focus:outline-none"
                />
              </div>
              <button
                type="button"
                disabled={solved}
                onClick={removeSelected}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/35 text-xs font-semibold text-rose-200 cursor-pointer disabled:opacity-40"
              >
                <Trash2 className="w-3.5 h-3.5" /> Seçili Nesneyi Sil
              </button>
            </div>
          ) : (
            <div className="text-xs text-slate-500 leading-relaxed py-6">
              Formun üzerindeki bir nesneye tıklayarak <code className="text-slate-300">Name</code> ve{' '}
              <code className="text-slate-300">Text</code> özelliklerini düzenleyebilirsin.
            </div>
          )}

          {/* Checklist of Required Controls */}
          <div className="pt-2 border-t border-slate-800 space-y-1.5">
            <div className="text-[11px] font-bold text-slate-400">Gerekli Nesneler:</div>
            <div className="flex flex-wrap gap-1.5">
              {task.requiredControls.map((req, idx) => {
                const count = controls.filter((c) => c.type === req.type).length;
                const ok = count >= (req.minCount ?? 1);
                return (
                  <span
                    key={idx}
                    className={`text-[11px] px-2 py-0.5 rounded-md border ${
                      ok
                        ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                        : 'bg-slate-900 border-slate-700 text-slate-400'
                    }`}
                  >
                    {ok ? '✓' : '○'} {req.minCount ?? 1}x {req.type}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* C# Event Handler Editor */}
      <div className="space-y-2">
        <div className="text-xs font-extrabold uppercase tracking-wider text-sky-300">
          C# Olay Kodu (Event Handler — Form1.cs)
        </div>
        <CodeEditor
          value={code}
          onChange={setCode}
          language="csharp"
          onReset={() => setCode(task.starterCode)}
          minHeight="155px"
        />
      </div>

      {!solved && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleVerify}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition cursor-pointer shadow-lg"
          >
            <Check className="w-4 h-4" />
            <span>Formu &amp; Kodu Kontrol Et</span>
          </button>
        </div>
      )}
    </div>
  );
};
