import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Dices,
  KeyRound,
  Lightbulb,
  Maximize2,
  MessageCircleQuestion,
  Minimize2,
  PlaySquare,
  Send,
  Shirt,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { AppRoute, CodeLanguage, LANGUAGES, MascotMood, MascotOutfit, PlayerProfile } from '../types';
import { awardXp, BADGE_CATALOG } from '../utils/storage';
import { sound } from '../utils/sound';
import { AnimatedMascot } from './AnimatedMascot';
import { MascotAnimState, MascotAnimator } from './MascotAnimator';
import { hasUserApiKey } from '../utils/aiSettings';
import {
  AiAssistMode,
  AiChatTurn,
  askKodHocaAI,
  fetchAiStatus,
  parseAiCodeBlock,
} from '../utils/aiClient';
import {
  askKodHoca,
  ConcreteMascotOutfit,
  detectEasterEggOrCompliment,
  getMascotSpriteForRoute,
  getRandomDuolingoNudge,
  getRandomQuip,
  getResolvedOutfitId,
  MASCOT_OUTFITS,
  MascotEventDetail,
  MentorReply,
  OUTFIT_REACTIONS,
  POPULAR_WHY_QUESTIONS,
  subscribeMascotEvents,
} from '../engine/mentorBrain';

export interface MascotCompanionProps {
  route: AppRoute;
  profile: PlayerProfile;
  onUpdateProfile: (updater: (p: PlayerProfile) => PlayerProfile) => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'mentor';
  text?: string;
  reply?: MentorReply;
  unlockedBadge?: boolean;
  requiresPersonalKey?: boolean;
  aiFallbackNote?: string;
  aiModelUsed?: string;
  timestamp: number;
}

const MASCOT_MINIMIZED_KEY = 'kodarena_mascot_minimized_v1';

function loadInitialMinimized(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const saved = window.localStorage.getItem(MASCOT_MINIMIZED_KEY);
    if (saved === 'true') return true;
    if (saved === 'false') return false;
  } catch {
    // ignore storage errors
  }
  return window.innerWidth < 768;
}

const LANG_ORDER: CodeLanguage[] = ['python', 'csharp', 'javascript', 'cpp', 'java', 'typescript'];

const HIGH_FOCUS_ROUTES: Set<AppRoute> = new Set([
  'game-bomb',
  'game-tower',
  'multiplayer',
]);

function renderInlineFormatting(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 mx-0.5 rounded-md bg-slate-950/90 border border-indigo-400/25 text-cyan-300 font-mono text-[0.82em]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function renderFormattedParagraphs(text: string): React.ReactNode {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5 text-[13px] leading-relaxed text-slate-200">
      {lines.map((line, i) => {
        if (!line.trim()) return <div key={i} className="h-1" />;
        const isBullet = line.trim().startsWith('•') || /^\d+\./.test(line.trim());
        return (
          <p key={i} className={isBullet ? 'pl-1.5' : ''}>
            {renderInlineFormatting(line)}
          </p>
        );
      })}
    </div>
  );
}

