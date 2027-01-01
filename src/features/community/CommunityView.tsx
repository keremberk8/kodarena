import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import { CodeLanguage, LANGUAGES, PlayerProfile, UserRole } from '../../types';
import { ALL_CODE_LANGUAGES } from '../../utils/langHelpers';
import {
  ClubChatMessage,
  adminDeleteClubChat,
  fetchClubChat,
  likeClubChat,
  postClubChat,
} from '../../utils/authClient';
import { emitMascotEvent } from '../../engine/mentorBrain';
import { PageHeaderBar } from '../../components/PageHeaderBar';
import { sound } from '../../utils/sound';
import {
  Bot,
  Check,
  Code2,
  Copy,
  Heart,
  HelpCircle,
  Lock,
  Megaphone,
  MessageSquare,
  Mic,
  Send,
  ShieldCheck,
  Sparkles,
  Square,
  Trash2,
  X,
} from 'lucide-react';

export interface CommunityViewProps {
  profile: PlayerProfile;
  authUsername: string | null;
  authRole?: UserRole;
  initialDmTarget?: string | null;
  onBack: () => void;
  onOpenDm?: (username?: string) => void;
}

const MAX_VOICE_SECONDS = 15;

function sortChronological<T extends { createdAt: string }>(list: T[]): T[] {
  return [...list].sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );
}

