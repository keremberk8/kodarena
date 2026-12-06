import React, { useEffect, useState } from 'react';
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
  MessageSquare,
  Send,
  Sparkles,
  Trash2,
} from 'lucide-react';

interface CommunityViewProps {
  profile: PlayerProfile;
  authUsername: string | null;
  authRole?: UserRole;
  onBack: () => void;
}

export const CommunityView: React.FC<CommunityViewProps> = ({
  profile,
  authUsername,
  authRole = 'member',
  onBack,
}) => {
  const [messages, setMessages] = useState<ClubChatMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'help' | 'project'>('all');
  const [category, setCategory] = useState<'help' | 'project'>('help');
  const [text, setText] = useState('');
  const [showCodeBox, setShowCodeBox] = useState(false);
  const [language, setLanguage] = useState<CodeLanguage>(profile.preferredLanguage || 'python');
  const [code, setCode] = useState('');
  const [sending, setSending] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const isAdmin = authRole === 'superadmin' || authRole === 'admin';
  const authorName = authUsername || profile.name;

  useEffect(() => {
    void fetchClubChat().then((list) => {
      setMessages(list);
      setLoading(false);
    });

    const socket = io({ transports: ['websocket', 'polling'] });
    socket.on('club:chat:new', (msg: ClubChatMessage) => {
      if (!msg?.id) return;
      setMessages((prev) => (prev.some((x) => x.id === msg.id) ? prev : [msg, ...prev]));
    });
    return () => {
      socket.disconnect();
    };
  }, []);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending || (!text.trim() && !code.trim())) return;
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
    });
    setSending(false);
    if (res.ok && res.message) {
      sound.correct();
      setMessages((prev) =>
        prev.some((x) => x.id === res.message!.id) ? prev : [res.message!, ...prev]
      );
      setText('');
      setCode('');
      setShowCodeBox(false);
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

  const visibleMessages =
    filter === 'all' ? messages : messages.filter((m) => m.category === filter);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-5">
      <PageHeaderBar
        title="Canlı Kulüp Sohbeti & Kod Panosu"
        subtitle="Kodunu paylaş, arkadaşlarına soru sor veya tek tıkla Kod Hoca AI'a incelet"
        onBack={onBack}
      />

      {/* Post Composer */}
      <form
        onSubmit={(e) => void handleSend(e)}
        className="rounded-2xl border border-slate-800 bg-[#131C2E] p-4 sm:p-5 space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCategory('help')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                category === 'help'
                  ? 'bg-amber-500/20 border-amber-500/45 text-amber-200'
                  : 'bg-[#0B1220] border-slate-800 text-slate-400'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" /> Hata / Soru
            </button>
            <button
              type="button"
              onClick={() => setCategory('project')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                category === 'project'
                  ? 'bg-emerald-500/20 border-emerald-500/45 text-emerald-200'
                  : 'bg-[#0B1220] border-slate-800 text-slate-400'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" /> Proje Paylaşımı
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowCodeBox((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              showCodeBox
                ? 'bg-sky-500/20 border-sky-500/45 text-sky-200'
                : 'bg-[#0B1220] border-slate-800 text-slate-300'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>{showCodeBox ? 'Kod Alanını Gizle' : '+ Kod Ekle'}</span>
          </button>
        </div>

        <textarea
          rows={2}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Kulübe yaz: Örn. 'Bu döngüde neden hata alıyorum?' veya 'Yeni Arduino projem!'"
          className="w-full rounded-xl border border-slate-800 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none"
        />

        {showCodeBox && (
          <div className="space-y-2 rounded-xl border border-slate-800 bg-[#0B1220] p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-slate-400">Kod Dili</span>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as CodeLanguage)}
                className="rounded-lg border border-slate-700 bg-[#131C2E] px-2.5 py-1 text-xs text-white"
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
              className="code-font w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-slate-100 focus:border-sky-500 focus:outline-none"
            />
          </div>
        )}

        {error && (
          <div className="text-xs text-rose-300">{error}</div>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={sending || (!text.trim() && !code.trim())}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-45 text-slate-950 text-xs font-bold cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{sending ? 'Gönderiliyor...' : 'Kulübe Gönder'}</span>
          </button>
        </div>
      </form>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {(
            [
              { id: 'all', label: `Tümü (${messages.length})` },
              { id: 'help', label: 'Hata Yardımı' },
              { id: 'project', label: 'Proje Paylaşımı' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                filter === f.id
                  ? 'bg-emerald-500 text-slate-950 border-emerald-500'
                  : 'bg-[#131C2E] border-slate-800 text-slate-300'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Messages Feed */}
      {loading ? (
        <div className="rounded-2xl border border-slate-800 bg-[#131C2E] p-8 text-center text-sm text-slate-400">
          Kulüp sohbeti yükleniyor...
        </div>
      ) : visibleMessages.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-[#131C2E] p-8 text-center text-sm text-slate-400">
          <MessageSquare className="w-7 h-7 mx-auto mb-2 text-slate-600" />
          İlk mesajı sen paylaş!
        </div>
      ) : (
        <div className="space-y-3">
          {visibleMessages.map((m) => (
            <div
              key={m.id}
              className="rounded-2xl border border-slate-800 bg-[#131C2E] p-4 space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-xl shrink-0">{m.avatar}</span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-bold text-sm text-white truncate max-w-[160px]">
                        {m.author}
                      </span>
                      {m.role === 'superadmin' && (
                        <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">
                          👑 Baş Admin
                        </span>
                      )}
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                          m.category === 'help'
                            ? 'bg-amber-500/15 text-amber-300'
                            : 'bg-emerald-500/15 text-emerald-300'
                        }`}
                      >
                        {m.category === 'help' ? 'Yardım' : 'Paylaşım'}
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
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0B1220] hover:bg-slate-800 border border-slate-800 text-xs text-rose-300 cursor-pointer"
                  >
                    <Heart className="w-3.5 h-3.5" /> {m.likes || 0}
                  </button>
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => void handleDelete(m.id)}
                      className="p-1.5 rounded-lg bg-rose-500/15 text-rose-300 hover:bg-rose-500/25 cursor-pointer"
                      title="Mesajı Sil"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <p className="text-sm text-slate-200 whitespace-pre-wrap">{m.message}</p>

              {m.code && (
                <div className="rounded-xl border border-slate-800 bg-[#0B1220] overflow-hidden">
                  <div className="px-3 py-1.5 border-b border-slate-800 flex items-center justify-between text-[11px]">
                    <span className="font-mono text-slate-400">
                      {LANGUAGES[m.language as CodeLanguage]?.name || m.language}
                    </span>
                    <div className="flex items-center gap-2">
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
                            question: `Kulüp sohbetindeki bu kodda ne yapılmış ve hata varsa nasıl düzeltilir?\n\n${m.message}`,
                            contextTopic: 'Kulüp Sohbet Kodu',
                            contextCode: m.code,
                            aiMode: 'review',
                          });
                        }}
                        className="inline-flex items-center gap-1 text-emerald-300 hover:text-emerald-200 font-semibold cursor-pointer"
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
          ))}
        </div>
      )}
    </div>
  );
};
