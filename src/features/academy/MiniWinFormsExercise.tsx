import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CodeEditor, CodeSnippetBar } from '../../components/CodeEditor';
import { WinFormsControlKind, WinFormsTask } from '../../types';
import { sound } from '../../utils/sound';
import {
  AppWindow,
  BarChart2,
  Check,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  CircleDot,
  Hash,
  List,
  MousePointerClick,
  Move,
  Play,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Tag,
  Trash2,
  Type,
} from 'lucide-react';

interface PlacedWinControl {
  id: string;
  type: WinFormsControlKind;
  name: string;
  text: string;
  x: number;
  y: number;
  numValue?: number;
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
  {
    type: 'ComboBox',
    label: 'ComboBox',
    prefix: 'comboBox',
    defaultText: 'Seçenek A',
    icon: <ChevronDown className="w-3.5 h-3.5" />,
  },
  {
    type: 'ProgressBar',
    label: 'ProgressBar',
    prefix: 'progressBar',
    defaultText: '50',
    icon: <BarChart2 className="w-3.5 h-3.5" />,
  },
  {
    type: 'RadioButton',
    label: 'RadioButton',
    prefix: 'radioButton',
    defaultText: 'Seçim 1',
    icon: <CircleDot className="w-3.5 h-3.5" />,
  },
  {
    type: 'NumericUpDown',
    label: 'NumericUpDown',
    prefix: 'numericUpDown',
    defaultText: '1',
    icon: <Hash className="w-3.5 h-3.5" />,
  },
];

function normalizeCs(str: string): string {
  return str.replace(/\s+/g, '').toLowerCase();
}

function insertWinFormsSnippet(current: string, snippet: string): string {
  const trimmedEnd = current.trimEnd();
  if (!trimmedEnd) return snippet;
  const lastBrace = trimmedEnd.lastIndexOf('}');
  if (lastBrace !== -1 && trimmedEnd.includes('private void')) {
    const before = trimmedEnd.slice(0, lastBrace).replace(/\n[ \t]*$/, '');
    const indented = snippet
      .split('\n')
      .map((line) => `    ${line}`)
      .join('\n');
    return `${before}\n${indented}\n}`;
  }
  return `${trimmedEnd}\n${snippet}`;
}

