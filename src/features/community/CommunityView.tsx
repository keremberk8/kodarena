import React, { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { CodeLanguage, LANGUAGES, PlayerProfile, UserRole } from '../../types';
import { ALL_CODE_LANGUAGES } from '../../utils/langHelpers';
import {
  ClubChatMessage,
  ClubMemberSummary,
  DirectMessage,
  adminDeleteClubChat,
  fetchClubChat,
  fetchClubMembers,
  fetchDirectMessages,
  likeClubChat,
  postClubChat,
  sendDirectMessage,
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
  UserCheck,
  Users,
  Search,
} from 'lucide-react';

interface CommunityViewProps {
  profile: PlayerProfile;
  authUsername: string | null;
  authRole?: UserRole;
  initialDmTarget?: string | null;
  onBack: () => void;
}

export const CommunityView: React.FC<CommunityViewProps> = ({
  profile,
  authUsername,
  authRole = 'member',
  initialDmTarget = null,
  onBack,
}) => {
  const [activeTab, setActiveTab] = useState<'public' | 'dm'>(initialDmTarget ? 'dm' : 'public');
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

  // DM states
  const [members, setMembers] = useState<ClubMemberSummary[]>([]);
  const [memberSearch, setMemberSearch] = useState('');
  const [selectedPeer, setSelectedPeer] = useState<string | null>(initialDmTarget);
  const [dmMessages, setDmMessages] = useState<DirectMessage[]>([]);
  const [dmLoading, setDmLoading] = useState(false);
  const [dmText, setDmText] = useState('');
  const [dmCode, setDmCode] = useState('');
  const [dmShowCode, setDmShowCode] = useState(false);
  const [dmLanguage, setDmLanguage] = useState<CodeLanguage>(profile.preferredLanguage || 'python');
  const [dmSending, setDmSending] = useState(false);
  const [dmError, setDmError] = useState<string | null>(null);

  const isAdmin = authRole === 'superadmin' || authRole === 'admin';
  const authorName = authUsername || profile.name;

  useEffect(() => {
    if (initialDmTarget) {
      setActiveTab('dm');
      setSelectedPeer(initialDmTarget);
    }
  }, [initialDmTarget]);

  useEffect(() => {
    void fetchClubChat().then((list) => {
      setMessages(list);
      setLoading(false);
    });
    void fetchClubMembers().then((list) => {
      setMembers(list);
    });

    const socket = io({ transports: ['websocket', 'polling'] });
    socket.on('club:chat:new', (msg: ClubChatMessage) => {
      if (!msg?.id) return;
      setMessages((prev) => (prev.some((x) => x.id === msg.id) ? prev : [msg, ...prev]));
    });
    socket.on('club:dm:new', (msg: DirectMessage) => {
      if (!msg?.id) return;
      const myLower = authorName.toLowerCase();
      if (msg.from.toLowerCase() !== myLower && msg.to.toLowerCase() !== myLower) return;
      setDmMessages((prev) => (prev.some((x) => x.id === msg.id) ? prev : [...prev, msg]));
    });
    return () => {
      socket.disconnect();
    };
  }, [authorName]);

  useEffect(() => {
    if (activeTab !== 'dm' || !authorName) return;
    setDmLoading(true);
    void fetchDirectMessages(authorName).then((list) => {
      setDmMessages(list);
      setDmLoading(false);
    });
  }, [activeTab, authorName]);

  const handleSendDm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPeer || dmSending || (!dmText.trim() && !dmCode.trim())) return;
    setDmError(null);
    setDmSending(true);
    const res = await sendDirectMessage({
      from: authorName,
      fromAvatar: profile.avatar,
      to: selectedPeer,
      message: dmText.trim(),
      language: dmLanguage,
      code: dmShowCode ? dmCode : '',
    });
    setDmSending(false);
    if (res.ok && res.message) {
      sound.correct();
      setDmMessages((prev) =>
        prev.some((x) => x.id === res.message!.id) ? prev : [...prev, res.message!]
      );
      setDmText('');
      setDmCode('');
      setDmShowCode(false);
    } else {
      sound.wrong();
      setDmError(res.error || 'Özel mesaj gönderilemedi.');
    }
  };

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

  const peerList = members.filter(
    (m) =>
      m.username.toLowerCase() !== authorName.toLowerCase() &&
      (!memberSearch.trim() ||
        m.username.toLowerCase().includes(memberSearch.trim().toLowerCase()))
  );

  const activeThread = selectedPeer
    ? dmMessages.filter(
        (m) =>
          (m.from.toLowerCase() === authorName.toLowerCase() &&
            m.to.toLowerCase() === selectedPeer.toLowerCase()) ||
          (m.to.toLowerCase() === authorName.toLowerCase() &&
            m.from.toLowerCase() === selectedPeer.toLowerCase())
      )
    : [];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-5">
      <PageHeaderBar
        title="Topluluk, Sohbet & Kod Panosu"
        subtitle="Kulüp genelinde kod paylaş, Kod Hoca AI'a incelet veya arkadaşınla özel mesajlaş"
        onBack={onBack}
      />

      {/* Top Mode Switcher: Public vs DM */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setActiveTab('public')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
            activeTab === 'public'
              ? 'bg-emerald-500 text-slate-950 border-emerald-500 shadow-lg shadow-emerald-500/20'
              : 'bg-[#131C2E] border-slate-800 text-slate-300 hover:border-slate-700'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Toplu Sohbet & Kod Panosu</span>
          <span className="px-1.5 py-0.5 rounded-md bg-black/15 text-[10px]">
            {messages.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('dm')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
            activeTab === 'dm'
              ? 'bg-sky-500 text-slate-950 border-sky-500 shadow-lg shadow-sky-500/20'
              : 'bg-[#131C2E] border-slate-800 text-slate-300 hover:border-slate-700'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>Özel Mesajlar (DM)</span>
          {selectedPeer && (
            <span className="px-1.5 py-0.5 rounded-md bg-black/15 text-[10px] truncate max-w-[100px]">
              @{selectedPeer}
            </span>
          )}
        </button>
      </div>

      {activeTab === 'dm' ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Members Sidebar */}
          <div className="md:col-span-4 rounded-2xl border border-slate-800 bg-[#131C2E] p-3.5 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Kulüp Üyeleri ({peerList.length})
            </div>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={memberSearch}
                onChange={(e) => setMemberSearch(e.target.value)}
                placeholder="Üye ara..."
                className="w-full rounded-xl border border-slate-800 bg-[#0B1220] pl-8 pr-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5 max-h-72 md:max-h-[420px] overflow-y-auto pr-1">
              {peerList.length === 0 ? (
                <div className="text-xs text-slate-500 py-6 text-center">
                  Henüz başka üye bulunamadı.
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
                  return (
                    <button
                      key={member.username}
                      type="button"
                      onClick={() => {
                        sound.click();
                        setSelectedPeer(member.username);
                      }}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border text-left transition cursor-pointer ${
                        isActive
                          ? 'bg-sky-500/20 border-sky-500/50 text-white'
                          : 'bg-[#0B1220] border-slate-800/80 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-lg shrink-0">{member.avatar || '🤖'}</span>
                        <div className="min-w-0">
                          <div className="text-xs font-bold truncate">{member.username}</div>
                          <div className="text-[10px] text-slate-400">
                            {member.role === 'superadmin'
                              ? '👑 Baş Admin'
                              : member.role === 'admin'
                              ? '🛡️ Admin'
                              : `${member.totalScore} Puan`}
                          </div>
                        </div>
                      </div>
                      {countWithPeer > 0 && (
                        <span className="px-1.5 py-0.5 rounded-full bg-sky-500/20 text-sky-300 text-[10px] font-bold shrink-0">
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
          <div className="md:col-span-8 rounded-2xl border border-slate-800 bg-[#131C2E] p-4 flex flex-col justify-between min-h-[420px] space-y-4">
            {!selectedPeer ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-12 text-slate-400 space-y-2">
                <UserCheck className="w-8 h-8 text-sky-400/70" />
                <div className="text-sm font-semibold text-white">
                  Birebir Konuşmak İstediğin Kişiyi Seç
                </div>
                <p className="text-xs text-slate-400 max-w-sm">
                  Soldaki kulüp üyesi listesinden bir arkadaşını seçerek özel mesaj veya kod
                  gönderebilirsin.
                </p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-xl">
                      {members.find(
                        (m) => m.username.toLowerCase() === selectedPeer.toLowerCase()
                      )?.avatar || '💬'}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-white truncate">
                        @{selectedPeer}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        Özel Sohbet • Anlık Senkronizasyon
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex-1 space-y-3 max-h-[340px] overflow-y-auto pr-1">
                  {dmLoading ? (
                    <div className="text-xs text-slate-400 text-center py-8">
                      Mesajlar yükleniyor...
                    </div>
                  ) : activeThread.length === 0 ? (
                    <div className="text-xs text-slate-400 text-center py-8">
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
                            className={`max-w-[90%] sm:max-w-[80%] rounded-2xl px-3.5 py-2.5 border space-y-2 ${
                              isMine
                                ? 'bg-sky-500/15 border-sky-500/35 text-slate-100'
                                : 'bg-[#0B1220] border-slate-800 text-slate-200'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-3 text-[10px] text-slate-400">
                              <span className="font-bold text-slate-200">
                                {m.fromAvatar} {isMine ? 'Sen' : m.from}
                              </span>
                              <span>
                                {new Date(m.createdAt).toLocaleTimeString('tr-TR', {
                                  hour: '2-digit',
                                  minute: '2-digit',
                                })}
                              </span>
                            </div>
                            {m.message && (
                              <p className="text-xs sm:text-sm whitespace-pre-wrap break-words">
                                {m.message}
                              </p>
                            )}
                            {m.code && (
                              <div className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden">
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
                                    className="text-slate-300 hover:text-white cursor-pointer"
                                  >
                                    {copiedId === m.id ? 'Kopyalandı' : 'Kopyala'}
                                  </button>
                                </div>
                                <pre className="p-2.5 text-[11px] font-mono text-slate-200 overflow-x-auto max-h-44">
                                  {m.code}
                                </pre>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* DM Composer */}
                <form
                  onSubmit={(e) => void handleSendDm(e)}
                  className="pt-3 border-t border-slate-800 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setDmShowCode((v) => !v)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold border cursor-pointer ${
                        dmShowCode
                          ? 'bg-sky-500/20 border-sky-500/45 text-sky-200'
                          : 'bg-[#0B1220] border-slate-800 text-slate-300'
                      }`}
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      <span>{dmShowCode ? 'Kodu Gizle' : '+ Kod Ekle'}</span>
                    </button>
                    {dmShowCode && (
                      <select
                        value={dmLanguage}
                        onChange={(e) => setDmLanguage(e.target.value as CodeLanguage)}
                        className="rounded-lg border border-slate-700 bg-[#0B1220] px-2 py-1 text-[11px] text-white"
                      >
                        {ALL_CODE_LANGUAGES.map((l) => (
                          <option key={l} value={l}>
                            {LANGUAGES[l].name}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>

                  {dmShowCode && (
                    <textarea
                      rows={4}
                      value={dmCode}
                      onChange={(e) => setDmCode(e.target.value)}
                      placeholder="Özel kod parçacığını yapıştır..."
                      className="code-font w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-slate-100 focus:border-sky-500 focus:outline-none"
                    />
                  )}

                  {dmError && <div className="text-xs text-rose-300">{dmError}</div>}

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={dmText}
                      onChange={(e) => setDmText(e.target.value)}
                      placeholder={`@${selectedPeer} için mesaj yaz...`}
                      className="flex-1 min-w-0 rounded-xl border border-slate-800 bg-[#0B1220] px-3.5 py-2 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={dmSending || (!dmText.trim() && !dmCode.trim())}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 disabled:opacity-45 text-slate-950 text-xs font-bold cursor-pointer shrink-0"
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
      ) : (
        <>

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
        </>
      )}
    </div>
  );
};
