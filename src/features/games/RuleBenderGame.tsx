import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  ChevronRight,
  HelpCircle,
  Lock,
  RotateCcw,
  Sparkles,
  Star,
  Undo2,
  Wand2,
} from 'lucide-react';
import { PlayerProfile, SkillLevel } from '../../types';
import { LevelTierFilterBar } from '../../components/LevelTierFilterBar';
import { getLevelRangeForIndex } from '../../utils/langHelpers';
import { sound } from '../../utils/sound';
import { awardXp } from '../../utils/storage';

type NounType = 'KAHRAMAN' | 'DUVAR' | 'KAPI' | 'KAYA' | 'LAV' | 'ANAHTAR';
type PropType = 'SEN' | 'ENGEL' | 'KAZAN' | 'IT' | 'TEHLIKE' | 'ACIK';
type TextVal = NounType | 'IS' | PropType;

interface WorldEntity {
  id: string;
  kind: 'obj' | 'text';
  noun?: NounType;
  textKind?: 'noun' | 'verb' | 'prop';
  textVal?: TextVal;
  x: number;
  y: number;
}

interface ActiveRule {
  noun: NounType;
  prop: PropType;
  key: string;
}

interface ParsedRules {
  rules: ActiveRule[];
  activeTileIds: Set<string>;
  propsByNoun: Record<NounType, Set<PropType>>;
}

interface RuleLevelSpec {
  id: number;
  title: string;
  subtitle: string;
  story: string;
  hint: string;
  cols: number;
  rows: number;
  par: number;
  build: () => WorldEntity[];
}

function makeEntityBuilder() {
  let seq = 1;
  const obj = (noun: NounType, x: number, y: number): WorldEntity => ({
    id: `o-${seq++}`,
    kind: 'obj',
    noun,
    x,
    y,
  });
  const txt = (textKind: 'noun' | 'verb' | 'prop', textVal: TextVal, x: number, y: number): WorldEntity => ({
    id: `t-${seq++}`,
    kind: 'text',
    textKind,
    textVal,
    x,
    y,
  });
  return { obj, txt };
}