function formatDuration(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${mins}:${rem < 10 ? '0' : ''}${rem}`;
}

interface VoiceRecorderState {
  isRecording: boolean;
  recordingSec: number;
  audioData: string | null;
  audioDurationSec: number;
  voiceError: string | null;
  startRecording: () => Promise<void>;
  stopRecording: () => void;
  clearAudio: () => void;
}

function useVoiceRecorder(): VoiceRecorderState {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSec, setRecordingSec] = useState(0);
  const [audioData, setAudioData] = useState<string | null>(null);
  const [audioDurationSec, setAudioDurationSec] = useState(0);
  const [voiceError, setVoiceError] = useState<string | null>(null);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<number | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const durationRef = useRef<number>(0);

  const cleanupStreamAndTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  }, []);

  const stopRecording = useCallback(() => {
    const rec = recorderRef.current;
    if (rec && rec.state !== 'inactive') {
      try {
        rec.stop();
      } catch {
        cleanupStreamAndTimer();
        setIsRecording(false);
      }
    } else {
      cleanupStreamAndTimer();
      setIsRecording(false);
    }
  }, [cleanupStreamAndTimer]);

  const startRecording = useCallback(async () => {
    setVoiceError(null);
    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === 'undefined'
    ) {
      setVoiceError('Tarayıcın ses kaydını desteklemiyor.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const mimeCandidates = [
        'audio/webm;codecs=opus',
        'audio/webm',
        'audio/mp4',
        'audio/ogg',
      ];
      const supportedMime =
        typeof MediaRecorder.isTypeSupported === 'function'
          ? mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m))
          : undefined;

      const recorder = supportedMime
        ? new MediaRecorder(stream, { mimeType: supportedMime })
        : new MediaRecorder(stream);

      recorderRef.current = recorder;
      chunksRef.current = [];
      durationRef.current = 0;
      setRecordingSec(0);
      setAudioData(null);
      setAudioDurationSec(0);

      recorder.ondataavailable = (ev: BlobEvent) => {
        if (ev.data && ev.data.size > 0) {
          chunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = () => {
        const finalSec = Math.max(1, durationRef.current);
        cleanupStreamAndTimer();
        setIsRecording(false);
        const blob = new Blob(chunksRef.current, {
          type: recorder.mimeType || supportedMime || 'audio/webm',
        });
        if (blob.size === 0) {
          setVoiceError('Ses kaydı boş görünüyor, tekrar deneyebilirsin.');
          return;
        }
        const reader = new FileReader();
        reader.onloadend = () => {
          if (typeof reader.result === 'string') {
            setAudioData(reader.result);
            setAudioDurationSec(finalSec);
          }
        };
        reader.onerror = () => {
          setVoiceError('Ses dosyası işlenemedi.');
        };
        reader.readAsDataURL(blob);
      };

      recorder.onerror = () => {
        cleanupStreamAndTimer();
        setIsRecording(false);
        setVoiceError('Ses kaydı sırasında bir hata oluştu.');
      };

      recorder.start();
      setIsRecording(true);
      sound.click();

      timerRef.current = window.setInterval(() => {
        durationRef.current += 1;
        setRecordingSec(durationRef.current);
        if (durationRef.current >= MAX_VOICE_SECONDS) {
          stopRecording();
        }
      }, 1000);
    } catch (err) {
      cleanupStreamAndTimer();
      setIsRecording(false);
      const name = err instanceof DOMException ? err.name : '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        setVoiceError(
          'Mikrofon izni reddedildi. Tarayıcı adres çubuğundan mikrofon izni verebilirsin.'
        );
      } else if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
        setVoiceError('Cihazında kullanılabilir mikrofon bulunamadı.');
      } else {
        setVoiceError('Mikrofona erişilemedi. İzinleri kontrol edip tekrar dene.');
      }
    }
  }, [cleanupStreamAndTimer, stopRecording]);

  const clearAudio = useCallback(() => {
    setAudioData(null);
    setAudioDurationSec(0);
    setRecordingSec(0);
    setVoiceError(null);
  }, []);

  useEffect(() => {
    return () => {
      const rec = recorderRef.current;
      if (rec && rec.state !== 'inactive') {
        try {
          rec.stop();
        } catch {
          // ignore
        }
      }
      cleanupStreamAndTimer();
    };
  }, [cleanupStreamAndTimer]);

  return {
    isRecording,
    recordingSec,
    audioData,
    audioDurationSec,
    voiceError,
    startRecording,
    stopRecording,
    clearAudio,
  };
}

export const CommunityView: React.FC<CommunityViewProps> = ({
  profile,
  authUsername,
  authRole = 'member',
  initialDmTarget = null,
  onBack,
  onOpenDm,
}) => {
  const [messages, setMessages] = useState<ClubChatMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'help' | 'project'>('all');
  const [category, setCategory] = useState<'help' | 'project'>('project');
  const [text, setText] = useState('');
  const [showCodeBox, setShowCodeBox] = useState(false);
  const [language, setLanguage] = useState<CodeLanguage>(profile.preferredLanguage || 'python');
  const [code, setCode] = useState('');
  const [sending, setSending] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const publicVoice = useVoiceRecorder();
  const publicBottomRef = useRef<HTMLDivElement | null>(null);

  const isSuperAdmin = authRole === 'superadmin';
  const isAdmin = authRole === 'superadmin' || authRole === 'admin';
  const authorName = authUsername || profile.name;

  useEffect(() => {
    void fetchClubChat().then((list) => {
      setMessages(sortChronological(list));
      setLoading(false);
    });

    const socket = io({ transports: ['websocket', 'polling'], tryAllTransports: true });
    socket.on('club:chat:new', (msg: ClubChatMessage) => {
      if (!msg?.id) return;
      setMessages((prev) =>
        prev.some((x) => x.id === msg.id) ? prev : sortChronological([...prev, msg])
      );
    });
    return () => {
      socket.disconnect();
    };
  }, []);

  const visibleMessages = useMemo(() => {
    const filtered = filter === 'all' ? messages : messages.filter((m) => m.category === filter);
    return sortChronological(filtered);
  }, [messages, filter]);

  useEffect(() => {
    if (!loading) {
      publicBottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [visibleMessages.length, loading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !isSuperAdmin ||
      sending ||
      publicVoice.isRecording ||
      (!text.trim() && !code.trim() && !publicVoice.audioData)
    ) {
      return;
    }
    setError(null);
    setSending(true);
    const res = await postClubChat({
      author: authorName,
      avatar: profile.avatar,
      role: authRole,
      category,
      message: text.trim(),
      language,
      code: showCodeBox ? code : '',
      audioData: publicVoice.audioData || undefined,
      audioDurationSec: publicVoice.audioData ? publicVoice.audioDurationSec : undefined,
    });
    setSending(false);
    if (res.ok && res.message) {
      sound.correct();
      setMessages((prev) =>
        prev.some((x) => x.id === res.message!.id)
          ? prev
          : sortChronological([...prev, res.message!])
      );
      setText('');
      setCode('');
      setShowCodeBox(false);
      publicVoice.clearAudio();
    } else {
      sound.wrong();
      setError(res.error || 'Mesaj gönderilemedi.');
    }
  };

  const handleLike = async (id: string) => {
    sound.click();
    const res = await likeClubChat(id);
    if (res.ok && res.likes !== undefined) {
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, likes: res.likes! } : m)));
    }
  };

  const handleDelete = async (id: string) => {
    const res = await adminDeleteClubChat(id);
    if (res.ok) {
      sound.click();
      setMessages((prev) => prev.filter((m) => m.id !== id));
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 py-5 sm:py-6 pb-28 space-y-5">
      <PageHeaderBar
        title="Kulüp Duyuru & Kod Panosu"
        subtitle="Baş Admin tarafından paylaşılan kulüp duyuruları, örnek kodlar ve sesli açıklamalar"
        onBack={onBack}
        rightSlot={
          onOpenDm && (
            <button
              type="button"
              onClick={() => {
                sound.click();
                onOpenDm(initialDmTarget || undefined);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Özel Mesajlar</span>
            </button>
          )
        }
      />

      {/* Info & Retention Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-800 bg-[#111827] text-xs text-slate-300">
          <Megaphone className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
          <span>Resmi Duyurular &amp; Örnek Kod Akışı ({messages.length})</span>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-800 bg-[#111827] text-[11px] text-slate-400">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>Mesajlar 7 gün / 120 mesaj, sesler 48 saat saklanır</span>
        </div>
      </div>

      {/* Main Board Card */}
      <div className="rounded-2xl border border-slate-800 bg-[#111827] p-4 sm:p-5 space-y-4">
        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: `Tümü (${messages.length})` },
                { id: 'project', label: 'Duyuru & Proje' },
                { id: 'help', label: 'İpucu & Soru' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition ${
                  filter === f.id
                    ? 'bg-indigo-600 text-white border-indigo-500'
                    : 'bg-[#0B0F17] border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <span className="text-[11px] text-slate-500">
            Eski → Yeni (En güncel duyurular altta)
          </span>
        </div>

        {/* Messages Feed */}
        <div className="max-h-[460px] sm:max-h-[520px] overflow-y-auto pr-1 space-y-3.5">
          {loading ? (
            <div className="rounded-2xl border border-slate-800 bg-[#0B0F17] p-8 text-center text-sm text-slate-400">
              Kulüp panosu yükleniyor...
            </div>
          ) : visibleMessages.length === 0 ? (
            <div className="rounded-2xl border border-slate-800 bg-[#0B0F17] p-8 text-center text-sm text-slate-400">
              <Megaphone className="w-7 h-7 mx-auto mb-2 text-slate-600" />
              Bu kategoride henüz paylaşım yok.
            </div>
          ) : (
            visibleMessages.map((m) => (
              <div
                key={m.id}
                className="rounded-2xl border border-slate-800 bg-[#0B0F17] p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-xl shrink-0">{m.avatar}</span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-semibold text-sm text-white truncate max-w-[160px]">
                          {m.author}
                        </span>
                        {m.role === 'superadmin' && (
                          <span className="px-1.5 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[10px] font-semibold">
                            👑 Baş Admin
                          </span>
                        )}
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                            m.category === 'help'
                              ? 'bg-amber-500/10 text-amber-300'
                              : 'bg-emerald-500/10 text-emerald-300'
                          }`}
                        >
                          {m.category === 'help' ? 'İpucu / Soru' : 'Duyuru / Paylaşım'}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {new Date(m.createdAt).toLocaleString('tr-TR')}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => void handleLike(m.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#111827] hover:bg-slate-800 border border-slate-800 text-xs text-rose-300 cursor-pointer"
                    >
                      <Heart className="w-3.5 h-3.5" /> {m.likes || 0}
                    </button>
                    {isAdmin && (
                      <button
                        type="button"
                        onClick={() => void handleDelete(m.id)}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-rose-300 border border-slate-700 cursor-pointer"
                        title="Mesajı Sil"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {m.message && (
                  <p className="text-sm text-slate-200 whitespace-pre-wrap leading-relaxed">
                    {m.message}
                  </p>
                )}

                {m.audioData && (
                  <div className="rounded-xl border border-slate-800 bg-[#111827] p-2.5 space-y-1.5 max-w-md">
                    <div className="text-[11px] font-medium text-indigo-300">
                      🎤 Sesli Mesaj
                      {m.audioDurationSec ? ` (${formatDuration(m.audioDurationSec)})` : ''}
                    </div>
                    <audio controls src={m.audioData} className="w-full h-9" />
                  </div>
                )}

                {m.code && (
                  <div className="rounded-xl border border-slate-800 bg-[#080B12] overflow-hidden">
                    <div className="px-3 py-1.5 border-b border-slate-800 flex items-center justify-between text-[11px]">
                      <span className="font-mono text-slate-400">
                        {LANGUAGES[m.language as CodeLanguage]?.name || m.language}
                      </span>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard?.writeText(m.code || '').catch(() => {});
                            setCopiedId(m.id);
                            window.setTimeout(() => setCopiedId(null), 1500);
                          }}
                          className="inline-flex items-center gap-1 text-slate-300 hover:text-white cursor-pointer"
                        >
                          {copiedId === m.id ? (
                            <Check className="w-3 h-3 text-emerald-400" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                          <span>{copiedId === m.id ? 'Kopyalandı' : 'Kopyala'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            sound.click();
                            emitMascotEvent({
                              openChat: true,
                              mood: 'thinking',
                              question: `Kulüp panosundaki bu kodda ne yapılmış ve hata varsa nasıl düzeltilir?\n\n${m.message}`,
                              contextTopic: 'Kulüp Pano Kodu',
                              contextCode: m.code,
                              aiMode: 'review',
                            });
                          }}
                          className="inline-flex items-center gap-1 text-indigo-300 hover:text-indigo-200 font-medium cursor-pointer"
                        >
                          <Bot className="w-3 h-3" /> AI İncelesin
                        </button>
                      </div>
                    </div>
                    <pre className="p-3 text-xs font-mono text-slate-200 overflow-x-auto max-h-60">
                      {m.code}
                    </pre>
                  </div>
                )}
              </div>
            ))
          )}
          <div ref={publicBottomRef} />
        </div>

        {/* Superadmin-only Composer OR Calm Member Info Bar */}
        {isSuperAdmin ? (
          <form
            onSubmit={(e) => void handleSend(e)}
            className="pt-4 border-t border-slate-800 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCategory('project')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${
                    category === 'project'
                      ? 'bg-indigo-600/20 border-indigo-500/45 text-indigo-200'
                      : 'bg-[#0B0F17] border-slate-800 text-slate-400'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" /> Duyuru / Paylaşım
                </button>
                <button
                  type="button"
                  onClick={() => setCategory('help')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${
                    category === 'help'
                      ? 'bg-amber-500/15 border-amber-500/40 text-amber-200'
                      : 'bg-[#0B0F17] border-slate-800 text-slate-400'
                  }`}
                >
                  <HelpCircle className="w-3.5 h-3.5" /> İpucu / Soru
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowCodeBox((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${
                  showCodeBox
                    ? 'bg-indigo-600/20 border-indigo-500/45 text-indigo-200'
                    : 'bg-[#0B0F17] border-slate-800 text-slate-300'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>{showCodeBox ? 'Kod Alanını Gizle' : '+ Kod Ekle'}</span>
              </button>
            </div>

            {/* Voice Recorder */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                {!publicVoice.isRecording ? (
                  <button
                    type="button"
                    onClick={() => void publicVoice.startRecording()}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${
                      publicVoice.audioData
                        ? 'bg-indigo-600/20 border-indigo-500/45 text-indigo-200'
                        : 'bg-[#0B0F17] border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <Mic className="w-3.5 h-3.5 text-rose-400" />
                    <span>{publicVoice.audioData ? 'Yeniden Kaydet' : 'Sesli Not (Max 15sn)'}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={publicVoice.stopRecording}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold border border-rose-500/50 bg-rose-500/15 text-rose-200 cursor-pointer"
                  >
                    <Square className="w-3 h-3 fill-rose-400 text-rose-400" />
                    <span>
                      Kaydediliyor {formatDuration(publicVoice.recordingSec)} / 0:15 • Durdur
                    </span>
                  </button>
                )}
              </div>

              {publicVoice.voiceError && (
                <div className="rounded-xl border border-rose-500/35 bg-rose-950/30 px-3 py-2 text-xs text-rose-200 flex items-center justify-between gap-2">
                  <span>{publicVoice.voiceError}</span>
                  <button
                    type="button"
                    onClick={publicVoice.clearAudio}
                    className="text-rose-300 hover:text-white cursor-pointer shrink-0"
                    aria-label="Uyarıyı kapat"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {publicVoice.audioData && !publicVoice.isRecording && (
                <div className="flex flex-wrap items-center gap-2.5 rounded-xl border border-slate-800 bg-[#0B0F17] px-3 py-2">
                  <span className="text-[11px] font-medium text-indigo-300 shrink-0">
                    🎤 {formatDuration(publicVoice.audioDurationSec)}
                  </span>
                  <audio controls src={publicVoice.audioData} className="h-8 flex-1 min-w-[180px]" />
                  <button
                    type="button"
                    onClick={() => {
                      sound.click();
                      publicVoice.clearAudio();
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[11px] font-medium text-rose-300 cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Sil</span>
                  </button>
                </div>
              )}
            </div>

            <textarea
              rows={2}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Kulüp panosuna duyuru veya örnek kod paylaşımı yaz..."
              className="w-full rounded-xl border border-slate-800 bg-[#0B0F17] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
            />

            {showCodeBox && (
              <div className="space-y-2 rounded-xl border border-slate-800 bg-[#0B0F17] p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-slate-400">Kod Dili</span>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value as CodeLanguage)}
                    className="rounded-lg border border-slate-700 bg-[#111827] px-2.5 py-1 text-xs text-white"
                  >
                    {ALL_CODE_LANGUAGES.map((l) => (
                      <option key={l} value={l}>
                        {LANGUAGES[l].icon} {LANGUAGES[l].name}
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  rows={5}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Kodunu buraya yapıştır..."
                  className="code-font w-full rounded-lg border border-slate-800 bg-[#080B12] px-3 py-2 text-xs text-slate-100 focus:border-indigo-500 focus:outline-none"
                />
              </div>
            )}

            {error && <div className="text-xs text-rose-300">{error}</div>}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={
                  sending ||
                  publicVoice.isRecording ||
                  (!text.trim() && !code.trim() && !publicVoice.audioData)
                }
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-45 text-white text-xs sm:text-sm font-medium cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{sending ? 'Gönderiliyor...' : 'Panoya Yayınla'}</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="pt-4 border-t border-slate-800">
            <div className="rounded-xl border border-slate-800 bg-[#0B0F17] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-2.5 text-xs text-slate-300">
                <Lock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>
                  Toplu duyuru ve sohbet panosuna yalnızca <strong>Baş Admin</strong> mesaj
                  gönderebilir. Kulüp üyeleriyle konuşmak için Özel Mesajlar bölümünü
                  kullanabilirsin.
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  onOpenDm?.();
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium cursor-pointer shrink-0"
              >
                <span>💬 Üyelerle Özel Mesajlaşmaya Git</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