function buildWinFormsChips(task: WinFormsTask): { label: string; insert: string }[] {
  const normReq = task.mustIncludeCode.map((s) => normalizeCs(s));
  const chips: { label: string; insert: string }[] = [];
  const pushUnique = (label: string, insert: string) => {
    if (!chips.some((c) => c.label === label)) chips.push({ label, insert });
  };

  if (normReq.some((s) => s.includes('convert.toint32')) || normReq.some((s) => s.includes('textbox2.text'))) {
    pushUnique('int b = Convert.ToInt32(textBox2.Text);', 'int b = Convert.ToInt32(textBox2.Text);');
    pushUnique('label1.Text = (a + b).ToString();', 'label1.Text = (a + b).ToString();');
  } else if (normReq.some((s) => s.includes('checkbox1.checked'))) {
    pushUnique('listBox1.Items.Add(textBox1.Text);', 'listBox1.Items.Add(textBox1.Text);');
    pushUnique('if (checkBox1.Checked)', 'if (checkBox1.Checked) {\n    listBox1.Items.Add("⭐ " + textBox1.Text);\n}');
  } else if (normReq.some((s) => s.includes('newogrenci'))) {
    pushUnique('listBox1.Items.Add(ogr.Ad + " - " + ogr.Durum());', 'listBox1.Items.Add(ogr.Ad + " - " + ogr.Durum());');
  } else if (normReq.some((s) => s.includes('combobox1.selecteditem'))) {
    pushUnique('progressBar1.Value = 100;', 'progressBar1.Value = 100;');
    pushUnique('label1.Text = "Seçilen: " + secim;', 'label1.Text = "Seçilen: " + secim;');
  } else if (normReq.some((s) => s.includes('radiobutton1.checked'))) {
    pushUnique(
      'if (radioButton1.Checked) { label1.Text = "Puan: " + puan; }',
      'if (radioButton1.Checked)\n{\n    label1.Text = "Puan: " + puan;\n}'
    );
  } else if (normReq.some((s) => s.includes('label1.text'))) {
    pushUnique('label1.Text = "Hoş Geldin";', 'label1.Text = "Hoş Geldin";');
  }

  for (const req of task.mustIncludeCode) {
    if (!chips.some((c) => normalizeCs(c.insert).includes(normalizeCs(req)))) {
      pushUnique(req, req);
    }
  }

  pushUnique('MessageBox.Show("Hazır!");', 'MessageBox.Show("Hazır!");');
  return chips.slice(0, 5);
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
  const [dragOverCanvas, setDragOverCanvas] = useState(false);
  const [hasMovedOrEdited, setHasMovedOrEdited] = useState(false);

  const canvasRef = useRef<HTMLDivElement | null>(null);
  const dragMoveRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  useEffect(() => {
    setControls([]);
    setSelectedId(null);
    setCode(task.starterCode);
    setPreviewMsg(null);
    setCheckedMap({});
    setListItemsMap({});
    setHasMovedOrEdited(false);
  }, [task]);

  const getMaxCanvasX = () => {
    const w = canvasRef.current?.clientWidth || 340;
    return Math.max(120, w - 154);
  };

  const addControl = (kind: WinFormsControlKind, dropPos?: { x: number; y: number }) => {
    if (solved) return;
    sound.click();
    const meta = TOOLBOX_ITEMS.find((t) => t.type === kind) || TOOLBOX_ITEMS[0];
    const countOfKind = controls.filter((c) => c.type === kind).length + 1;
    const idx = controls.length;
    const canvasW = canvasRef.current?.clientWidth || 360;
    const cols = canvasW < 460 ? 2 : 3;
    const colW = canvasW < 460 ? 152 : 168;
    const defaultX = Math.min(getMaxCanvasX(), (idx % cols) * colW + 10);
    const defaultY = Math.floor(idx / cols) * 86 + 10;
    const item: PlacedWinControl = {
      id: `${kind}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type: kind,
      name: `${meta.prefix}${countOfKind}`,
      text: meta.defaultText ? `${meta.defaultText}` : '',
      x: dropPos ? Math.max(6, Math.min(getMaxCanvasX(), Math.round(dropPos.x))) : defaultX,
      y: dropPos ? Math.max(6, Math.min(230, Math.round(dropPos.y))) : defaultY,
      numValue: kind === 'ProgressBar' ? 40 : kind === 'NumericUpDown' ? 1 : undefined,
    };
    setControls((prev) => [...prev, item]);
    setSelectedId(item.id);
    setPreviewMsg(`${item.name} (${kind}) forma eklendi — üst başlığından sürükleyip konumlandırabilirsin.`);
  };

  const selectedControl = controls.find((c) => c.id === selectedId) || null;

  const updateSelected = (patch: Partial<PlacedWinControl>) => {
    if (!selectedId || solved) return;
    setHasMovedOrEdited(true);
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
    setHasMovedOrEdited(false);
  };

  const simulateFormButtonClick = () => {
    sound.click();
    const tb1 = controls.find((c) => c.type === 'TextBox');
    const tb2 = controls.filter((c) => c.type === 'TextBox')[1];
    const lbl = controls.find((c) => c.type === 'Label');
    const lb = controls.find((c) => c.type === 'ListBox');
    const cb = controls.find((c) => c.type === 'CheckBox');
    const pb = controls.find((c) => c.type === 'ProgressBar');
    const cmb = controls.find((c) => c.type === 'ComboBox');
    const numCtrl = controls.find((c) => c.type === 'NumericUpDown');

    const norm = normalizeCs(code);
    let didAction = false;

    if (lbl && norm.includes('convert.toint32') && tb1 && tb2) {
      const n1 = Number(tb1.text) || 0;
      const n2 = Number(tb2.text) || 0;
      const sum = n1 + n2;
      setControls((prev) =>
        prev.map((c) => (c.id === lbl.id ? { ...c, text: `Sonuç: ${sum}` } : c))
      );
      setPreviewMsg(`▶ Canlı Çalıştırma: ${n1} + ${n2} = ${sum} (${lbl.name}.Text güncellendi)`);
      didAction = true;
    } else if (lbl && cmb && norm.includes('.selecteditem')) {
      setControls((prev) =>
        prev.map((c) => (c.id === lbl.id ? { ...c, text: `Seçilen: ${cmb.text}` } : c))
      );
      setPreviewMsg(`▶ Canlı Çalıştırma: ${cmb.name}.SelectedItem → "${cmb.text}"`);
      didAction = true;
    } else if (lbl && numCtrl && norm.includes('.value')) {
      const score = (numCtrl.numValue ?? Number(numCtrl.text)) || 1;
      setControls((prev) =>
        prev.map((c) => (c.id === lbl.id ? { ...c, text: `Puan: ${score}` } : c))
      );
      setPreviewMsg(`▶ Canlı Çalıştırma: ${numCtrl.name}.Value = ${score} → ${lbl.name}.Text`);
      didAction = true;
    } else if (lbl) {
      const lblAssign = code.match(/([a-zA-Z0-9_]+)\.Text\s*=\s*"([^"]*)"(?:\s*\+\s*([a-zA-Z0-9_]+)\.Text)?/);
      if (lblAssign) {
        const targetName = lblAssign[1].toLowerCase();
        const extraName = lblAssign[3]?.toLowerCase();
        const extraCtrl = extraName ? controls.find((c) => c.name.toLowerCase() === extraName) : null;
        const nextText = lblAssign[2] + (extraCtrl ? extraCtrl.text : '');
        setControls((prev) =>
          prev.map((c) =>
            c.name.toLowerCase() === targetName || c.id === lbl.id ? { ...c, text: nextText } : c
          )
        );
        setPreviewMsg(`▶ Canlı Çalıştırma: ${lblAssign[1]}.Text = "${nextText}" uygulandı.`);
        didAction = true;
      }
    }

    if (pb && norm.includes('.value')) {
      const valMatch = code.match(/progressBar\w*\.Value\s*=\s*(\d+)/i);
      const nextVal = valMatch ? Math.min(100, Math.max(0, Number(valMatch[1]))) : 100;
      setControls((prev) =>
        prev.map((c) =>
          c.id === pb.id ? { ...c, numValue: nextVal, text: String(nextVal) } : c
        )
      );
      setPreviewMsg(`▶ Canlı Çalıştırma: ${pb.name}.Value = ${nextVal}%`);
      didAction = true;
    }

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

  const step1Checks = useMemo(
    () =>
      task.requiredControls.map((req) => {
        const matched = controls.filter((c) => c.type === req.type);
        const need = req.minCount ?? 1;
        return {
          type: req.type,
          count: matched.length,
          need,
          ok: matched.length >= need,
          textContains: req.textContains,
          nameContains: req.nameContains,
        };
      }),
    [controls, task.requiredControls]
  );

  const step1Done = step1Checks.every((s) => s.ok);

  const propChecksPass = useMemo(
    () =>
      task.requiredControls.every((req) => {
        const matched = controls.filter((c) => c.type === req.type);
        if (matched.length < (req.minCount ?? 1)) return false;
        if (req.textContains) {
          const needle = req.textContains.toLowerCase();
          if (!matched.some((c) => c.text.toLowerCase().includes(needle))) return false;
        }
        if (req.nameContains) {
          const needle = req.nameContains.toLowerCase();
          if (!matched.some((c) => c.name.toLowerCase().includes(needle))) return false;
        }
        return true;
      }),
    [controls, task.requiredControls]
  );

  const step2Done = step1Done && propChecksPass;

  const normCode = useMemo(() => normalizeCs(code), [code]);
  const step3Checks = useMemo(
    () =>
      task.mustIncludeCode.map((snippet) => ({
        snippet,
        ok: normCode.includes(normalizeCs(snippet)),
      })),
    [normCode, task.mustIncludeCode]
  );
  const step3Done = step3Checks.every((s) => s.ok);
  const csChips = useMemo(() => buildWinFormsChips(task), [task]);

  const handleDragPointerMove = (clientX: number, clientY: number) => {
    const d = dragMoveRef.current;
    if (!d) return;
    const dx = clientX - d.startX;
    const dy = clientY - d.startY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      setHasMovedOrEdited(true);
    }
    const maxX = getMaxCanvasX();
    setControls((prev) =>
      prev.map((c) =>
        c.id === d.id
          ? {
              ...c,
              x: Math.max(6, Math.min(maxX, Math.round(d.origX + dx))),
              y: Math.max(6, Math.min(235, Math.round(d.origY + dy))),
            }
          : c
      )
    );
  };

  return (
    <div className="space-y-4">
      {/* Live 3-Step Form & Code Guide */}
      <div className="rounded-2xl border border-violet-500/35 bg-slate-950/90 p-3.5 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-violet-300 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            Canlı 3 Adımlı Form &amp; Kod Rehberi
          </span>
          <span className="text-[11px] font-bold text-slate-400">
            {[step1Done, step2Done, step3Done].filter(Boolean).length}/3 Adım Hazır
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          {/* Step 1 */}
          <div
            className={`rounded-xl border p-2.5 space-y-1.5 transition ${
              step1Done
                ? 'bg-emerald-500/10 border-emerald-500/45 text-emerald-100'
                : 'bg-slate-900/90 border-slate-800 text-slate-300'
            }`}
          >
            <div className="flex items-center justify-between gap-1 font-bold">
              <span>1. Nesneleri Forma Ekle</span>
              {step1Done ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              ) : (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">Bekliyor</span>
              )}
            </div>
            <div className="flex flex-wrap gap-1">
              {step1Checks.map((s, i) => (
                <span
                  key={i}
                  className={`text-[10px] px-1.5 py-0.5 rounded border font-mono ${
                    s.ok
                      ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'
                      : 'bg-slate-950 border-slate-700 text-slate-400'
                  }`}
                >
                  {s.ok ? '✓' : '○'} {s.type} ({Math.min(s.count, s.need)}/{s.need})
                </span>
              ))}
            </div>
          </div>

          {/* Step 2 */}
          <div
            className={`rounded-xl border p-2.5 space-y-1 transition ${
              step2Done
                ? 'bg-emerald-500/10 border-emerald-500/45 text-emerald-100'
                : 'bg-slate-900/90 border-slate-800 text-slate-300'
            }`}
          >
            <div className="flex items-center justify-between gap-1 font-bold">
              <span>2. Name / Text &amp; Konum</span>
              {step2Done ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              ) : (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">Adım 1 sonrası</span>
              )}
            </div>
            <p className="text-[11px] opacity-85 leading-snug">
              {!step1Done
                ? 'Önce gerekli nesneleri ekle, sonra sürükleyip Name/Text ayarlarını gör.'
                : !propChecksPass
                ? 'Seçili nesnenin Name veya Text kuralını Properties kutusundan tamamla.'
                : hasMovedOrEdited
                ? '✓ Nesneler konumlandırıldı ve özellikleri hazır!'
                : '✓ Özellikler hazır! İstersen nesneleri parmağınla sürükleyip düzenle.'}
            </p>
          </div>

          {/* Step 3 */}
          <div
            className={`rounded-xl border p-2.5 space-y-1.5 transition ${
              step3Done
                ? 'bg-emerald-500/10 border-emerald-500/45 text-emerald-100'
                : 'bg-slate-900/90 border-slate-800 text-slate-300'
            }`}
          >
            <div className="flex items-center justify-between gap-1 font-bold">
              <span>3. C# Olay Kodu &amp; Test</span>
              {step3Done ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              ) : (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">Kod yaz</span>
              )}
            </div>
            <div className="flex flex-wrap gap-1">
              {step3Checks.map((s, i) => (
                <code
                  key={i}
                  className={`text-[10px] px-1.5 py-0.5 rounded border ${
                    s.ok
                      ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'
                      : 'bg-slate-950 border-slate-700 text-slate-400'
                  }`}
                >
                  {s.ok ? '✓' : '○'} {s.snippet}
                </code>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Toolbox */}
      <div className="rounded-2xl border border-slate-800 bg-slate-950/85 p-3.5 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-violet-300 flex items-center gap-1.5">
            <Plus className="w-3.5 h-3.5" />
            Araç Kutusu (Toolbox) — Dokun ve Ekle / Forma Sürükle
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
              draggable={!solved}
              onDragStart={(e) => {
                e.dataTransfer.setData('application/winforms-kind', tool.type);
                e.dataTransfer.effectAllowed = 'copy';
              }}
              onClick={() => addControl(tool.type)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-violet-500/35 bg-violet-500/10 hover:bg-violet-500/20 text-xs font-bold text-violet-100 transition cursor-grab active:cursor-grabbing active:scale-95 disabled:opacity-40"
            >
              {tool.icon}
              <span>+ {tool.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Form Designer + Properties */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Live Drag-and-Drop Windows Form Preview */}
        <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-[#111827] overflow-hidden">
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

          <div
            ref={canvasRef}
            onDragOver={(e) => {
              if (solved) return;
              e.preventDefault();
              setDragOverCanvas(true);
            }}
            onDragLeave={() => setDragOverCanvas(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOverCanvas(false);
              if (solved) return;
              const kind = e.dataTransfer.getData('application/winforms-kind') as WinFormsControlKind;
              if (!kind) return;
              const rect = canvasRef.current?.getBoundingClientRect();
              const dropPos = rect
                ? { x: e.clientX - rect.left - 65, y: e.clientY - rect.top - 22 }
                : undefined;
              addControl(kind, dropPos);
            }}
            onPointerMove={(e) => handleDragPointerMove(e.clientX, e.clientY)}
            onPointerUp={() => {
              dragMoveRef.current = null;
            }}
            onPointerCancel={() => {
              dragMoveRef.current = null;
            }}
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(148,163,184,0.16) 1px, transparent 1px)',
              backgroundSize: '14px 14px',
            }}
            className={`relative min-h-[300px] overflow-hidden bg-slate-950/85 p-2.5 sm:p-3 transition ${
              dragOverCanvas ? 'ring-2 ring-inset ring-violet-400 bg-violet-950/20' : ''
            }`}
          >
            {controls.length === 0 ? (
              <div className="h-[270px] rounded-xl border-2 border-dashed border-slate-800 flex flex-col items-center justify-center text-center px-4 text-xs text-slate-400 gap-1.5">
                <span className="font-semibold text-slate-300">Form Tuvali Boş</span>
                <span>
                  Yukarıdaki Araç Kutusundan bir nesneye <strong>dokun</strong> veya bu alana <strong>sürükle-bırak</strong>!
                </span>
              </div>
            ) : (
              <div className="relative w-full min-h-[280px]">
                {controls.map((ctrl) => {
                  const isSel = ctrl.id === selectedId;
                  const ring = isSel
                    ? 'ring-2 ring-amber-400 border-amber-400'
                    : 'border-slate-700 hover:border-slate-500';
                  return (
                    <div
                      key={ctrl.id}
                      style={{ left: `${ctrl.x}px`, top: `${ctrl.y}px` }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedId(ctrl.id);
                      }}
                      className={`absolute rounded-xl border p-2 bg-slate-900/95 transition-shadow w-[144px] sm:min-w-[146px] sm:max-w-[190px] select-none ${ring}`}
                    >
                      <div
                        onPointerDown={(e) => {
                          if (solved) return;
                          e.stopPropagation();
                          try {
                            (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                          } catch {
                            // Ignore if synthetic event lacks pointer capture
                          }
                          setSelectedId(ctrl.id);
                          dragMoveRef.current = {
                            id: ctrl.id,
                            startX: e.clientX,
                            startY: e.clientY,
                            origX: ctrl.x,
                            origY: ctrl.y,
                          };
                        }}
                        onPointerMove={(e) => {
                          if (dragMoveRef.current?.id === ctrl.id) {
                            e.stopPropagation();
                            handleDragPointerMove(e.clientX, e.clientY);
                          }
                        }}
                        onPointerUp={(e) => {
                          try {
                            if ((e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) {
                              (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
                            }
                          } catch {
                            // Ignore
                          }
                          dragMoveRef.current = null;
                        }}
                        onPointerCancel={() => {
                          dragMoveRef.current = null;
                        }}
                        className="flex items-center justify-between gap-2 mb-1.5 py-0.5 cursor-grab active:cursor-grabbing touch-none select-none"
                        title="Konumlandırmak için sürükle"
                      >
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-violet-300 truncate">
                          <Move className="w-3 h-3 text-slate-400 shrink-0" />
                          {ctrl.name}
                        </span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 shrink-0">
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
                        <div className="px-2 py-1 text-xs font-semibold text-emerald-200 truncate">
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
                          className="w-full px-2.5 py-1 rounded bg-white text-slate-900 text-xs font-mono border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-400"
                        />
                      )}
                      {ctrl.type === 'ListBox' && (
                        <div className="px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-[11px] font-mono text-slate-300 min-h-[42px] space-y-0.5">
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
                          <span className="truncate">{ctrl.text || 'Seçenek'}</span>
                        </button>
                      )}
                      {ctrl.type === 'ComboBox' && (
                        <select
                          value={ctrl.text || 'Seçenek A'}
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
                          className="w-full px-2 py-1 rounded bg-white text-slate-900 text-xs border border-slate-300"
                        >
                          <option value={ctrl.text || 'Seçenek A'}>{ctrl.text || 'Seçenek A'}</option>
                          <option value="Hızlı Kargo">Hızlı Kargo</option>
                          <option value="VIP Paket">VIP Paket</option>
                        </select>
                      )}
                      {ctrl.type === 'ProgressBar' && (
                        <div className="space-y-1">
                          <div className="h-3 rounded-full bg-slate-800 overflow-hidden border border-slate-700">
                            <div
                              className="h-full bg-emerald-500 transition-all"
                              style={{ width: `${Math.min(100, Math.max(0, ctrl.numValue ?? 50))}%` }}
                            />
                          </div>
                          <div className="text-[10px] text-right font-mono text-emerald-300">
                            %{Math.min(100, Math.max(0, ctrl.numValue ?? 50))}
                          </div>
                        </div>
                      )}
                      {ctrl.type === 'RadioButton' && (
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
                            className={`w-4 h-4 rounded-full border inline-flex items-center justify-center ${
                              checkedMap[ctrl.id] ? 'border-sky-400' : 'border-slate-500'
                            }`}
                          >
                            {checkedMap[ctrl.id] && <span className="w-2 h-2 rounded-full bg-sky-400" />}
                          </span>
                          <span className="truncate">{ctrl.text || 'Seçim'}</span>
                        </button>
                      )}
                      {ctrl.type === 'NumericUpDown' && (
                        <div className="flex items-center justify-between gap-1 bg-white text-slate-900 rounded px-2 py-1 text-xs font-mono border border-slate-300">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              const next = Math.max(0, (ctrl.numValue ?? 1) - 1);
                              setControls((prev) =>
                                prev.map((c) =>
                                  c.id === ctrl.id ? { ...c, numValue: next, text: String(next) } : c
                                )
                              );
                            }}
                            className="px-1.5 rounded bg-slate-200 hover:bg-slate-300 font-bold cursor-pointer"
                          >
                            -
                          </button>
                          <span>{ctrl.numValue ?? 1}</span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              const next = (ctrl.numValue ?? 1) + 1;
                              setControls((prev) =>
                                prev.map((c) =>
                                  c.id === ctrl.id ? { ...c, numValue: next, text: String(next) } : c
                                )
                              );
                            }}
                            className="px-1.5 rounded bg-slate-200 hover:bg-slate-300 font-bold cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          {previewMsg && (
            <div className="px-3.5 py-2 border-t border-slate-800 text-[11px] text-slate-300 bg-slate-900/70">
              {previewMsg}
            </div>
          )}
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
                Seçili Nesne: <strong className="text-white">{selectedControl.type}</strong>{' '}
                <span className="text-slate-500">({selectedControl.x}, {selectedControl.y})</span>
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
              <code className="text-slate-300">Text</code> özelliklerini düzenleyebilir, başlığından sürükleyerek yerini değiştirebilirsin.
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

      {/* C# Event Handler Editor + Quick-Insert Chips */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-extrabold uppercase tracking-wider text-sky-300">
            C# Olay Kodu (Event Handler — Form1.cs)
          </div>
          <span className="text-[11px] text-slate-400">
            Mobilde aşağıdaki kod parçalarına dokunarak hızlı ekleyebilirsin
          </span>
        </div>

        <CodeSnippetBar
          chips={csChips}
          onInsert={(snippet) => {
            if (solved) return;
            sound.click();
            setCode((prev) => insertWinFormsSnippet(prev, snippet));
          }}
        />

        <CodeEditor
          value={code}
          onChange={setCode}
          language="csharp"
          onReset={() => setCode(task.starterCode)}
          minHeight="155px"
        />
      </div>

      <div className="flex flex-wrap items-center justify-end gap-2.5">
        <button
          type="button"
          disabled={controls.length === 0}
          onClick={simulateFormButtonClick}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-sky-100 bg-sky-600/25 hover:bg-sky-600/40 border border-sky-400/45 disabled:opacity-40 transition cursor-pointer disabled:cursor-not-allowed"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>Formu Çalıştır (Canlı Test)</span>
        </button>

        {!solved && (
          <button
            type="button"
            onClick={handleVerify}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm text-white bg-emerald-600 hover:bg-emerald-500 transition cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>Formu &amp; Kodu Kontrol Et</span>
          </button>
        )}
      </div>
    </div>
  );
};