const SyntaxCodeBlock: React.FC<{ code: string; lang: CodeLanguage }> = ({ code, lang }) => {
  const [copied, setCopied] = useState(false);
  const meta = LANGUAGES[lang];

  const handleCopy = () => {
    navigator.clipboard?.writeText(code).catch(() => {});
    sound.click();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const renderCodeLine = (line: string, lineIdx: number) => {
    const trimmed = line.trim();
    const isCommentOnly = trimmed.startsWith('#') || trimmed.startsWith('//');
    if (isCommentOnly) {
      return (
        <div key={lineIdx} className="text-emerald-400/80 italic">
          {line || ' '}
        </div>
      );
    }

    // Split inline comment cleanly (simple heuristic outside quotes)
    const commentMarker = lang === 'python' ? '  #' : ' //';
    const markerPos = line.indexOf(commentMarker);
    const codePart = markerPos >= 0 ? line.slice(0, markerPos) : line;
    const commentPart = markerPos >= 0 ? line.slice(markerPos) : '';

    return (
      <div key={lineIdx}>
        <span className="text-sky-200">{codePart}</span>
        {commentPart && <span className="text-emerald-400/75 italic">{commentPart}</span>}
      </div>
    );
  };

  return (
    <div className="rounded-xl bg-slate-950/95 border border-slate-700/80 overflow-hidden shadow-inner">
      <div className="flex items-center justify-between px-3 py-1.5 bg-slate-900/90 border-b border-slate-800/90">
        <span className="text-[11px] font-medium text-slate-300 flex items-center gap-1.5">
          <span>{meta.icon}</span>
          <span>{meta.name} Örneği</span>
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
          title="Kodu kopyala"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Kopyalandı' : 'Kopyala'}</span>
        </button>
      </div>
      <pre className="p-3 overflow-x-auto font-mono text-[11.5px] leading-relaxed">
        <code>{code.split('\n').map(renderCodeLine)}</code>
      </pre>
    </div>
  );
};

function getAuraClass(mood: MascotMood): string {
  switch (mood) {
    case 'celebrate':
    case 'happy':
      return 'from-emerald-400/60 via-amber-400/45 to-transparent';
    case 'oops':
      return 'from-rose-500/60 via-orange-400/40 to-transparent';
    case 'cool':
      return 'from-indigo-400/40 via-slate-400/20 to-transparent';
    default:
      return 'from-indigo-500/35 via-slate-500/20 to-transparent';
  }
}

export const MascotCompanion: React.FC<MascotCompanionProps> = ({
  route,
  profile,
  onUpdateProfile,
}) => {
  const [mood, setMood] = useState<MascotMood>('wave');
  const [animNonce, setAnimNonce] = useState(0);
  const [tempOutfit, setTempOutfit] = useState<ConcreteMascotOutfit | null>(null);
  const [bubbleText, setBubbleText] = useState<string>(() =>
    getRandomQuip(route, profile.preferredLanguage, 'wave')
  );
  const [showBubble, setShowBubble] = useState<boolean>(true);
  const [bubbleHovered, setBubbleHovered] = useState<boolean>(false);
  const [minimized, setMinimized] = useState<boolean>(() => loadInitialMinimized());
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [drawerTab, setDrawerTab] = useState<'chat' | 'wardrobe' | 'studio'>('chat');
  const [studioState, setStudioState] = useState<MascotAnimState>('idle');
  const [studioSrc, setStudioSrc] = useState<string>('/mascot/casual.png');
  const [studioMsg, setStudioMsg] = useState<string>(
    'Aferimm aslanıımm! Cips kola getirdim, hadi biraz daha kodlayalım!'
  );
  const [hasByok, setHasByok] = useState<boolean>(() => hasUserApiKey());
  const [wardrobeReaction, setWardrobeReaction] = useState<string>(
    OUTFIT_REACTIONS[profile.mascotOutfit] ?? OUTFIT_REACTIONS.auto
  );
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputVal, setInputVal] = useState<string>('');
  const [unreadPulse, setUnreadPulse] = useState<boolean>(false);
  const [aiConfigured, setAiConfigured] = useState<boolean>(false);
  const [isThinking, setIsThinking] = useState<boolean>(false);

  const messagesRef = useRef<ChatMessage[]>([]);
  messagesRef.current = messages;

  const moodTimerRef = useRef<number | null>(null);
  const bubbleTimerRef = useRef<number | null>(null);
  const tempOutfitTimerRef = useRef<number | null>(null);
  const tapStreakRef = useRef<{ count: number; lastTs: number }>({ count: 0, lastTs: 0 });
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Refs to prevent stale closures in event listeners
  const profileRef = useRef(profile);
  profileRef.current = profile;
  const onUpdateProfileRef = useRef(onUpdateProfile);
  onUpdateProfileRef.current = onUpdateProfile;
  const routeRef = useRef(route);
  routeRef.current = route;
  const drawerOpenRef = useRef(drawerOpen);
  drawerOpenRef.current = drawerOpen;
  const minimizedRef = useRef(minimized);
  minimizedRef.current = minimized;

  const triggerMood = useCallback((nextMood: MascotMood, durationMs = 2200) => {
    if (moodTimerRef.current) window.clearTimeout(moodTimerRef.current);
    setMood(nextMood);
    setAnimNonce((n) => n + 1);
    if (nextMood !== 'idle') {
      moodTimerRef.current = window.setTimeout(() => {
        setMood('idle');
      }, durationMs);
    }
  }, []);

  const showSpeechBubble = useCallback((text: string, durationMs = 6800) => {
    if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
    setBubbleText(text);
    setShowBubble(true);
    bubbleTimerRef.current = window.setTimeout(() => {
      setShowBubble(false);
    }, durationMs);
  }, []);

  // Pause bubble auto-dismiss while hovering it
  useEffect(() => {
    if (!showBubble) return;
    if (bubbleHovered) {
      if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
      return;
    }
    if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
    bubbleTimerRef.current = window.setTimeout(() => {
      setShowBubble(false);
    }, 5500);
    return () => {
      if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
    };
  }, [bubbleHovered, showBubble]);

  // Cleanup all timers on unmount + probe OpenRouter AI availability & BYOK settings
  useEffect(() => {
    let active = true;
    fetchAiStatus().then((st) => {
      if (active) setAiConfigured(st.configured);
    });
    const onSettingsChanged = () => {
      setHasByok(hasUserApiKey());
    };
    window.addEventListener('kodarena:ai-settings-changed', onSettingsChanged);
    return () => {
      active = false;
      window.removeEventListener('kodarena:ai-settings-changed', onSettingsChanged);
      if (moodTimerRef.current) window.clearTimeout(moodTimerRef.current);
      if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
      if (tempOutfitTimerRef.current) window.clearTimeout(tempOutfitTimerRef.current);
    };
  }, []);

  // Persist minimized preference in localStorage
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(MASCOT_MINIMIZED_KEY, minimized ? 'true' : 'false');
    } catch {
      // ignore storage errors
    }
  }, [minimized]);

  // Duolingo tarzi aralıklı komik maskot belirmesi (odak oyunlari haric, kucultulmusken acilmaz)
  useEffect(() => {
    const nudgeTimer = window.setInterval(() => {
      if (drawerOpenRef.current || minimizedRef.current || HIGH_FOCUS_ROUTES.has(routeRef.current)) {
        return;
      }
      const moods: MascotMood[] = ['wave', 'happy', 'cool', 'celebrate'];
      const pickedMood = moods[Math.floor(Math.random() * moods.length)];
      if (profileRef.current.mascotOutfit === 'auto') {
        const surpriseOutfits: ConcreteMascotOutfit[] = ['yaz', 'cool', 'teacher', 'artist', 'ilkbahar'];
        const surprise = surpriseOutfits[Math.floor(Math.random() * surpriseOutfits.length)];
        if (tempOutfitTimerRef.current) window.clearTimeout(tempOutfitTimerRef.current);
        setTempOutfit(surprise);
        tempOutfitTimerRef.current = window.setTimeout(() => setTempOutfit(null), 6500);
      }
      const msg = getRandomDuolingoNudge(profileRef.current.preferredLanguage);
      triggerMood(pickedMood, 2600);
      showSpeechBubble(msg, 6500);
    }, 45000);

    return () => window.clearInterval(nudgeTimer);
  }, [showSpeechBubble, triggerMood]);

  // React to route changes with contextual outfit + brief quip
  const isFirstMount = useRef(true);
  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      const initialQuip = getRandomQuip(route, profileRef.current.preferredLanguage);
      if (!minimizedRef.current) {
        triggerMood('wave', 2800);
        showSpeechBubble(initialQuip, 6500);
      } else {
        setBubbleText(initialQuip);
      }
      return;
    }

    setTempOutfit(null);
    const quip = getRandomQuip(route, profileRef.current.preferredLanguage);
    const quickDuration = HIGH_FOCUS_ROUTES.has(route) ? 4200 : 6200;

    if (!drawerOpenRef.current && !minimizedRef.current) {
      triggerMood(HIGH_FOCUS_ROUTES.has(route) ? 'cool' : 'wave', 1800);
      showSpeechBubble(quip, quickDuration);
    } else {
      setBubbleText(quip);
    }
  }, [route, triggerMood, showSpeechBubble]);

  // Auto-scroll chat when new messages arrive, thinking state changes, or drawer opens
  useEffect(() => {
    if (drawerOpen && drawerTab === 'chat') {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [messages.length, isThinking, drawerOpen, drawerTab]);

  const handleAskQuestion = useCallback(
    async (
      rawQuestion: string,
      context?: { topic?: string; code?: string; lastError?: string; aiMode?: AiAssistMode }
    ) => {
      const q = rawQuestion.trim();
      if (!q || isThinking) return;

      const currentProfile = profileRef.current;
      const activeLang = currentProfile.preferredLanguage;
      const isFirstQuestion = !currentProfile.badges.includes('curious_mind');
      const now = Date.now();
      const userMsgId = `u-${now}-${Math.random()}`;

      setMessages((prev) => [
        ...prev,
        { id: userMsgId, role: 'user', text: q, timestamp: now },
      ]);
      setInputVal('');

      if (isFirstQuestion) {
        onUpdateProfileRef.current((p) => awardXp(p, 20, 'curious_mind'));
        sound.levelUp();
      } else {
        sound.click();
      }

      // 0. İltifat & Gizli Easter Egg kontrolü (anında neşeli ödül)
      const easterHit = detectEasterEggOrCompliment(q);
      if (easterHit && (!context?.aiMode || context.aiMode === 'chat')) {
        const alreadyHas = currentProfile.badges.includes(easterHit.badgeId);
        onUpdateProfileRef.current((p) =>
          awardXp(p, easterHit.xp, alreadyHas ? undefined : easterHit.badgeId)
        );
        sound.levelUp();
        triggerMood('celebrate', 3000);
        const replyTime = Date.now();
        setMessages((prev) => [
          ...prev,
          {
            id: `m-${replyTime}-${Math.random()}`,
            role: 'mentor',
            reply: {
              answer: easterHit.answer,
              analogy: easterHit.analogy,
              followUps: easterHit.followUps,
            },
            unlockedBadge: !alreadyHas,
            timestamp: replyTime,
          },
        ]);
        return;
      }

      // 1. Önce kullanıcının kişisel AI anahtarını / sunucuyu dene
      let finalReply: MentorReply | null = null;
      let usedAi = false;
      let requiresPersonalKey = false;
      let aiModelUsed: string | undefined;
      let aiFallbackNote: string | undefined;

      setIsThinking(true);
      triggerMood('thinking', 5000);

      try {
        const history: AiChatTurn[] = messagesRef.current
          .slice(-6)
          .map((m): AiChatTurn => ({
            role: m.role === 'user' ? 'user' : 'assistant',
            content:
              m.role === 'user'
                ? m.text || ''
                : [m.reply?.answer || '', m.reply?.codeExample ? `\`\`\`\n${m.reply.codeExample}\n\`\`\`` : '']
                    .filter(Boolean)
                    .join('\n'),
          }))
          .filter((t) => Boolean(t.content));

        if (!history.some((h) => h.role === 'user' && h.content === q)) {
          history.push({ role: 'user', content: q });
        }

        const aiRes = await askKodHocaAI({
          messages: history,
          context: {
            route: routeRef.current,
            language: activeLang,
            skillLevel: currentProfile.skillLevel ?? 'baslangic',
            topic: context?.topic,
            code: context?.code,
            error: context?.lastError,
            mode: context?.aiMode ?? 'chat',
          },
        });

        if (aiRes.ok && aiRes.reply) {
          usedAi = true;
          aiModelUsed = aiRes.model;
          setAiConfigured(true);
          const parsed = parseAiCodeBlock(aiRes.reply);
          finalReply = {
            answer: parsed.prose || aiRes.reply,
            codeExample: parsed.codeExample,
            codeLang: activeLang,
            followUps: [
              'Bunu daha basit bir örnekle açıkla',
              'Neden böyle çalışıyor, mantığı nedir?',
            ],
          };
        } else if (aiRes.requiresPersonalKey) {
          requiresPersonalKey = true;
          setAiConfigured(false);
          aiFallbackNote =
            aiRes.error ||
            aiRes.detail ||
            'Kendi kişisel API anahtarını eklediğinde yapay zeka canlı yanıt verir.';
        } else if (aiRes.error && !aiRes.fallback) {
          // Rate limit / kota uyarısı
          finalReply = {
            answer: `⏳ ${aiRes.error}`,
            followUps: ['Değişken nedir?', 'For döngüsü nasıl çalışır?'],
          };
        } else if (aiRes.detail || aiRes.error) {
          aiFallbackNote = aiRes.detail || aiRes.error;
        }
      } catch {
        aiFallbackNote = 'AI sunucusuna ulaşılamadı (yerel mod devrede).';
      } finally {
        setIsThinking(false);
      }

      if (!finalReply) {
        finalReply = askKodHoca(q, activeLang, {
          topic: context?.topic,
          lastError: context?.lastError,
          code: context?.code,
        });
      }

      const replyTime = Date.now();
      setMessages((prev) => [
        ...prev,
        {
          id: `m-${replyTime}-${Math.random()}`,
          role: 'mentor',
          reply: finalReply!,
          unlockedBadge: isFirstQuestion,
          requiresPersonalKey: usedAi ? false : requiresPersonalKey,
          aiFallbackNote: usedAi ? undefined : aiFallbackNote,
          aiModelUsed,
          timestamp: replyTime,
        },
      ]);

      triggerMood(isFirstQuestion || usedAi ? 'wave' : 'idle', 2400);
    },
    [isThinking, triggerMood]
  );

  // Subscribe to global `kodarena:mascot` events from Academy, Practice, Games, Sandbox
  useEffect(() => {
    const unsubscribe = subscribeMascotEvents((detail: MascotEventDetail) => {
      if (detail.outfit && profileRef.current.mascotOutfit === 'auto') {
        if (tempOutfitTimerRef.current) window.clearTimeout(tempOutfitTimerRef.current);
        setTempOutfit(detail.outfit);
        tempOutfitTimerRef.current = window.setTimeout(() => {
          setTempOutfit(null);
        }, 7000);
      }

      if (detail.mood) {
        triggerMood(detail.mood, detail.mood === 'celebrate' ? 2400 : 1800);
      }

      if (detail.message) {
        if (minimizedRef.current && !detail.openChat && !detail.question) {
          setUnreadPulse(true);
          setBubbleText(detail.message);
        } else {
          showSpeechBubble(detail.message, 7500);
        }
      } else if (detail.mood && !detail.openChat && !detail.question && !minimizedRef.current) {
        showSpeechBubble(
          getRandomQuip(routeRef.current, profileRef.current.preferredLanguage, detail.mood),
          5500
        );
      }

      if (detail.openChat || detail.question) {
        setMinimized(false);
        setUnreadPulse(false);
        setDrawerTab('chat');
        setDrawerOpen(true);
        setShowBubble(false);

        if (detail.question) {
          handleAskQuestion(detail.question, {
            topic: detail.contextTopic,
            code: detail.contextCode,
            lastError: detail.lastError,
            aiMode: detail.aiMode,
          });
        } else {
          window.setTimeout(() => inputRef.current?.focus(), 120);
        }
      }
    });

    return unsubscribe;
  }, [handleAskQuestion, showSpeechBubble, triggerMood]);

  // Compute active sprite URL
  const effectiveOutfit: MascotOutfit =
    profile.mascotOutfit === 'auto' && tempOutfit ? tempOutfit : profile.mascotOutfit;
  const spriteUrl = getMascotSpriteForRoute(route, effectiveOutfit);
  const resolvedOutfitId = getResolvedOutfitId(route, effectiveOutfit);
  const resolvedOutfitMeta =
    MASCOT_OUTFITS.find((o) => o.id === resolvedOutfitId) ?? MASCOT_OUTFITS[0];

  const langMeta = LANGUAGES[profile.preferredLanguage];

  const handleOpenDrawer = (tab: 'chat' | 'wardrobe' | 'studio') => {
    sound.click();
    setMinimized(false);
    setUnreadPulse(false);
    setShowBubble(false);
    setDrawerTab(tab);
    setDrawerOpen(true);
    if (tab === 'chat') {
      window.setTimeout(() => inputRef.current?.focus(), 120);
    }
  };

  const handleCloseDrawer = () => {
    sound.click();
    setDrawerOpen(false);
  };

  const handleNewQuip = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    sound.click();
    triggerMood('happy', 1400);
    showSpeechBubble(getRandomQuip(route, profile.preferredLanguage), 7200);
  };

  const handleTapMascot = () => {
    const now = Date.now();
    const prev = tapStreakRef.current;
    const nextCount = now - prev.lastTs < 1800 ? prev.count + 1 : 1;
    tapStreakRef.current = { count: nextCount, lastTs: now };

    if (nextCount >= 7) {
      tapStreakRef.current = { count: 0, lastTs: now };
      const cur = profileRef.current;
      const newBadge = !cur.badges.includes('secret_finder');
      if (newBadge) {
        onUpdateProfileRef.current((p) =>
          p.badges.includes('secret_finder') ? p : awardXp(p, 20, 'secret_finder')
        );
        sound.levelUp();
        triggerMood('celebrate', 3200);
        showSpeechBubble(
          '🥚 GİZLİ SÜRPRİZ! 7 kere dürttün, lahmacun & cips partisini açtın! +20 XP + Easter Egg Avcısı rozeti! 🫓🥤',
          8500
        );
      } else {
        sound.powerup();
        triggerMood('celebrate', 3200);
        showSpeechBubble(
          '🥚 Yine 7 kere dürttün aslanım! Cips kola partisi devam ediyor ama gizli +20 XP ödülünü zaten kapmıştın! 🫓🥤😄',
          7000
        );
      }
      return;
    }

    sound.click();
    triggerMood(showBubble ? 'happy' : 'wave', 1500);
    showSpeechBubble(getRandomQuip(route, profile.preferredLanguage), 7200);
  };

  const handleSelectOutfit = (nextOutfit: MascotOutfit) => {
    setTempOutfit(null);
    onUpdateProfile((p) => ({ ...p, mascotOutfit: nextOutfit }));
    sound.powerup();
    triggerMood('celebrate', 2000);
    setWardrobeReaction(OUTFIT_REACTIONS[nextOutfit]);
  };

  const handleCycleLanguage = () => {
    sound.click();
    const currentIdx = LANG_ORDER.indexOf(profile.preferredLanguage);
    const nextLang = LANG_ORDER[(currentIdx + 1) % LANG_ORDER.length];
    onUpdateProfile((p) => ({ ...p, preferredLanguage: nextLang }));
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    handleAskQuestion(inputVal);
  };

  // ============================================================================
  // Render: Slide-Up Mentor Chat & Wardrobe Drawer
  // ============================================================================
  if (drawerOpen) {
    const curiousBadge = BADGE_CATALOG.curious_mind;
    const isAiReady = hasByok || aiConfigured;
    return (
      <div className="fixed bottom-4 right-4 z-50 w-[calc(100vw-2rem)] sm:w-[440px] h-[min(84vh,660px)] flex flex-col rounded-2xl bg-[#131C2E] border border-slate-800 shadow-2xl overflow-hidden animate-pop">
        {/* Header */}
        <div className="relative px-4 py-3 bg-[#0B1220] border-b border-slate-800">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative shrink-0 w-12 h-12 rounded-xl bg-[#131C2E] border border-slate-800 flex items-center justify-center overflow-hidden">
                <MascotAnimator
                  characterSrc={spriteUrl}
                  state={
                    isThinking
                      ? 'thinking'
                      : mood === 'celebrate' || mood === 'happy'
                      ? 'success'
                      : mood === 'oops'
                      ? 'error'
                      : 'idle'
                  }
                  size="sm"
                  showBubble={false}
                  className="scale-[0.58]"
                />
                <span
                  className={`absolute bottom-0.5 right-0.5 w-2.5 h-2.5 rounded-full ring-2 ring-[#131C2E] ${
                    isAiReady ? 'bg-emerald-400' : 'bg-amber-400'
                  }`}
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="font-bold text-white text-sm tracking-tight truncate">
                    Kod Hoca
                  </h3>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full border font-medium ${
                      isAiReady
                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
                        : 'bg-slate-800 text-slate-300 border-slate-700'
                    }`}
                  >
                    {hasByok ? 'Kendi AI Anahtarın' : isAiReady ? 'AI Aktif' : 'Yerel Mod'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 truncate">
                  {profile.mascotOutfit === 'auto'
                    ? `Otomatik · ${resolvedOutfitMeta.label}`
                    : resolvedOutfitMeta.label}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  window.dispatchEvent(new CustomEvent('kodarena:open-ai-settings'));
                }}
                title="API Anahtarı & Model Seç"
                className="p-1.5 rounded-lg bg-[#131C2E] hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition cursor-pointer"
                aria-label="AI Ayarları"
              >
                <KeyRound className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handleCycleLanguage}
                title="Örnek kod dilini değiştir"
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-xs font-semibold transition-transform active:scale-95 cursor-pointer ${langMeta.badgeClass}`}
              >
                <span>{langMeta.icon}</span>
                <span>{langMeta.short}</span>
              </button>
              <button
                type="button"
                onClick={handleCloseDrawer}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Mentor penceresini kapat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Drawer Tabs */}
          <div className="mt-3 grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#131C2E] border border-slate-800">
            <button
              type="button"
              onClick={() => {
                sound.click();
                setDrawerTab('chat');
              }}
              className={`flex items-center justify-center gap-1 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                drawerTab === 'chat'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
              }`}
            >
              <MessageCircleQuestion className="w-3.5 h-3.5" />
              <span>Sohbet</span>
            </button>
            <button
              type="button"
              onClick={() => {
                sound.click();
                setDrawerTab('wardrobe');
              }}
              className={`flex items-center justify-center gap-1 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                drawerTab === 'wardrobe'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
              }`}
            >
              <Shirt className="w-3.5 h-3.5" />
              <span>Gardırop</span>
            </button>
            <button
              type="button"
              onClick={() => {
                sound.click();
                setDrawerTab('studio');
              }}
              className={`flex items-center justify-center gap-1 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                drawerTab === 'studio'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
              }`}
            >
              <PlaySquare className="w-3.5 h-3.5" />
              <span>Stüdyo</span>
            </button>
          </div>
        </div>

        {/* TAB 1: Interactive Mentor Q&A Chat */}
        {drawerTab === 'chat' && (
          <>
            <div className="flex-1 overflow-y-auto px-3.5 py-3.5 space-y-3.5">
              {/* Welcome Card */}
              <div className="flex items-start gap-2.5">
                <img
                  src={spriteUrl}
                  alt="Kod Hoca"
                  className="w-8 h-8 object-contain shrink-0 mt-0.5 rounded-lg bg-slate-800/80 p-0.5 border border-slate-700/70"
                />
                <div className="flex-1 rounded-2xl rounded-tl-sm bg-slate-800/75 border border-slate-700/80 p-3 space-y-2">
                  <p className="text-[13px] text-slate-200 leading-relaxed">
                    Selam <strong className="text-white">{profile.name}</strong>! 👋 Aklına takılan
                    herhangi bir <strong className="text-indigo-300">"Bu neden böyle?"</strong>{' '}
                    sorusunu sorabilir ya da aldığın bir <strong className="text-rose-300">hata mesajını</strong>{' '}
                    yapıştırabilirsin. Kod örneklerini şu an{' '}
                    <span className="font-semibold text-cyan-300">
                      {langMeta.icon} {langMeta.name}
                    </span>{' '}
                    olarak hazırlıyorum!
                  </p>
                  {!profile.badges.includes('curious_mind') && (
                    <div className="inline-flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-400/30">
                      <Sparkles className="w-3 h-3" />
                      <span>İlk sorunda "{curiousBadge.title}" rozeti +20 XP kazan!</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Starter Popular Questions Grid (before first message) */}
              {messages.length === 0 && (
                <div className="space-y-2 pt-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-1">
                    🔥 En Çok Sorulan "Bu Neden Böyle?" Soruları
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {POPULAR_WHY_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => handleAskQuestion(q)}
                        className="text-left text-xs px-2.5 py-1.5 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/25 text-indigo-200 hover:text-white border border-indigo-400/25 hover:border-indigo-400/50 transition-all cursor-pointer active:scale-[0.98]"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Chat History */}
              {messages.map((msg) => {
                if (msg.role === 'user') {
                  return (
                    <div key={msg.id} className="flex justify-end animate-pop">
                      <div className="max-w-[85%] rounded-2xl rounded-br-sm px-3.5 py-2.5 bg-gradient-to-br from-indigo-600 to-violet-600 text-white text-[13px] leading-snug shadow-md shadow-indigo-950/50">
                        {msg.text}
                      </div>
                    </div>
                  );
                }

                const reply = msg.reply;
                if (!reply) return null;

                return (
                  <div key={msg.id} className="flex items-start gap-2.5 animate-pop">
                    <img
                      src={spriteUrl}
                      alt="Kod Hoca"
                      className="w-8 h-8 object-contain shrink-0 mt-0.5 rounded-lg bg-slate-800/80 p-0.5 border border-slate-700/70"
                    />
                    <div className="flex-1 min-w-0 space-y-2.5">
                      {msg.unlockedBadge && (
                        <div className="rounded-xl px-3 py-2 bg-amber-500/15 border border-amber-400/40 flex items-center gap-2 text-xs text-amber-200 font-semibold">
                          <span className="text-base">{curiousBadge.icon}</span>
                          <span>
                            Yeni Rozet: <strong className="text-white">{curiousBadge.title}</strong> (+20 XP)
                          </span>
                        </div>
                      )}

                      <div className="rounded-2xl rounded-tl-sm bg-slate-800/80 border border-slate-700/80 p-3.5 space-y-3">
                        {renderFormattedParagraphs(reply.answer)}

                        {reply.analogy && (
                          <div className="rounded-xl bg-amber-500/10 border border-amber-400/25 p-2.5 flex items-start gap-2">
                            <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                            <div className="text-xs leading-relaxed text-amber-100/95">
                              <span className="font-bold text-amber-300 block mb-0.5">
                                Günlük Hayat Benzetmesi
                              </span>
                              {renderInlineFormatting(reply.analogy)}
                            </div>
                          </div>
                        )}

                        {reply.codeExample && (
                          <SyntaxCodeBlock
                            code={reply.codeExample}
                            lang={reply.codeLang ?? profile.preferredLanguage}
                          />
                        )}

                        {msg.aiModelUsed && (
                          <div className="text-[10.5px] text-emerald-300/80 flex items-center gap-1 pt-0.5">
                            <span>✨ Yapay Zeka</span>
                            <span className="text-slate-500">· {msg.aiModelUsed}</span>
                          </div>
                        )}

                        {msg.requiresPersonalKey && (
                          <div className="rounded-xl bg-amber-500/10 border border-amber-400/30 p-2.5 space-y-2">
                            <div className="text-[11px] text-amber-200 leading-relaxed">
                              🔑 {msg.aiFallbackNote || 'Gerçek yapay zeka yanıtları için kendi API anahtarını ekle.'}
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                sound.click();
                                window.dispatchEvent(new CustomEvent('kodarena:open-ai-settings'));
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-[11px] font-bold transition cursor-pointer"
                            >
                              <KeyRound className="w-3.5 h-3.5" />
                              <span>AI Ayarlarını Aç (Anahtar Gir)</span>
                            </button>
                          </div>
                        )}

                        {!msg.requiresPersonalKey && msg.aiFallbackNote && (
                          <div className="rounded-lg bg-slate-900/90 border border-slate-700/80 px-2.5 py-1.5 text-[11px] text-amber-200/90">
                            ℹ️ Yerel Mod: {msg.aiFallbackNote}
                          </div>
                        )}

                        {reply.followUps.length > 0 && (
                          <div className="pt-1 space-y-1.5">
                            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                              Devamını Merak Ediyorsan:
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {reply.followUps.map((fq) => (
                                <button
                                  key={fq}
                                  type="button"
                                  onClick={() => handleAskQuestion(fq)}
                                  className="text-left text-[11.5px] px-2.5 py-1 rounded-lg bg-slate-900/90 hover:bg-indigo-500/25 text-cyan-200 hover:text-white border border-cyan-500/25 hover:border-indigo-400/50 transition-all cursor-pointer"
                                >
                                  ↳ {fq}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {isThinking && (
                <div className="flex items-start gap-2.5 animate-pop">
                  <img
                    src={spriteUrl}
                    alt="Kod Hoca"
                    className="w-8 h-8 object-contain shrink-0 mt-0.5 rounded-lg bg-slate-800 p-0.5 border border-slate-700"
                  />
                  <div className="rounded-2xl rounded-tl-sm bg-slate-800/80 border border-slate-700 px-3.5 py-2.5 text-xs text-slate-300 flex items-center gap-2">
                    <span className="inline-block w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
                    <span>Kod Hoca düşünüyor...</span>
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Quick Chip Strip when conversation has started */}
            {messages.length > 0 && (
              <div className="px-3 py-1.5 border-t border-slate-800/90 bg-slate-950/50 flex items-center gap-1.5 overflow-x-auto">
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    setMessages([]);
                  }}
                  title="Sohbeti temizle"
                  className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] text-slate-400 hover:text-rose-300 hover:bg-slate-800/80 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Temizle</span>
                </button>
                <span className="text-slate-700">|</span>
                {POPULAR_WHY_QUESTIONS.slice(0, 5).map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => handleAskQuestion(q)}
                    className="shrink-0 text-[11px] px-2.5 py-1 rounded-full bg-slate-800/90 hover:bg-indigo-600/35 text-slate-300 hover:text-white border border-slate-700/80 transition-colors cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input Form */}
            <form
              onSubmit={handleSubmitForm}
              className="p-3 bg-slate-950/85 border-t border-slate-800 flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Aklına takılan herhangi bir şeyi sor..."
                className="flex-1 bg-slate-900 border border-slate-700 focus:border-indigo-400 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition-colors"
              />
              <button
                type="submit"
                disabled={!inputVal.trim() || isThinking}
                className="shrink-0 p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white transition-all cursor-pointer active:scale-95"
                aria-label="Soruyu gönder"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </>
        )}

        {/* TAB 2: 9-Outfit Interactive Wardrobe */}
        {drawerTab === 'wardrobe' && (
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3.5">
            {/* Live Preview Stage */}
            <div className="relative rounded-2xl bg-slate-900 border border-slate-700 p-3.5 flex items-center gap-3.5 overflow-hidden">
              <div className="relative shrink-0 w-24 h-24 flex items-center justify-center">
                <div
                  className={`absolute bottom-1 w-16 h-4 rounded-full bg-gradient-to-t ${getAuraClass(
                    mood
                  )} blur-md`}
                />
                <AnimatedMascot
                  key={`preview-${animNonce}-${resolvedOutfitId}`}
                  outfit={resolvedOutfitId}
                  mood={mood}
                  talking
                  size="sm"
                  className="relative"
                />
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-xs font-bold text-white">{resolvedOutfitMeta.label}</span>
                  {profile.mascotOutfit === 'auto' && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
                      Otomatik
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">{wardrobeReaction}</p>
              </div>
            </div>

            {/* Auto Mode Button */}
            <button
              type="button"
              onClick={() => handleSelectOutfit('auto')}
              className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border transition-all cursor-pointer ${
                profile.mascotOutfit === 'auto'
                  ? 'bg-indigo-600/20 border-indigo-400 text-white'
                  : 'bg-slate-800/60 border-slate-700/80 text-slate-300 hover:bg-slate-800 hover:border-slate-600'
              }`}
            >
              <div className="flex items-center gap-2.5 text-left">
                <span className="text-lg">✨</span>
                <div>
                  <div className="text-xs font-bold">Otomatik Kombin (Sayfaya Göre)</div>
                  <div className="text-[11px] text-slate-400">
                    Akademide takım elbise, arenada motorcu ceket, atölyede bere!
                  </div>
                </div>
              </div>
              {profile.mascotOutfit === 'auto' && (
                <span className="shrink-0 w-5 h-5 rounded-full bg-cyan-500 text-slate-950 flex items-center justify-center">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>
              )}
            </button>

            {/* 9 Outfits Visual Grid */}
            <div className="grid grid-cols-3 gap-2.5">
              {MASCOT_OUTFITS.map((outfit) => {
                const isSelected = profile.mascotOutfit === outfit.id;
                return (
                  <button
                    key={outfit.id}
                    type="button"
                    onClick={() => handleSelectOutfit(outfit.id)}
                    title={outfit.vibe}
                    className={`group relative flex flex-col items-center p-2.5 rounded-xl border text-center transition-all cursor-pointer active:scale-95 ${
                      isSelected
                        ? 'bg-indigo-600/20 border-indigo-400 ring-1 ring-indigo-400/60'
                        : 'bg-slate-800/55 border-slate-700/75 hover:bg-slate-800 hover:border-indigo-400/40'
                    }`}
                  >
                    {isSelected && (
                      <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-emerald-400 text-slate-950 flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                    )}
                    <div className="relative w-16 h-16 flex items-center justify-center mb-1.5">
                      <div className="absolute bottom-0.5 w-11 h-2.5 rounded-full bg-indigo-500/25 blur-sm group-hover:bg-indigo-400/40 transition-colors" />
                      <img
                        src={outfit.src}
                        alt={outfit.label}
                        className="relative w-16 h-16 object-contain group-hover:scale-110 transition-transform duration-200"
                      />
                    </div>
                    <span className="text-[11px] font-bold text-slate-100 leading-tight">
                      {outfit.label}
                    </span>
                    <span className="text-[9.5px] text-slate-400 leading-tight mt-0.5 line-clamp-2">
                      {outfit.vibe}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
        {/* TAB 3: MascotAnimator Interactive Test Studio */}
        {drawerTab === 'studio' && (
          <div className="flex-1 overflow-y-auto p-3.5 space-y-4">
            <div className="rounded-2xl border border-slate-800 bg-[#0B1220] p-4 pt-20 flex flex-col items-center justify-end min-h-[250px]">
              <MascotAnimator
                characterSrc={studioSrc}
                state={studioState}
                message={studioState === 'talking' || studioState === 'error' ? studioMsg : undefined}
                size="lg"
                onClick={() => sound.click()}
                title="Zıplama testi için maskota tıkla!"
              />
            </div>

            <div className="space-y-1.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                5 Animasyon Durumu (Tek Tıkla Test Et)
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {(
                  [
                    { id: 'idle', label: 'Idle' },
                    { id: 'thinking', label: 'Think' },
                    { id: 'success', label: 'Success' },
                    { id: 'error', label: 'Error' },
                    { id: 'talking', label: 'Talk' },
                  ] as { id: MascotAnimState; label: string }[]
                ).map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => {
                      sound.click();
                      setStudioState(st.id);
                      if (st.id === 'success') sound.correct();
                      if (st.id === 'error') sound.wrong();
                    }}
                    className={`py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                      studioState === st.id
                        ? 'bg-emerald-500 text-slate-950 border-emerald-500'
                        : 'bg-[#0B1220] text-slate-300 border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Karakter Görseli (`characterSrc`)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {MASCOT_OUTFITS.slice(0, 6).map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => {
                      sound.click();
                      setStudioSrc(o.src);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition cursor-pointer ${
                      studioSrc === o.src
                        ? 'bg-emerald-500 text-slate-950 border-emerald-500'
                        : 'bg-[#0B1220] text-slate-300 border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={studioSrc}
                onChange={(e) => setStudioSrc(e.target.value)}
                placeholder="/mascot/yeni-karakter.png"
                className="w-full rounded-xl border border-slate-800 bg-[#0B1220] px-3 py-1.5 text-xs font-mono text-slate-200 focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Konuşma Balonu Metni (Daktilo Efekti)
              </div>
              <input
                type="text"
                value={studioMsg}
                onChange={(e) => setStudioMsg(e.target.value)}
                className="w-full rounded-xl border border-slate-800 bg-[#0B1220] px-3 py-2 text-xs text-slate-100 focus:border-emerald-500 focus:outline-none"
              />
              <p className="text-[11px] text-slate-500">
                İpucu: Karakterin üzerine gelince büyür, tıklayınca neşeyle zıplar!
              </p>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ============================================================================
  // Render: Minimized Compact Unobtrusive Corner Pill
  // ============================================================================
  if (minimized) {
    return (
      <div className="fixed bottom-3 right-3 z-40 flex items-center gap-1 rounded-full bg-slate-900/90 backdrop-blur-sm border border-indigo-500/35 shadow-lg shadow-slate-950/70 p-1">
        <button
          type="button"
          onClick={() => handleOpenDrawer('chat')}
          className="relative flex items-center gap-1.5 pl-1 pr-2 py-0.5 rounded-full hover:bg-slate-800/90 transition-colors cursor-pointer active:scale-95"
          title="Kod Hoca'ya soru sor"
        >
          <img
            src={spriteUrl}
            alt="Kod Hoca"
            className="w-6 h-6 object-contain rounded-full bg-indigo-500/15"
          />
          <span className="text-[11px] font-semibold text-slate-200 hidden sm:inline">
            Kod Hoca
          </span>
          {unreadPulse && (
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          )}
        </button>
        <button
          type="button"
          onClick={() => {
            sound.click();
            setMinimized(false);
            setUnreadPulse(false);
            triggerMood('wave', 1800);
            showSpeechBubble(bubbleText || getRandomQuip(route, profile.preferredLanguage), 6000);
          }}
          className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
          title="Kod Hoca'yı büyüt"
          aria-label="Kod Hoca'yı büyüt"
        >
          <Maximize2 className="w-3 h-3" />
        </button>
      </div>
    );
  }

  // ============================================================================
  // Render: Floating Animated Bottom-Right Kod Hoca Companion
  // ============================================================================
  return (
    <div className="fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-40 pointer-events-none flex flex-col items-end gap-1.5 max-w-[calc(100vw-1.5rem)]">
      {/* Contextual Speech Bubble (non-blocking when dismissed!) */}
      {showBubble && (
        <div
          onMouseEnter={() => setBubbleHovered(true)}
          onMouseLeave={() => setBubbleHovered(false)}
          className="pointer-events-auto relative max-w-[270px] sm:max-w-[300px] rounded-2xl bg-slate-900/95 backdrop-blur-md border border-indigo-400/40 shadow-[0_12px_34px_rgba(15,23,42,0.85)] p-3 animate-speech-pop"
        >
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-indigo-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Kod Hoca
              <span className="text-slate-500 font-normal">· {langMeta.icon}</span>
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleNewQuip}
                title="Başka espri!"
                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-slate-800/90 hover:bg-indigo-500/30 text-slate-300 hover:text-white text-[10px] font-medium transition-colors cursor-pointer"
              >
                <Dices className="w-3 h-3 text-amber-300" />
                <span className="hidden sm:inline">Başka espri!</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setShowBubble(false);
                }}
                aria-label="Konuşma balonunu kapat"
                className="p-0.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-slate-200">
            {renderInlineFormatting(bubbleText)}
          </p>

          <div className="mt-2 pt-1.5 border-t border-slate-800/90 flex items-center justify-between">
            <button
              type="button"
              onClick={() => handleOpenDrawer('chat')}
              className="text-[11px] font-semibold text-cyan-300 hover:text-cyan-200 transition-colors cursor-pointer"
            >
              💬 "Bu neden böyle?" diye sor →
            </button>
          </div>

          {/* Speech Bubble Pointer */}
          <div className="absolute -bottom-2 right-10 w-3.5 h-3.5 rotate-45 bg-slate-900 border-r border-b border-indigo-400/40" />
        </div>
      )}

      {/* Animated Sprite + Sneaker Aura + Quick Action Pills */}
      <div className="pointer-events-auto group flex items-end gap-2">
        {/* Quick-action buttons column */}
        <div className="flex flex-col items-end gap-1.5 mb-2 opacity-90 group-hover:opacity-100 transition-opacity">
          <button
            type="button"
            onClick={() => handleOpenDrawer('chat')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold shadow-lg border border-emerald-400/50 transition-all cursor-pointer active:scale-95"
          >
            <span>💬 Hoca'ya Sor</span>
          </button>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => handleOpenDrawer('studio')}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#131C2E]/95 hover:bg-slate-800 text-slate-200 hover:text-white text-[11px] font-semibold border border-slate-700 shadow-md transition-all cursor-pointer active:scale-95"
              title="Animasyon Stüdyosu (5 Durum Testi)"
            >
              <span>🎬 Test</span>
            </button>
            <button
              type="button"
              onClick={() => handleOpenDrawer('wardrobe')}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#131C2E]/95 hover:bg-slate-800 text-slate-200 hover:text-white text-[11px] font-semibold border border-slate-700 shadow-md transition-all cursor-pointer active:scale-95"
              title="Kod Hoca'nın kostümünü değiştir"
            >
              <span>👔 Kostüm</span>
            </button>
            <button
              type="button"
              onClick={() => {
                sound.click();
                setShowBubble(false);
                setMinimized(true);
              }}
              className="p-1.5 rounded-full bg-slate-900/90 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-700/90 shadow-md transition-colors cursor-pointer"
              title="Kod Hoca'yı küçült"
              aria-label="Kod Hoca'yı küçült"
            >
              <Minimize2 className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Kod Hoca Interactive Sprite Stage */}
        <button
          type="button"
          onClick={handleTapMascot}
          className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-end justify-center focus:outline-none cursor-pointer group/sprite"
          title="Kod Hoca'ya tıkla — yeni espri!"
          aria-label="Kod Hoca maskotu"
        >
          {/* Glowing Aura Under Sneakers */}
          <div
            className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 w-20 h-5 rounded-full bg-gradient-to-t ${getAuraClass(
              mood
            )} blur-md transition-all duration-300 group-hover/sprite:scale-110`}
          />
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-14 h-2 rounded-full bg-cyan-300/20 blur-[2px]" />

          {/* Real Transparent Sprite with Articulated Waving Arm */}
          <AnimatedMascot
            key={`mascot-${animNonce}-${resolvedOutfitId}`}
            outfit={resolvedOutfitId}
            mood={mood}
            talking={showBubble}
            thinking={isThinking}
            size="md"
            className="relative transition-transform duration-200 group-hover/sprite:scale-105"
          />
        </button>
      </div>
    </div>
  );
};