const LEVELS: RuleLevelSpec[] = [
  {
    id: 1,
    title: 'Kapıya Ulaş',
    subtitle: 'İlk Kuralı İnşa Et',
    story:
      'Zindanın yasaları taş bloklarla yazılır! `KAZAN` rününü iterek `KAPI = KAZAN` kuralını tamamla ve sihirli kapıya yürü!',
    hint: 'Sağa ve aşağı inip `KAZAN` bloğunun sağına geç, sonra sola iterek `KAPI = KAZAN` cümlesini birleştir!',
    cols: 9,
    rows: 7,
    par: 14,
    build: () => {
      const { obj, txt } = makeEntityBuilder();
      return [
        txt('noun', 'KAHRAMAN', 0, 0),
        txt('verb', 'IS', 1, 0),
        txt('prop', 'SEN', 2, 0),
        txt('noun', 'DUVAR', 6, 0),
        txt('verb', 'IS', 7, 0),
        txt('prop', 'ENGEL', 8, 0),
        obj('DUVAR', 4, 2),
        obj('DUVAR', 4, 4),
        obj('KAHRAMAN', 2, 3),
        obj('KAPI', 7, 3),
        txt('noun', 'KAPI', 2, 5),
        txt('verb', 'IS', 3, 5),
        txt('prop', 'KAZAN', 5, 5),
      ];
    },
  },
  {
    id: 2,
    title: 'Duvarı Kır!',
    subtitle: 'Yasaları Bozma Sanatı',
    story:
      'Kapı geçilmez bir duvarın arkasında kilitli! Ama duvarı engel yapan şey taş değil, `DUVAR = ENGEL` kuralı!',
    hint: '`DUVAR = ENGEL` cümlesindeki `=` veya `ENGEL` bloğunu aşağı iterek kuralı boz, sonra duvarın içinden geç!',
    cols: 9,
    rows: 7,
    par: 11,
    build: () => {
      const { obj, txt } = makeEntityBuilder();
      const list: WorldEntity[] = [
        txt('noun', 'KAHRAMAN', 0, 0),
        txt('verb', 'IS', 1, 0),
        txt('prop', 'SEN', 2, 0),
        txt('noun', 'KAPI', 7, 0),
        txt('verb', 'IS', 7, 1),
        txt('prop', 'KAZAN', 7, 2),
        obj('KAHRAMAN', 1, 3),
        obj('KAPI', 7, 4),
        txt('noun', 'DUVAR', 1, 4),
        txt('verb', 'IS', 2, 4),
        txt('prop', 'ENGEL', 3, 4),
      ];
      for (let y = 0; y < 7; y++) list.push(obj('DUVAR', 5, y));
      return list;
    },
  },
  {
    id: 3,
    title: 'Kaya Altındır',
    subtitle: 'Hedefi Değiştir',
    story:
      'Kapı erişilemez bir kafesin içinde ve duvar kuralı da içeride kilitli! Kapıya ulaşamıyorsan zaferin anlamını değiştir!',
    hint: '`KAYA` rününü aşağı iterek `KAPI` rününün yerine koy — böylece `KAYA = KAZAN` olsun ve sol alttaki kayaya dokun!',
    cols: 9,
    rows: 7,
    par: 8,
    build: () => {
      const { obj, txt } = makeEntityBuilder();
      const list: WorldEntity[] = [
        txt('noun', 'KAHRAMAN', 0, 0),
        txt('verb', 'IS', 1, 0),
        txt('prop', 'SEN', 2, 0),
        txt('noun', 'DUVAR', 6, 1),
        txt('verb', 'IS', 7, 1),
        txt('prop', 'ENGEL', 8, 1),
        obj('KAPI', 7, 4),
        obj('KAHRAMAN', 2, 1),
        txt('noun', 'KAYA', 2, 2),
        txt('noun', 'KAPI', 2, 4),
        txt('verb', 'IS', 3, 4),
        txt('prop', 'KAZAN', 4, 4),
        obj('KAYA', 1, 5),
      ];
      for (let y = 0; y < 7; y++) list.push(obj('DUVAR', 5, y));
      return list;
    },
  },
  {
    id: 4,
    title: 'Lavı Evcilleştir',
    subtitle: 'Tehlikeyi Sil',
    story:
      'Kızgın bir lav nehri kapıyla arana girdi! Lav yakıcıdır — ta ki sen `LAV = TEHLİKE` yasasını bozana kadar!',
    hint: '`LAV = TEHLİKE` satırından `=` ya da `TEHLİKE` bloğunu itip kuralı boz; lav zararsız hale gelince üzerinden yürü!',
    cols: 9,
    rows: 7,
    par: 12,
    build: () => {
      const { obj, txt } = makeEntityBuilder();
      const list: WorldEntity[] = [
        txt('noun', 'KAHRAMAN', 0, 0),
        txt('verb', 'IS', 1, 0),
        txt('prop', 'SEN', 2, 0),
        txt('noun', 'KAPI', 7, 0),
        txt('verb', 'IS', 7, 1),
        txt('prop', 'KAZAN', 7, 2),
        obj('KAHRAMAN', 1, 2),
        obj('KAPI', 7, 4),
        txt('noun', 'LAV', 1, 4),
        txt('verb', 'IS', 2, 4),
        txt('prop', 'TEHLIKE', 3, 4),
      ];
      for (let y = 0; y < 7; y++) list.push(obj('LAV', 5, y));
      return list;
    },
  },
  {
    id: 5,
    title: 'Kimlik Değişimi',
    subtitle: 'Kaya Ol!',
    story:
      'Kahraman soldaki odada hapsoldu ama duvarın öbür tarafında kapının hemen yanında bir KAYA duruyor! Kendini kayaya dönüştür!',
    hint: '`KAYA` rününü 2 adım aşağı iterek `KAYA = SEN` kuralını kur; ardından SAĞA basarak dışarıdaki kayayı kapıya götür!',
    cols: 9,
    rows: 7,
    par: 8,
    build: () => {
      const { obj, txt } = makeEntityBuilder();
      const list: WorldEntity[] = [
        txt('noun', 'KAHRAMAN', 0, 0),
        txt('verb', 'IS', 1, 0),
        txt('prop', 'SEN', 2, 0),
        txt('noun', 'DUVAR', 6, 0),
        txt('verb', 'IS', 7, 0),
        txt('prop', 'ENGEL', 8, 0),
        txt('noun', 'KAPI', 6, 1),
        txt('verb', 'IS', 7, 1),
        txt('prop', 'KAZAN', 8, 1),
        obj('KAYA', 6, 4),
        obj('KAPI', 8, 4),
        obj('KAHRAMAN', 1, 1),
        txt('noun', 'KAYA', 1, 2),
        txt('verb', 'IS', 2, 4),
        txt('prop', 'SEN', 3, 4),
      ];
      for (let y = 0; y < 7; y++) list.push(obj('DUVAR', 5, y));
      return list;
    },
  },
  {
    id: 6,
    title: 'İtme Gücü',
    subtitle: 'Engeli İtilebilir Yap',
    story:
      'Geçidi dev bir KAYA tıkamış ve `KAYA = ENGEL` kuralı diğer tarafta kilitli! Kayayı yerinden oynatmak için ona `İT` özelliği kazandır!',
    hint: '`KAYA` bloğunu aşağı itip `KAYA = İT` kuralını oluştur. Artık geçitteki kayayı sağa itip kapıya ulaşabilirsin!',
    cols: 9,
    rows: 7,
    par: 14,
    build: () => {
      const { obj, txt } = makeEntityBuilder();
      const list: WorldEntity[] = [
        txt('noun', 'KAHRAMAN', 0, 0),
        txt('verb', 'IS', 1, 0),
        txt('prop', 'SEN', 2, 0),
        txt('noun', 'DUVAR', 6, 0),
        txt('verb', 'IS', 7, 0),
        txt('prop', 'ENGEL', 8, 0),
        txt('noun', 'KAYA', 6, 1),
        txt('verb', 'IS', 7, 1),
        txt('prop', 'ENGEL', 8, 1),
        txt('noun', 'KAPI', 6, 6),
        txt('verb', 'IS', 7, 6),
        txt('prop', 'KAZAN', 8, 6),
        obj('KAYA', 5, 3),
        obj('KAPI', 7, 5),
        obj('KAHRAMAN', 1, 1),
        txt('noun', 'KAYA', 1, 2),
        txt('verb', 'IS', 2, 4),
        txt('prop', 'IT', 3, 4),
      ];
      for (let y = 0; y < 7; y++) {
        if (y !== 3) list.push(obj('DUVAR', 5, y));
      }
      return list;
    },
  },
  {
    id: 7,
    title: 'Duvarların Efendisi',
    subtitle: 'Tek Hamlede Çifte Büyü',
    story:
      'Haritada hiç kapı yok! Sadece sağda kadim duvar taşları var. `DUVAR` rününü kaydırarak hem engelini kaldır hem de onu zafere dönüştür!',
    hint: '`DUVAR` rününü 3 adım aşağı it! Hem `DUVAR = ENGEL` kırılacak hem de altta `DUVAR = KAZAN` kurulacak!',
    cols: 9,
    rows: 7,
    par: 11,
    build: () => {
      const { obj, txt } = makeEntityBuilder();
      return [
        txt('noun', 'KAHRAMAN', 0, 0),
        txt('verb', 'IS', 1, 0),
        txt('prop', 'SEN', 2, 0),
        obj('DUVAR', 7, 2),
        obj('DUVAR', 7, 3),
        obj('DUVAR', 7, 4),
        obj('DUVAR', 8, 3),
        obj('KAHRAMAN', 2, 1),
        txt('noun', 'DUVAR', 2, 2),
        txt('verb', 'IS', 3, 2),
        txt('prop', 'ENGEL', 4, 2),
        txt('verb', 'IS', 3, 5),
        txt('prop', 'KAZAN', 4, 5),
      ];
    },
  },
  {
    id: 8,
    title: 'Büyük Mimar Finali',
    subtitle: 'Çok Aşamalı Kural Bükme',
    story:
      'FİNAL ZİNDANI! Sağ odada altın ANAHTAR ve dikey `= KAZAN` sütunu bekliyor ama geçitte lav var! Önce lavı söndür, sonra yeni zafer kuralını inşa et!',
    hint: '1) Önce `LAV = TEHLİKE` kuralındaki `=` bloğunu aşağı itip boz. 2) `ANAHTAR` rününü lav geçidinden sağa iterek dikey `= KAZAN` sütununun tepesine yerleştir ve altın anahtara yürü!',
    cols: 9,
    rows: 7,
    par: 18,
    build: () => {
      const { obj, txt } = makeEntityBuilder();
      const list: WorldEntity[] = [
        txt('noun', 'KAHRAMAN', 0, 0),
        txt('verb', 'IS', 1, 0),
        txt('prop', 'SEN', 2, 0),
        txt('noun', 'DUVAR', 6, 0),
        txt('verb', 'IS', 7, 0),
        txt('prop', 'ENGEL', 8, 0),
        obj('LAV', 5, 3),
        obj('ANAHTAR', 8, 2),
        txt('verb', 'IS', 7, 4),
        txt('prop', 'KAZAN', 7, 5),
        obj('KAHRAMAN', 1, 2),
        txt('noun', 'ANAHTAR', 3, 3),
        txt('noun', 'LAV', 1, 5),
        txt('verb', 'IS', 2, 5),
        txt('prop', 'TEHLIKE', 3, 5),
      ];
      for (let y = 0; y < 7; y++) {
        if (y !== 3) list.push(obj('DUVAR', 5, y));
      }
      return list;
    },
  },
];

