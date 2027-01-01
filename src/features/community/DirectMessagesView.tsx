import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import { CodeLanguage, LANGUAGES, PlayerProfile } from '../../types';
import { ALL_CODE_LANGUAGES } from '../../utils/langHelpers';
import {
  ClubMemberSummary,
  DirectMessage,
  fetchBlockedUsers,
  fetchClubMembers,
  fetchDirectMessages,
  reportDirectMessage,
  sendDirectMessage,
  setUserBlocked,
  socketAuth,
} from '../../utils/authClient';
import { PageHeaderBar } from '../../components/PageHeaderBar';
import { sound } from '../../utils/sound';
import {
  AlertCircle,
  Ban,
  Check,
  Code2,
  Copy,
  Flag,
  Mic,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  Square,
  Trash2,
  UserCheck,
  UserPlus,
  X,
} from 'lucide-react';

export interface DirectMessagesViewProps {
  profile: PlayerProfile;
  authUsername: string | null;
  initialDmTarget?: string | null;
  onBack: () => void;
  onOpenLogin: () => void;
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

export const DirectMessagesView: React.FC<DirectMessagesViewProps> = ({
  profile,
  authUsername,
  initialDmTarget = null,
  onBack,
  onOpenLogin,
}) => {
  const [members, setMembers] = useState<ClubMemberSummary[]>([]);
  const [membersLoading, setMembersLoading] = useState(true);
  const [memberSearch, setMemberSearch] = useState('');
  const [directUserInput, setDirectUserInput] = useState('');
  const [selectedPeer, setSelectedPeer] = useState<string | null>(initialDmTarget);

  const [dmMessages, setDmMessages] = useState<DirectMessage[]>([]);
  const [dmLoading, setDmLoading] = useState(false);
  const [dmText, setDmText] = useState('');
  const [dmCode, setDmCode] = useState('');
  const [dmShowCode, setDmShowCode] = useState(false);
  const [dmLanguage, setDmLanguage] = useState<CodeLanguage>(profile.preferredLanguage || 'python');
  const [dmSending, setDmSending] = useState(false);
  const [dmError, setDmError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [blocked, setBlocked] = useState<string[]>([]);
  const [reportStep, setReportStep] = useState<Record<string, 'sor' | 'tamam'>>({});

  const dmVoice = useVoiceRecorder();
  const dmBottomRef = useRef<HTMLDivElement | null>(null);
  const authorName = authUsername || profile.name;

  const refreshMembers = useCallback(async () => {
    setMembersLoading(true);
    const list = await fetchClubMembers();
    setMembers(list);
    setMembersLoading(false);
  }, []);

  useEffect(() => {
    if (initialDmTarget) {
      setSelectedPeer(initialDmTarget);
    }
  }, [initialDmTarget]);

  useEffect(() => {
    void refreshMembers();

    if (!authUsername) return;
    const socket = io({ transports: ['websocket', 'polling'], tryAllTransports: true, auth: socketAuth });
    socket.on('club:dm:new', (msg: DirectMessage) => {
      if (!msg?.id) return;
      const myLower = authorName.toLowerCase();
      if (msg.from.toLowerCase() !== myLower && msg.to.toLowerCase() !== myLower) return;
      setDmMessages((prev) =>
        prev.some((x) => x.id === msg.id) ? prev : sortChronological([...prev, msg])
      );
    });
    return () => {
      socket.disconnect();
    };
  }, [authUsername, authorName, refreshMembers]);

  useEffect(() => {
    if (!authUsername) {
      setDmMessages([]);
      return;
    }
    void fetchBlockedUsers().then(setBlocked);
    setDmLoading(true);
    void fetchDirectMessages().then((res) => {
      setDmMessages(sortChronological(res.messages));
      setDmError(res.ok ? null : res.error || 'Mesajlar yüklenemedi.');
      setDmLoading(false);
    });
  }, [authUsername]);

  const peerList = useMemo(() => {
    const searchLower = memberSearch.trim().toLowerCase();
    return members.filter(
      (m) =>
        m.username.toLowerCase() !== authorName.toLowerCase() &&
        (!searchLower || m.username.toLowerCase().includes(searchLower))
    );
  }, [members, authorName, memberSearch]);

  const activeThread = useMemo(() => {
    if (!selectedPeer) return [];
    const thread = dmMessages.filter(
      (m) =>
        (m.from.toLowerCase() === authorName.toLowerCase() &&
          m.to.toLowerCase() === selectedPeer.toLowerCase()) ||
        (m.to.toLowerCase() === authorName.toLowerCase() &&
          m.from.toLowerCase() === selectedPeer.toLowerCase())
    );
    return sortChronological(thread);
  }, [dmMessages, selectedPeer, authorName]);

  const selectedMemberMeta = useMemo(() => {
    if (!selectedPeer) return null;
    return members.find((m) => m.username.toLowerCase() === selectedPeer.toLowerCase()) || null;
  }, [members, selectedPeer]);

  useEffect(() => {
    if (selectedPeer && !dmLoading) {
      dmBottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [activeThread.length, dmLoading, selectedPeer]);

  const handleOpenDirectUsername = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = directUserInput.trim().replace(/^@/, '');
    if (!cleaned || cleaned.toLowerCase() === authorName.toLowerCase()) return;
    sound.click();
    setSelectedPeer(cleaned);
    setDirectUserInput('');
  };

  const peerBlocked = Boolean(selectedPeer && blocked.includes(selectedPeer.toLowerCase()));

  const handleToggleBlock = async () => {
    if (!selectedPeer) return;
    sound.click();
    const res = await setUserBlocked(selectedPeer, !peerBlocked);
    setDmError(res.ok ? null : res.error || 'İşlem tamamlanamadı.');
    if (res.ok) setBlocked(res.blocked || []);
  };

  const handleReport = async (id: string) => {
    if (reportStep[id] !== 'sor') {
      setReportStep((prev) => ({ ...prev, [id]: 'sor' }));
      return;
    }
    const res = await reportDirectMessage(id);
    if (res.ok) setReportStep((prev) => ({ ...prev, [id]: 'tamam' }));
    else setDmError(res.error || 'Şikayet gönderilemedi.');
  };

  const handleSendDm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !authUsername ||
      !selectedPeer ||
      dmSending ||
      dmVoice.isRecording ||
      (!dmText.trim() && !dmCode.trim() && !dmVoice.audioData)
    ) {
      return;
    }
    setDmError(null);
    setDmSending(true);
    const res = await sendDirectMessage({
      to: selectedPeer,
      message: dmText.trim(),
      language: dmLanguage,
      code: dmShowCode ? dmCode : '',
      audioData: dmVoice.audioData || undefined,
      audioDurationSec: dmVoice.audioData ? dmVoice.audioDurationSec : undefined,
    });
    setDmSending(false);
    if (res.ok && res.message) {
      sound.correct();
      setDmMessages((prev) =>
        prev.some((x) => x.id === res.message!.id)
          ? prev
          : sortChronological([...prev, res.message!])
      );
      setDmText('');
      setDmCode('');
      setDmShowCode(false);
      dmVoice.clearAudio();
    } else {
      sound.wrong();
      setDmError(res.error || 'Özel mesaj gönderilemedi.');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-5 sm:py-6 pb-28 space-y-5">
      <PageHeaderBar
        title="Özel Mesajlar"
        subtitle="Kulüp üyeleriyle birebir sohbet et, kod veya 15 saniyelik sesli not gönder"
        onBack={onBack}
        rightSlot={
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-800 bg-yuzey text-[11px] text-slate-300">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Mesajlar 14 gün / 250 mesaj, sesler 48 saat saklanır</span>
          </div>
        }
      />

      {!authUsername && (
        <div className="rounded-xl border border-amber-500/35 bg-yuzey px-4 py-3 text-xs text-amber-200 flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <span>
            Şu an <strong>misafir modundasın</strong>. Özel mesajları okumak ve göndermek için{' '}
            <button type="button" onClick={onOpenLogin} className="font-bold underline cursor-pointer">
              giriş yap
            </button>
            .
          </span>
        </div>
      )}

      {dmError && !selectedPeer && (
        <div
          role="alert"
          className="rounded-xl border border-rose-500/35 bg-rose-950/30 px-4 py-3 text-xs text-rose-200"
        >
          {dmError}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Members Sidebar */}
        <div
          className={`${
            selectedPeer ? 'hidden md:flex' : 'flex'
          } md:col-span-4 flex-col rounded-2xl border border-slate-800 bg-yuzey p-4 space-y-3.5`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Kulüp Üyeleri ({peerList.length})
            </div>
            <button
              type="button"
              onClick={() => {
                sound.click();
                void refreshMembers();
              }}
              disabled={membersLoading}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-[11px] font-medium text-slate-200 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3 h-3 ${membersLoading ? 'animate-spin' : ''}`} />
              <span>Yenile</span>
            </button>
          </div>

          {/* Search existing members */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={memberSearch}
              onChange={(e) => setMemberSearch(e.target.value)}
              aria-label="Üye listesinde ara"
              placeholder="Üye listesinde ara..."
              className="w-full rounded-xl border border-slate-800 bg-kuyu pl-8 pr-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          {/* Direct username input */}
          <form onSubmit={handleOpenDirectUsername} className="flex gap-1.5">
            <input
              type="text"
              value={directUserInput}
              onChange={(e) => setDirectUserInput(e.target.value)}
              aria-label="Kullanıcı adı"
              placeholder="Kullanıcı adı yaz (@örnek)..."
              className="flex-1 min-w-0 rounded-xl border border-slate-800 bg-kuyu px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!directUserInput.trim()}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 border border-slate-700 text-xs font-medium text-slate-200 cursor-pointer shrink-0"
              title="Yazdığın kullanıcı adıyla sohbet aç"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Aç</span>
            </button>
          </form>

          {/* Member cards */}
          <div className="space-y-2 max-h-[58vh] md:max-h-[440px] overflow-y-auto pr-1">
            {membersLoading ? (
              <div className="text-xs text-slate-400 py-8 text-center">
                Kulüp üyeleri yükleniyor...
              </div>
            ) : peerList.length === 0 ? (
              <div className="rounded-xl border border-slate-800 bg-kuyu p-4 text-center space-y-2">
                <p className="text-xs text-slate-400">
                  {memberSearch.trim()
                    ? `"${memberSearch.trim()}" aramasına uyan üye bulunamadı.`
                    : 'Listede başka kayıtlı üye görünmüyor.'}
                </p>
                <p className="text-[11px] text-slate-500">
                  Yukarıdaki kutuya doğrudan arkadaşının kullanıcı adını yazıp &quot;Aç&quot; butonuna
                  tıklayabilir veya listeyi yenileyebilirsin.
                </p>
              </div>
            ) : (
              peerList.map((member) => {
                const isActive =
                  selectedPeer?.toLowerCase() === member.username.toLowerCase();
                const countWithPeer = dmMessages.filter(
                  (m) =>
                    (m.from.toLowerCase() === member.username.toLowerCase() &&
                      m.to.toLowerCase() === authorName.toLowerCase()) ||
                    (m.to.toLowerCase() === member.username.toLowerCase() &&
                      m.from.toLowerCase() === authorName.toLowerCase())
                ).length;

                const roleLabel =
                  member.role === 'superadmin'
                    ? '👑 Baş Admin'
                    : member.role === 'admin'
                    ? '🛡️ Admin'
                    : 'Üye';

                return (
                  <button
                    key={member.username}
                    type="button"
                    onClick={() => {
                      sound.click();
                      setSelectedPeer(member.username);
                    }}
                    className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border text-left transition cursor-pointer ${
                      isActive
                        ? 'bg-indigo-600/20 border-indigo-500 text-white'
                        : 'bg-kuyu border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-xl shrink-0">{member.avatar || '🦊'}</span>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-semibold text-white truncate">
                          {member.username}
                        </div>
                        <div className="text-[11px] text-slate-400 truncate">
                          {roleLabel} · {member.totalScore ?? 0} Puan
                        </div>
                      </div>
                    </div>
                    {countWithPeer > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-semibold shrink-0">
                        {countWithPeer}
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Active DM Thread */}
        <div
          className={`${
            selectedPeer ? 'flex' : 'hidden md:flex'
          } md:col-span-8 rounded-2xl border border-slate-800 bg-yuzey p-4 sm:p-5 flex-col justify-between min-h-[500px] sm:min-h-[560px] space-y-4`}
        >
          {!selectedPeer ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-12 text-slate-400 space-y-2">
              <UserCheck className="w-8 h-8 text-indigo-400/80" />
              <div className="text-sm font-semibold text-white">
                Birebir Konuşmak İstediğin Üyeyi Seç
              </div>
              <p className="text-xs text-slate-400 max-w-sm">
                Soldaki üye listesinden bir kişi seçebilir veya doğrudan kullanıcı adını yazarak özel
                sohbet başlatabilirsin.
              </p>
            </div>
          ) : (
            <>
              {/* Thread Header */}
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => {
                      sound.click();
                      setSelectedPeer(null);
                    }}
                    className="md:hidden inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-slate-100 cursor-pointer shrink-0"
                  >
                    ← Üyelere Dön
                  </button>
                  <span className="text-xl shrink-0">
                    {selectedMemberMeta?.avatar || '💬'}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white truncate">
                      @{selectedPeer}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {selectedMemberMeta
                        ? `${
                            selectedMemberMeta.role === 'superadmin'
                              ? 'Baş Admin'
                              : selectedMemberMeta.role === 'admin'
                              ? 'Admin'
                              : 'Kulüp Üyesi'
                          } · ${selectedMemberMeta.totalScore ?? 0} Puan`
                        : 'Özel Sohbet · Anlık Senkronizasyon'}
                    </div>
                  </div>
                </div>
                {authUsername && (
                  <button
                    type="button"
                    onClick={() => void handleToggleBlock()}
                    aria-pressed={peerBlocked}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-xl border border-slate-700 bg-kuyu hover:bg-slate-800 text-xs font-medium text-slate-200 cursor-pointer shrink-0"
                  >
                    <Ban className="w-3.5 h-3.5 text-rose-400" aria-hidden="true" />
                    <span>{peerBlocked ? 'Engeli kaldır' : 'Engelle'}</span>
                  </button>
                )}
              </div>

              {/* Messages Feed (Chronological) */}
              <div className="flex-1 space-y-3 max-h-[380px] sm:max-h-[430px] overflow-y-auto pr-1">
                {dmLoading ? (
                  <div className="text-xs text-slate-400 text-center py-10">
                    Mesajlar yükleniyor...
                  </div>
                ) : activeThread.length === 0 ? (
                  <div className="text-xs text-slate-400 text-center py-10">
                    @{selectedPeer} ile henüz mesaj yok. İlk mesajı sen gönder!
                  </div>
                ) : (
                  activeThread.map((m) => {
                    const isMine = m.from.toLowerCase() === authorName.toLowerCase();
                    return (
                      <div
                        key={m.id}
                        className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}
                      >
                        <div
                          className={`max-w-[90%] sm:max-w-[80%] rounded-2xl px-4 py-3 border space-y-2 ${
                            isMine
                              ? 'bg-indigo-600/15 border-indigo-500/35 text-slate-100'
                              : 'bg-kuyu border-slate-800 text-slate-200'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3 text-[10px] text-slate-400">
                            <span className="font-semibold text-slate-200">
                              {m.fromAvatar} {isMine ? 'Sen' : m.from}
                            </span>
                            <span>
                              {new Date(m.createdAt).toLocaleString('tr-TR', {
                                ...(new Date(m.createdAt).toDateString() === new Date().toDateString()
                                  ? {}
                                  : { day: 'numeric', month: 'short' }),
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </span>
                          </div>
                          {m.message && (
                            <p className="text-xs sm:text-sm whitespace-pre-wrap break-words leading-relaxed">
                              {m.message}
                            </p>
                          )}
                          {m.audioData && (
                            <div className="rounded-xl border border-slate-800 bg-kuyu p-2 space-y-1">
                              <div className="text-[10px] font-medium text-indigo-300">
                                🎤 Sesli Not
                                {m.audioDurationSec ? ` (${formatDuration(m.audioDurationSec)})` : ''}
                              </div>
                              <audio controls src={m.audioData} className="w-full min-w-[200px] h-9" />
                            </div>
                          )}
                          {m.code && (
                            <div className="rounded-xl border border-slate-800 bg-kuyu overflow-hidden">
                              <div className="px-2.5 py-1 border-b border-slate-800 flex items-center justify-between text-[10px]">
                                <span className="font-mono text-slate-400">
                                  {LANGUAGES[m.language as CodeLanguage]?.name || m.language}
                                </span>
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
                              </div>
                              <pre className="p-2.5 text-[11px] font-mono text-slate-200 overflow-x-auto max-h-44">
                                {m.code}
                              </pre>
                            </div>
                          )}
                        </div>
                        {!isMine && (
                          <button
                            type="button"
                            disabled={reportStep[m.id] === 'tamam'}
                            onClick={() => void handleReport(m.id)}
                            className="inline-flex items-center gap-1 min-h-[32px] px-1 text-[11px] text-slate-400 hover:text-white disabled:hover:text-slate-400 cursor-pointer disabled:cursor-default"
                          >
                            <Flag className="w-3 h-3" aria-hidden="true" />
                            <span>
                              {reportStep[m.id] === 'tamam'
                                ? 'Yöneticiye iletildi'
                                : reportStep[m.id] === 'sor'
                                ? 'Bu mesaj yöneticiye gitsin mi? Gönder'
                                : 'Şikayet et'}
                            </span>
                          </button>
                        )}
                      </div>
                    );
                  })
                )}
                <div ref={dmBottomRef} />
              </div>

              {/* DM Composer */}
              <form
                onSubmit={(e) => void handleSendDm(e)}
                className="pt-3 border-t border-slate-800 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setDmShowCode((v) => !v)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium border cursor-pointer ${
                      dmShowCode
                        ? 'bg-indigo-600/20 border-indigo-500/45 text-indigo-200'
                        : 'bg-kuyu border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>{dmShowCode ? 'Kodu Gizle' : '+ Kod Ekle'}</span>
                  </button>
                  {dmShowCode && (
                    <select
                      value={dmLanguage}
                      onChange={(e) => setDmLanguage(e.target.value as CodeLanguage)}
                      className="rounded-lg border border-slate-700 bg-kuyu px-2 py-1 text-[11px] text-white"
                    >
                      {ALL_CODE_LANGUAGES.map((l) => (
                        <option key={l} value={l}>
                          {LANGUAGES[l].name}
                        </option>
                      ))}
                    </select>
                  )}
                </div>

                {/* Voice Recorder */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {!dmVoice.isRecording ? (
                      <button
                        type="button"
                        onClick={() => void dmVoice.startRecording()}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${
                          dmVoice.audioData
                            ? 'bg-indigo-600/20 border-indigo-500/45 text-indigo-200'
                            : 'bg-kuyu border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <Mic className="w-3.5 h-3.5 text-rose-400" />
                        <span>{dmVoice.audioData ? 'Yeniden Kaydet' : 'Sesli Not (Max 15sn)'}</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={dmVoice.stopRecording}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold border border-rose-500/50 bg-rose-500/15 text-rose-200 cursor-pointer"
                      >
                        <Square className="w-3 h-3 fill-rose-400 text-rose-400" />
                        <span>
                          Kaydediliyor {formatDuration(dmVoice.recordingSec)} / 0:15 • Durdur
                        </span>
                      </button>
                    )}
                  </div>

                  {dmVoice.voiceError && (
                    <div className="rounded-xl border border-rose-500/35 bg-rose-950/30 px-3 py-2 text-xs text-rose-200 flex items-center justify-between gap-2">
                      <span>{dmVoice.voiceError}</span>
                      <button
                        type="button"
                        onClick={dmVoice.clearAudio}
                        className="text-rose-300 hover:text-white cursor-pointer shrink-0"
                        aria-label="Uyarıyı kapat"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  {dmVoice.audioData && !dmVoice.isRecording && (
                    <div className="flex flex-wrap items-center gap-2.5 rounded-xl border border-slate-800 bg-kuyu px-3 py-2">
                      <span className="text-[11px] font-medium text-indigo-300 shrink-0">
                        🎤 {formatDuration(dmVoice.audioDurationSec)}
                      </span>
                      <audio controls src={dmVoice.audioData} className="h-8 flex-1 min-w-[180px]" />
                      <button
                        type="button"
                        onClick={() => {
                          sound.click();
                          dmVoice.clearAudio();
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[11px] font-medium text-rose-300 cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Sil</span>
                      </button>
                    </div>
                  )}
                </div>

                {dmShowCode && (
                  <textarea
                    rows={4}
                    value={dmCode}
                    onChange={(e) => setDmCode(e.target.value)}
                    placeholder="Özel kod parçacığını yapıştır..."
                    className="code-font w-full rounded-xl border border-slate-800 bg-kuyu px-3 py-2 text-xs text-slate-100 focus:border-indigo-500 focus:outline-none"
                  />
                )}

                {dmError && (
                  <div role="alert" className="text-xs text-rose-300">
                    {dmError}
                  </div>
                )}

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={dmText}
                    onChange={(e) => setDmText(e.target.value)}
                    maxLength={800}
                    enterKeyHint="send"
                    aria-label="Mesajın"
                    disabled={peerBlocked}
                    placeholder={
                      peerBlocked ? 'Bu üyeyi engelledin' : `@${selectedPeer} için mesaj yaz...`
                    }
                    className="flex-1 min-w-0 rounded-xl border border-slate-800 bg-kuyu px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={
                      !authUsername ||
                      dmSending ||
                      dmVoice.isRecording ||
                      (!dmText.trim() && !dmCode.trim() && !dmVoice.audioData)
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-45 text-white text-xs font-medium cursor-pointer shrink-0"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{dmSending ? '...' : 'Gönder'}</span>
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