const ALL_NOUNS: NounType[] = ['KAHRAMAN', 'DUVAR', 'KAPI', 'KAYA', 'LAV', 'ANAHTAR'];

function parseRules(entities: WorldEntity[]): ParsedRules {
  const propsByNoun: Record<NounType, Set<PropType>> = {
    KAHRAMAN: new Set(),
    DUVAR: new Set(),
    KAPI: new Set(),
    KAYA: new Set(),
    LAV: new Set(),
    ANAHTAR: new Set(),
  };

  const activeTileIds = new Set<string>();
  const ruleMap = new Map<string, ActiveRule>();
  const textEntities = entities.filter((e) => e.kind === 'text');

  const getAt = (x: number, y: number, kind: 'noun' | 'prop') =>
    textEntities.filter((t) => t.x === x && t.y === y && t.textKind === kind);

  for (const verb of textEntities) {
    if (verb.textKind !== 'verb') continue;

    // Horizontal: NOUN (x-1, y) - IS (x, y) - PROP (x+1, y)
    const leftNouns = getAt(verb.x - 1, verb.y, 'noun');
    const rightProps = getAt(verb.x + 1, verb.y, 'prop');
    for (const n of leftNouns) {
      for (const p of rightProps) {
        const noun = n.textVal as NounType;
        const prop = p.textVal as PropType;
        propsByNoun[noun].add(prop);
        activeTileIds.add(n.id);
        activeTileIds.add(verb.id);
        activeTileIds.add(p.id);
        const key = `${noun}:${prop}`;
        if (!ruleMap.has(key)) ruleMap.set(key, { noun, prop, key });
      }
    }

    // Vertical: NOUN (x, y-1) - IS (x, y) - PROP (x, y+1)
    const topNouns = getAt(verb.x, verb.y - 1, 'noun');
    const bottomProps = getAt(verb.x, verb.y + 1, 'prop');
    for (const n of topNouns) {
      for (const p of bottomProps) {
        const noun = n.textVal as NounType;
        const prop = p.textVal as PropType;
        propsByNoun[noun].add(prop);
        activeTileIds.add(n.id);
        activeTileIds.add(verb.id);
        activeTileIds.add(p.id);
        const key = `${noun}:${prop}`;
        if (!ruleMap.has(key)) ruleMap.set(key, { noun, prop, key });
      }
    }
  }

  return {
    rules: Array.from(ruleMap.values()),
    activeTileIds,
    propsByNoun,
  };
}

function cloneEntities(entities: WorldEntity[]): WorldEntity[] {
  return entities.map((e) => ({ ...e }));
}

const PROP_BADGE_STYLE: Record<PropType, string> = {
  SEN: 'bg-sky-500/25 border-sky-400/70 text-sky-200',
  ENGEL: 'bg-slate-600/35 border-slate-400/60 text-slate-200',
  KAZAN: 'bg-amber-400/25 border-amber-300 text-amber-200 shadow-[0_0_12px_rgba(251,191,36,0.35)]',
  IT: 'bg-orange-500/25 border-orange-400/70 text-orange-200',
  TEHLIKE: 'bg-rose-500/25 border-rose-400/70 text-rose-200',
  ACIK: 'bg-emerald-500/25 border-emerald-400/70 text-emerald-200',
};

const PROP_LABEL: Record<PropType, string> = {
  SEN: 'SEN',
  ENGEL: 'ENGEL',
  KAZAN: 'KAZAN',
  IT: 'İT',
  TEHLIKE: 'TEHLİKE',
  ACIK: 'AÇIK',
};

const NOUN_META: Record<NounType, { icon: string; short: string }> = {
  KAHRAMAN: { icon: '🧙', short: 'KAHR.' },
  DUVAR: { icon: '🧱', short: 'DUVAR' },
  KAPI: { icon: '🚪', short: 'KAPI' },
  KAYA: { icon: '🪨', short: 'KAYA' },
  LAV: { icon: '🔥', short: 'LAV' },
  ANAHTAR: { icon: '🔑', short: 'ANAHT.' },
};

export const RuleBenderGame: React.FC<{
  profile: PlayerProfile;
  onUpdateProfile: (updater: (p: PlayerProfile) => PlayerProfile) => void;
  onBack: () => void;
}> = ({ profile, onUpdateProfile, onBack }) => {
  const starsMap = profile.gameStars.rules || {};
  const clearedCount = Object.keys(starsMap).length;
  const [levelFilter, setLevelFilter] = useState<'all' | SkillLevel>('all');

  const [levelIdx, setLevelIdx] = useState<number>(() => {
    const firstUncleared = LEVELS.findIndex((_, i) => !starsMap[i]);
    return firstUncleared === -1 ? 0 : firstUncleared;
  });

  const level = LEVELS[levelIdx];

  const [entities, setEntities] = useState<WorldEntity[]>(() => level.build());
  const [history, setHistory] = useState<WorldEntity[][]>([]);
  const [moves, setMoves] = useState<number>(0);
  const [won, setWon] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [eventLog, setEventLog] = useState<string>('Ok tuşları veya WASD ile hareket et, taş rünleri it!');
  const [rewardInfo, setRewardInfo] = useState<{
    stars: number;
    xp: number;
    badgeUnlocked: boolean;
  } | null>(null);

  // Reset when changing level
  useEffect(() => {
    setEntities(level.build());
    setHistory([]);
    setMoves(0);
    setWon(false);
    setShowHint(false);
    setEventLog('Ok tuşları veya WASD ile hareket et, taş rünleri it!');
    setRewardInfo(null);
  }, [levelIdx, level]);

  const parsed = useMemo(() => parseRules(entities), [entities]);

  const controlledCount = useMemo(
    () =>
      entities.filter(
        (e) => e.kind === 'obj' && e.noun && parsed.propsByNoun[e.noun].has('SEN')
      ).length,
    [entities, parsed]
  );

  const handleReset = useCallback(() => {
    sound.click();
    setEntities(level.build());
    setHistory([]);
    setMoves(0);
    setWon(false);
    setEventLog('Zindan başlangıç durumuna sıfırlandı.');
    setRewardInfo(null);
  }, [level]);

  const handleUndo = useCallback(() => {
    if (history.length === 0) return;
    sound.click();
    const prev = history[history.length - 1];
    setEntities(prev);
    setHistory((h) => h.slice(0, -1));
    setMoves((m) => Math.max(0, m - 1));
    setWon(false);
    setEventLog('Son hamle geri alındı.');
  }, [history]);

  const handleMove = useCallback(
    (dx: number, dy: number) => {
      if (won) return;

      const beforeRules = parseRules(entities);
      const next = cloneEntities(entities);

      // Find all controlled (SEN) object entities
      const actors = next.filter(
        (e) => e.kind === 'obj' && e.noun && beforeRules.propsByNoun[e.noun].has('SEN')
      );

      if (actors.length === 0) {
        sound.wrong();
        setEventLog('⚠️ Şu an "SEN" olan hiçbir nesne yok! Geri Al (Z) veya Sıfırla (R) kullan.');
        return;
      }

      // Sort front-most first along movement direction
      actors.sort((a, b) => {
        if (dx === 1) return b.x - a.x;
        if (dx === -1) return a.x - b.x;
        if (dy === 1) return b.y - a.y;
        return a.y - b.y;
      });

      const isSolidBlocker = (e: WorldEntity) => {
        if (e.kind !== 'obj' || !e.noun) return false;
        const props = beforeRules.propsByNoun[e.noun];
        return props.has('ENGEL') && !props.has('ACIK') && !props.has('IT');
      };

      const isPushable = (e: WorldEntity) => {
        if (e.kind === 'text') return true;
        if (e.kind === 'obj' && e.noun) {
          return beforeRules.propsByNoun[e.noun].has('IT');
        }
        return false;
      };

      let anyMoved = false;

      for (const actor of actors) {
        let cx = actor.x + dx;
        let cy = actor.y + dy;
        const pushChain: WorldEntity[][] = [];
        let blocked = false;

        while (true) {
          if (cx < 0 || cx >= level.cols || cy < 0 || cy >= level.rows) {
            blocked = true;
            break;
          }
          const cellItems = next.filter((e) => e.x === cx && e.y === cy);
          if (cellItems.some(isSolidBlocker)) {
            blocked = true;
            break;
          }
          const pushables = cellItems.filter((e) => e.id !== actor.id && isPushable(e));
          if (pushables.length === 0) {
            break;
          }
          pushChain.push(pushables);
          cx += dx;
          cy += dy;
        }

        if (!blocked) {
          // Push deepest group first
          for (let i = pushChain.length - 1; i >= 0; i--) {
            for (const item of pushChain[i]) {
              item.x += dx;
              item.y += dy;
            }
          }
          actor.x += dx;
          actor.y += dy;
          anyMoved = true;
        }
      }

      if (!anyMoved) {
        sound.click();
        return;
      }

      // Save undo snapshot
      setHistory((prev) => [...prev.slice(-40), entities]);
      const nextMoves = moves + 1;
      setMoves(nextMoves);

      // Re-parse rules dynamically after pushing!
      const afterRules = parseRules(next);
      const beforeKeys = new Set(beforeRules.rules.map((r) => r.key));
      const afterKeys = new Set(afterRules.rules.map((r) => r.key));
      const newlyForged = afterRules.rules.filter((r) => !beforeKeys.has(r.key));
      const newlyBroken = beforeRules.rules.filter((r) => !afterKeys.has(r.key));

      // Check TEHLIKE (danger destroys SEN objects on the same tile)
      let burned = false;
      const survivors = next.filter((e) => {
        if (e.kind !== 'obj' || !e.noun) return true;
        if (!afterRules.propsByNoun[e.noun].has('SEN')) return true;
        const dangerHere = next.some(
          (other) =>
            other.kind === 'obj' &&
            other.noun &&
            other.x === e.x &&
            other.y === e.y &&
            afterRules.propsByNoun[other.noun].has('TEHLIKE') &&
            !afterRules.propsByNoun[other.noun].has('ACIK')
        );
        if (dangerHere) {
          burned = true;
          return false;
        }
        return true;
      });

      setEntities(survivors);

      if (burned) {
        sound.explode();
        setEventLog('🔥 Eyvah! Tehlikeli bir kareye bastın! Z ile geri alabilirsin.');
        return;
      }

      // Check KAZAN (win!)
      const hasWon = survivors.some((e) => {
        if (e.kind !== 'obj' || !e.noun) return false;
        if (!afterRules.propsByNoun[e.noun].has('SEN')) return false;
        return survivors.some(
          (target) =>
            target.kind === 'obj' &&
            target.noun &&
            target.x === e.x &&
            target.y === e.y &&
            afterRules.propsByNoun[target.noun].has('KAZAN')
        );
      });

      if (hasWon) {
        sound.levelUp();
        setWon(true);
        setEventLog('✨ Harika! Kuralları bükerek zindanı fethettin!');

        let earnedStars = 3;
        if (showHint || nextMoves > level.par * 1.5) earnedStars = 2;
        if (showHint && nextMoves > level.par * 1.8) earnedStars = 1;

        const prevStars = starsMap[levelIdx] || 0;
        const bestStars = Math.max(prevStars, earnedStars);
        const isFirstClear = prevStars === 0;
        const xpGain = isFirstClear ? 50 + levelIdx * 8 : bestStars > prevStars ? 15 : 5;
        const nextMap = { ...starsMap, [levelIdx]: bestStars };
        const willUnlockBadge =
          Object.keys(nextMap).length >= 4 && !profile.badges.includes('rule_bender');

        onUpdateProfile((prev) => {
          const prevRules = prev.gameStars.rules || {};
          const updatedRules = {
            ...prevRules,
            [levelIdx]: Math.max(prevRules[levelIdx] || 0, earnedStars),
          };
          const badgeToAward = Object.keys(updatedRules).length >= 4 ? 'rule_bender' : undefined;
          const withXp = awardXp(prev, xpGain, badgeToAward);
          return {
            ...withXp,
            gameStars: {
              ...withXp.gameStars,
              rules: updatedRules,
            },
          };
        });

        setRewardInfo({ stars: earnedStars, xp: xpGain, badgeUnlocked: willUnlockBadge });
        return;
      }

      if (newlyForged.length > 0) {
        sound.powerup();
        const r = newlyForged[0];
        setEventLog(`✨ Yeni kural aktifleşti: ${r.noun} = ${PROP_LABEL[r.prop]}!`);
      } else if (newlyBroken.length > 0) {
        sound.powerup();
        const r = newlyBroken[0];
        setEventLog(`⚡ Kural bozuldu: ${r.noun} artık ${PROP_LABEL[r.prop]} değil!`);
      } else {
        sound.step();
      }
    },
    [entities, level, levelIdx, moves, onUpdateProfile, profile.badges, showHint, starsMap, won]
  );

  // Keyboard listener (Arrows, WASD, Z=Undo, R=Reset)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      const key = e.key.toLowerCase();
      if (key === 'arrowup' || key === 'w') {
        e.preventDefault();
        handleMove(0, -1);
      } else if (key === 'arrowdown' || key === 's') {
        e.preventDefault();
        handleMove(0, 1);
      } else if (key === 'arrowleft' || key === 'a') {
        e.preventDefault();
        handleMove(-1, 0);
      } else if (key === 'arrowright' || key === 'd') {
        e.preventDefault();
        handleMove(1, 0);
      } else if (key === 'z') {
        e.preventDefault();
        handleUndo();
      } else if (key === 'r') {
        e.preventDefault();
        handleReset();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleMove, handleReset, handleUndo]);

  const isLevelUnlocked = (idx: number) => {
    if (profile.unlockAllMode || idx === 0) return true;
    return Boolean(starsMap[idx]) || Boolean(starsMap[idx - 1]);
  };

  // Render a single dungeon cell
  const renderCell = (x: number, y: number) => {
    const cellItems = entities.filter((e) => e.x === x && e.y === y);
    const objs = cellItems.filter((e) => e.kind === 'obj');
    const texts = cellItems.filter((e) => e.kind === 'text');

    // Prioritize rendering order: floor/lava/wall -> door/key/rock -> SEN hero -> text rune tablet on top
    const topText = texts[texts.length - 1];
    const sortedObjs = [...objs].sort((a, b) => {
      const score = (e: WorldEntity) => {
        if (!e.noun) return 0;
        if (parsed.propsByNoun[e.noun].has('SEN')) return 10;
        if (e.noun === 'KAHRAMAN') return 8;
        if (e.noun === 'KAPI' || e.noun === 'ANAHTAR') return 6;
        if (e.noun === 'KAYA') return 5;
        return 2;
      };
      return score(a) - score(b);
    });
    const topObj = sortedObjs[sortedObjs.length - 1];

    return (
      <div
        key={`${x}-${y}`}
        className="relative aspect-square rounded-lg border border-violet-500/15 bg-[#120826]/80 flex items-center justify-center overflow-hidden select-none"
      >
        {/* Subtle stone floor diamond */}
        <div className="pointer-events-none absolute inset-1 rounded border border-violet-400/5" />

        {/* Object Layer */}
        {topObj && topObj.noun && (() => {
          const n = topObj.noun;
          const props = parsed.propsByNoun[n];
          const isSen = props.has('SEN');
          const isWin = props.has('KAZAN');
          const isDanger = props.has('TEHLIKE') && !props.has('ACIK');
          const isEngel = props.has('ENGEL') && !props.has('ACIK');
          const isPush = props.has('IT');

          if (n === 'DUVAR') {
            return (
              <div
                className={`w-[86%] h-[86%] rounded-md flex items-center justify-center border-2 transition-all duration-300 ${
                  isWin
                    ? 'bg-gradient-to-br from-amber-400/45 to-yellow-600/40 border-amber-300 shadow-[0_0_16px_rgba(251,191,36,0.65)] animate-pulse'
                    : isEngel
                    ? 'bg-gradient-to-br from-slate-600 to-slate-800 border-slate-400/60 shadow-inner'
                    : 'bg-violet-950/40 border-dashed border-violet-400/40 opacity-55'
                }`}
                title={isEngel ? 'Duvar (Engel)' : 'Duvar (Geçilebilir!)'}
              >
                <span className="text-base sm:text-xl leading-none">
                  {isWin ? '✨' : '🧱'}
                </span>
              </div>
            );
          }

          if (n === 'LAV') {
            return (
              <div
                className={`w-[88%] h-[88%] rounded-md flex items-center justify-center border-2 transition-all duration-300 ${
                  isWin
                    ? 'bg-amber-400/40 border-amber-300 shadow-[0_0_16px_rgba(251,191,36,0.7)]'
                    : isDanger
                    ? 'bg-gradient-to-br from-rose-600/80 via-orange-600/80 to-amber-500/70 border-orange-300/80 shadow-[0_0_14px_rgba(249,115,22,0.55)]'
                    : 'bg-slate-800/70 border-violet-400/35 opacity-70'
                }`}
                title={isDanger ? 'Tehlikeli Lav!' : 'Sönmüş Güvenli Lav'}
              >
                <span className={`text-base sm:text-xl leading-none ${isDanger ? 'animate-pulse' : 'grayscale opacity-70'}`}>
                  🔥
                </span>
              </div>
            );
          }

          return (
            <div
              className={`w-[84%] h-[84%] rounded-xl flex flex-col items-center justify-center border-2 transition-all duration-200 ${
                isSen
                  ? 'bg-gradient-to-br from-sky-500/45 to-indigo-600/55 border-sky-300 shadow-[0_0_16px_rgba(56,189,248,0.65)] scale-105'
                  : isWin
                  ? 'bg-gradient-to-br from-amber-400/35 to-yellow-600/35 border-amber-300 shadow-[0_0_18px_rgba(251,191,36,0.6)] animate-float'
                  : isPush
                  ? 'bg-orange-500/25 border-orange-400/75 shadow-[0_0_12px_rgba(251,146,60,0.35)]'
                  : 'bg-violet-900/45 border-violet-500/40'
              }`}
            >
              <span className="text-lg sm:text-2xl leading-none">{NOUN_META[n].icon}</span>
              {isSen && (
                <span className="text-[8px] font-mono font-black text-sky-200 leading-none mt-0.5">
                  SEN
                </span>
              )}
              {!isSen && isWin && (
                <span className="text-[8px] font-mono font-black text-amber-200 leading-none mt-0.5">
                  KAZAN
                </span>
              )}
            </div>
          );
        })()}

        {/* Text Rune Tablet Layer (always pushable!) */}
        {topText && topText.textVal && (() => {
          const isLit = parsed.activeTileIds.has(topText.id);
          const tk = topText.textKind;
          const val = topText.textVal;

          let tabletStyle = '';
          let displayLabel = '';

          if (tk === 'verb') {
            tabletStyle = isLit
              ? 'bg-gradient-to-br from-amber-400 to-yellow-500 border-amber-100 text-slate-950 shadow-[0_0_18px_rgba(251,191,36,0.75)]'
              : 'bg-amber-950/90 border-amber-500/50 text-amber-300';
            displayLabel = '=';
          } else if (tk === 'noun') {
            tabletStyle = isLit
              ? 'bg-gradient-to-br from-indigo-500 to-violet-600 border-indigo-200 text-white shadow-[0_0_16px_rgba(129,140,248,0.65)]'
              : 'bg-indigo-950/95 border-indigo-500/45 text-indigo-300';
            displayLabel = NOUN_META[val as NounType].short;
          } else {
            const prop = val as PropType;
            displayLabel = PROP_LABEL[prop];
            if (isLit) {
              tabletStyle =
                prop === 'KAZAN'
                  ? 'bg-gradient-to-br from-amber-400 to-orange-500 border-yellow-100 text-slate-950 shadow-[0_0_18px_rgba(251,191,36,0.8)]'
                  : prop === 'SEN'
                  ? 'bg-gradient-to-br from-sky-400 to-cyan-500 border-sky-100 text-slate-950 shadow-[0_0_16px_rgba(56,189,248,0.75)]'
                  : prop === 'TEHLIKE'
                  ? 'bg-gradient-to-br from-rose-500 to-red-600 border-rose-200 text-white shadow-[0_0_16px_rgba(244,63,94,0.75)]'
                  : prop === 'IT'
                  ? 'bg-gradient-to-br from-orange-400 to-amber-600 border-orange-100 text-slate-950 shadow-[0_0_16px_rgba(251,146,60,0.7)]'
                  : 'bg-gradient-to-br from-slate-500 to-slate-700 border-slate-200 text-white shadow-[0_0_12px_rgba(148,163,184,0.5)]';
            } else {
              tabletStyle = 'bg-slate-900/95 border-violet-500/40 text-violet-300';
            }
          }

          return (
            <div
              className={`absolute inset-[4px] rounded-lg border-2 flex flex-col items-center justify-center font-mono font-black transition-all duration-200 ${tabletStyle}`}
              title={`Rün Bloğu: ${val} (İtilebilir)`}
            >
              <span className={tk === 'verb' ? 'text-base sm:text-xl leading-none' : 'text-[9px] sm:text-[11px] leading-tight tracking-tight px-0.5 text-center'}>
                {displayLabel}
              </span>
              {tk === 'verb' && (
                <span className="text-[7px] sm:text-[8px] leading-none opacity-80 font-bold">
                  IS
                </span>
              )}
            </div>
          );
        })()}
      </div>
    );
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] arcane-bg text-violet-50 relative overflow-hidden pb-12">
      {/* Arcane ambient floating glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 18% 15%, rgba(168, 85, 247, 0.2), transparent 45%), radial-gradient(circle at 82% 80%, rgba(251, 191, 36, 0.12), transparent 45%)',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 pt-5 space-y-5">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#15082e]/90 backdrop-blur-md border border-violet-500/35 rounded-2xl px-4 py-3 shadow-2xl">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                sound.click();
                onBack();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-violet-950 hover:bg-violet-900 border border-violet-500/40 text-violet-200 text-xs font-bold transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Oyunlar
            </button>
            <div>
              <div className="flex items-center gap-2">
                <Wand2 className="w-5 h-5 text-amber-300" />
                <h1 className="text-lg sm:text-xl font-black tracking-tight text-white">
                  SİHİRLİ KURAL
                </h1>
                <span className="hidden sm:inline-block text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-violet-500/25 text-amber-300 border border-amber-400/35">
                  KURAL BÜKÜCÜ
                </span>
              </div>
              <p className="text-xs text-violet-300/80">
                Rün bloklarını iterek dünyanın fizik kurallarını anında yeniden yaz!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 font-mono text-xs">
            <div className="px-3 py-1.5 rounded-xl bg-violet-950/90 border border-violet-500/35 text-violet-200 font-bold">
              Hamle: <span className="text-amber-300">{moves}</span>
              <span className="text-violet-400/70 ml-1">(Hedef ≤{level.par})</span>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-violet-950/90 border border-amber-400/35 text-amber-200 font-bold">
              🔮 {clearedCount}/8
            </div>
          </div>
        </div>

        {/* 3-Tier Difficulty Filter */}
        <LevelTierFilterBar
          value={levelFilter}
          onChange={setLevelFilter}
          totalCount={LEVELS.length}
          currentIndex={levelIdx}
          accent="violet"
          onJumpToTier={(tier) => {
            const first = LEVELS.findIndex((_, i) => getLevelRangeForIndex(i, LEVELS.length) === tier);
            if (first >= 0) setLevelIdx(first);
          }}
        />

        {/* Level Selector */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {LEVELS.map((lv, idx) => {
            if (levelFilter !== 'all' && getLevelRangeForIndex(idx, LEVELS.length) !== levelFilter) {
              return null;
            }
            const unlocked = isLevelUnlocked(idx);
            const stars = starsMap[idx] || 0;
            const active = idx === levelIdx;
            return (
              <button
                key={lv.id}
                type="button"
                disabled={!unlocked}
                onClick={() => {
                  sound.click();
                  setLevelIdx(idx);
                }}
                className={`shrink-0 min-w-[82px] px-2.5 py-2 rounded-xl border text-center transition ${
                  active
                    ? 'bg-violet-500/30 border-amber-300 text-white shadow-[0_0_18px_rgba(168,85,247,0.45)] cursor-pointer'
                    : unlocked
                    ? 'bg-[#170933]/85 border-violet-700/60 hover:border-violet-400 text-violet-200 cursor-pointer'
                    : 'bg-slate-950/45 border-slate-800/70 text-slate-600 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center justify-center gap-1 font-mono text-[11px] font-black">
                  {!unlocked ? <Lock className="w-3 h-3" /> : '🔮'}
                  <span>Z{lv.id}</span>
                </div>
                <div className="flex items-center justify-center gap-0.5 mt-1">
                  {[1, 2, 3].map((s) => (
                    <Star
                      key={s}
                      className={`w-3 h-3 ${
                        s <= stars ? 'text-amber-400 fill-amber-400' : 'text-slate-700'
                      }`}
                    />
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Arcane Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: Dungeon Grid + Controls */}
          <div className="lg:col-span-8 space-y-4">
            {/* Story Header */}
            <div className="bg-[#170a32]/90 border border-violet-500/35 rounded-2xl p-4 shadow-xl">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2 font-mono">
                    <span className="px-2 py-0.5 rounded bg-amber-400/20 border border-amber-300/40 text-amber-200 text-[11px] font-black">
                      ZİNDAN #{level.id}
                    </span>
                    <span className="text-xs text-violet-300">{level.subtitle}</span>
                  </div>
                  <h2 className="text-lg font-black text-white mt-1">{level.title}</h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      sound.click();
                      setShowHint((h) => !h);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/40 text-amber-200 text-xs font-bold transition cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    İpucu
                  </button>
                  <button
                    type="button"
                    onClick={handleUndo}
                    disabled={history.length === 0}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-violet-950 hover:bg-violet-900 disabled:opacity-40 border border-violet-500/40 text-violet-200 text-xs font-bold transition cursor-pointer"
                    title="Geri Al (Z)"
                  >
                    <Undo2 className="w-3.5 h-3.5" />
                    Geri (Z)
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold transition cursor-pointer"
                    title="Sıfırla (R)"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Sıfırla (R)
                  </button>
                </div>
              </div>
              <p className="text-sm text-violet-100/90 mt-1.5 leading-relaxed">{level.story}</p>
              {showHint && (
                <div className="mt-3 px-3.5 py-2.5 rounded-xl bg-amber-500/10 border border-amber-400/35 text-xs text-amber-200 flex items-start gap-2 animate-pop">
                  <Sparkles className="w-4 h-4 shrink-0 text-amber-300 mt-0.5" />
                  <span>{level.hint}</span>
                </div>
              )}
            </div>

            {/* Dungeon Grid Board */}
            <div className="bg-[#0e0522]/95 border-2 border-violet-500/45 rounded-2xl p-3 sm:p-4 shadow-[0_0_40px_rgba(139,92,246,0.2)]">
              <div
                className="grid gap-1.5 max-w-[580px] mx-auto"
                style={{ gridTemplateColumns: `repeat(${level.cols}, minmax(0, 1fr))` }}
              >
                {Array.from({ length: level.rows }).map((_, y) =>
                  Array.from({ length: level.cols }).map((__, x) => renderCell(x, y))
                )}
              </div>

              {/* Event Log + Mobile/Mouse D-Pad */}
              <div className="mt-4 pt-3.5 border-t border-violet-800/60 flex flex-wrap items-center justify-between gap-4">
                <div className="flex-1 min-w-[200px]">
                  <div
                    className={`px-3.5 py-2.5 rounded-xl border text-xs font-medium ${
                      won
                        ? 'bg-emerald-950/75 border-emerald-400/60 text-emerald-200'
                        : controlledCount === 0
                        ? 'bg-rose-950/75 border-rose-500/60 text-rose-200'
                        : 'bg-violet-950/70 border-violet-700/60 text-violet-200'
                    }`}
                  >
                    {eventLog}
                  </div>
                  <div className="text-[11px] text-violet-400/75 mt-1.5 font-mono">
                    Klavye: Ok Tuşları / WASD • Z: Geri Al • R: Sıfırla
                  </div>
                </div>

                {/* Tactile D-Pad */}
                <div className="grid grid-cols-3 gap-1.5 w-[132px] shrink-0">
                  <div />
                  <button
                    type="button"
                    onClick={() => handleMove(0, -1)}
                    className="h-10 rounded-xl bg-violet-900/80 hover:bg-violet-700 active:scale-95 border border-violet-400/40 flex items-center justify-center text-white transition cursor-pointer"
                    aria-label="Yukarı"
                  >
                    <ArrowUp className="w-5 h-5" />
                  </button>
                  <div />
                  <button
                    type="button"
                    onClick={() => handleMove(-1, 0)}
                    className="h-10 rounded-xl bg-violet-900/80 hover:bg-violet-700 active:scale-95 border border-violet-400/40 flex items-center justify-center text-white transition cursor-pointer"
                    aria-label="Sola"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMove(0, 1)}
                    className="h-10 rounded-xl bg-violet-900/80 hover:bg-violet-700 active:scale-95 border border-violet-400/40 flex items-center justify-center text-white transition cursor-pointer"
                    aria-label="Aşağı"
                  >
                    <ArrowDown className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMove(1, 0)}
                    className="h-10 rounded-xl bg-violet-900/80 hover:bg-violet-700 active:scale-95 border border-violet-400/40 flex items-center justify-center text-white transition cursor-pointer"
                    aria-label="Sağa"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Victory Banner */}
            {won && rewardInfo && (
              <div className="animate-pop rounded-2xl bg-gradient-to-r from-violet-950/95 via-indigo-950/95 to-amber-950/80 border-2 border-amber-300/70 p-4 flex flex-wrap items-center justify-between gap-3 shadow-[0_0_32px_rgba(251,191,36,0.25)]">
                <div className="space-y-1">
                  <div className="text-base font-black text-amber-200 flex items-center gap-2">
                    🔮 ZİNDAN FETHEDİLDİ!
                  </div>
                  <div className="flex items-center gap-2 text-xs text-violet-200">
                    <span>{moves} hamlede tamamlandı</span>
                    <span>•</span>
                    <span className="font-mono font-black text-emerald-300">+{rewardInfo.xp} XP</span>
                  </div>
                  {rewardInfo.badgeUnlocked && (
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-300/60 text-amber-200 text-xs font-bold">
                      🔮 Yeni Rozet Açıldı: Kural Bükücü!
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3].map((s) => (
                      <Star
                        key={s}
                        className={`w-5 h-5 ${
                          s <= rewardInfo.stars ? 'text-amber-400 fill-amber-400' : 'text-slate-700'
                        }`}
                      />
                    ))}
                  </div>
                  {levelIdx < LEVELS.length - 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        sound.click();
                        setLevelIdx((i) => Math.min(LEVELS.length - 1, i + 1));
                      }}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl font-black text-sm text-slate-950 bg-gradient-to-r from-amber-300 to-yellow-400 hover:brightness-110 transition shadow-lg cursor-pointer"
                    >
                      Sonraki Zindan
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right: Live Arcane Grimoire ("Aktif Dünya Kuralları") */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-[#15082e]/95 border border-violet-500/40 rounded-2xl p-4 shadow-2xl sticky top-20 space-y-4">
              <div className="flex items-center justify-between pb-2.5 border-b border-violet-800/70">
                <h3 className="text-sm font-black text-amber-300 flex items-center gap-2 font-mono">
                  <BookOpen className="w-4 h-4" />
                  AKTİF DÜNYA KURALLARI
                </h3>
                <span className="text-[11px] font-mono text-violet-300/80">
                  {parsed.rules.length} Yasa
                </span>
              </div>

              {parsed.rules.length === 0 ? (
                <div className="rounded-xl bg-slate-950/60 border border-rose-500/40 p-3 text-xs text-rose-200 text-center">
                  Hiçbir aktif kural yok! Rünleri yatay veya dikey dizerek kural oluştur.
                </div>
              ) : (
                <div className="space-y-2">
                  {parsed.rules.map((r) => (
                    <div
                      key={r.key}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-violet-950/80 border border-violet-600/50 font-mono text-xs animate-pop"
                    >
                      <span className="inline-flex items-center gap-1.5 font-black text-indigo-200">
                        <span>{NOUN_META[r.noun].icon}</span>
                        <span>{r.noun}</span>
                      </span>
                      <span className="text-amber-300 font-black">=</span>
                      <span
                        className={`px-2 py-0.5 rounded-md border text-[11px] font-black ${
                          PROP_BADGE_STYLE[r.prop]
                        }`}
                      >
                        {PROP_LABEL[r.prop]}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Quick Rune Glossary */}
              <div className="pt-3 border-t border-violet-800/70 space-y-2">
                <div className="text-[11px] font-mono font-bold text-violet-300 uppercase tracking-wider">
                  Özellik Sözlüğü
                </div>
                <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                  <div className="px-2 py-1.5 rounded-lg bg-sky-500/10 border border-sky-400/30 text-sky-200">
                    <strong>SEN:</strong> Kontrol ettiğin nesne
                  </div>
                  <div className="px-2 py-1.5 rounded-lg bg-amber-400/10 border border-amber-300/30 text-amber-200">
                    <strong>KAZAN:</strong> Dokununca kazan!
                  </div>
                  <div className="px-2 py-1.5 rounded-lg bg-slate-700/30 border border-slate-500/40 text-slate-200">
                    <strong>ENGEL:</strong> Geçişi kapatır
                  </div>
                  <div className="px-2 py-1.5 rounded-lg bg-orange-500/10 border border-orange-400/30 text-orange-200">
                    <strong>İT:</strong> İtilebilir nesne
                  </div>
                  <div className="px-2 py-1.5 rounded-lg bg-rose-500/10 border border-rose-400/30 text-rose-200 col-span-2">
                    <strong>TEHLİKE:</strong> Üzerine basan SEN yok olur!
                  </div>
                </div>
              </div>

              {/* Active Noun Status Summary */}
              <div className="pt-2 border-t border-violet-800/70">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-violet-300/80">🔮 Kural Bükücü Rozeti</span>
                  <span className="text-amber-300 font-bold">{Math.min(clearedCount, 4)} / 4</span>
                </div>
                <div className="mt-1.5 h-2 rounded-full bg-slate-950 overflow-hidden border border-violet-800">
                  <div
                    className="h-full bg-gradient-to-r from-violet-500 to-amber-400 transition-all duration-500"
                    style={{ width: `${Math.min(100, (clearedCount / 4) * 100)}%` }}
                  />
                </div>
                {/* Keep ALL_NOUNS referenced cleanly for completeness */}
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {ALL_NOUNS.map((n) => {
                    const count = entities.filter((e) => e.kind === 'obj' && e.noun === n).length;
                    if (count === 0) return null;
                    return (
                      <span
                        key={n}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-violet-950/90 border border-violet-800 text-[10px] font-mono text-violet-300"
                      >
                        {NOUN_META[n].icon} {n}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
