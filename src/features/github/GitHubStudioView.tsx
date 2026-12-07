import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Code2,
  Copy,
  Check,
  ExternalLink,
  FileText,
  FolderGit2,
  Github,
  KeyRound,
  RefreshCw,
  Search,
  Sparkles,
  Star,
  User,
  Users,
} from 'lucide-react';
import { PlayerProfile } from '../../types';
import { PageHeaderBar } from '../../components/PageHeaderBar';
import { MascotAnimator } from '../../components/MascotAnimator';
import { askKodHocaAI } from '../../utils/aiClient';
import { hasUserApiKey } from '../../utils/aiSettings';
import { sound } from '../../utils/sound';

interface GitHubStudioViewProps {
  profile: PlayerProfile;
  onUpdateProfile: (updater: (p: PlayerProfile) => PlayerProfile) => void;
  onBack: () => void;
  onOpenAiSettings: () => void;
}

interface GithubRepoSummary {
  name: string;
  full_name: string;
  description: string;
  language: string;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  updated_at: string;
  default_branch: string;
}

interface GithubUserProfile {
  login: string;
  name: string;
  avatar_url: string;
  bio: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  repos: GithubRepoSummary[];
}

interface GithubRepoDetails {
  owner: string;
  repo: string;
  full_name: string;
  description: string;
  language: string;
  stargazers_count: number;
  forks_count: number;
  default_branch: string;
  html_url: string;
  files: { path: string; size: number }[];
  readme: string;
}

export const GitHubStudioView: React.FC<GitHubStudioViewProps> = ({
  profile,
  onUpdateProfile,
  onBack,
  onOpenAiSettings,
}) => {
  const [usernameInput, setUsernameInput] = useState(profile.githubUsername || '');
  const [userLoading, setUserLoading] = useState(false);
  const [userError, setUserError] = useState<string | null>(null);
  const [ghUser, setGhUser] = useState<GithubUserProfile | null>(null);

  const [repoInput, setRepoInput] = useState('');
  const [repoLoading, setRepoLoading] = useState(false);
  const [repoError, setRepoError] = useState<string | null>(null);
  const [repoData, setRepoData] = useState<GithubRepoDetails | null>(null);

  const [selectedFile, setSelectedFile] = useState<{
    path: string;
    content: string;
    totalLines?: number;
  } | null>(null);
  const [fileLoading, setFileLoading] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);

  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState<string | null>(null);
  const [aiModel, setAiModel] = useState<string | undefined>(undefined);
  const [aiError, setAiError] = useState<string | null>(null);
  const [copiedAi, setCopiedAi] = useState(false);

  const loadUserProfile = async (rawName: string) => {
    const clean = rawName.trim().replace(/^@/, '');
    if (!clean) return;
    setUserLoading(true);
    setUserError(null);
    try {
      const resp = await fetch(`/api/github/user/${encodeURIComponent(clean)}`);
      const data = await resp.json();
      if (!resp.ok) {
        setUserError(data?.error || 'GitHub hesabı yüklenemedi.');
        setGhUser(null);
      } else {
        setGhUser(data as GithubUserProfile);
        onUpdateProfile((p) => ({ ...p, githubUsername: data.login }));
      }
    } catch {
      setUserError('Sunucuya bağlanılamadı.');
    } finally {
      setUserLoading(false);
    }
  };

  useEffect(() => {
    if (profile.githubUsername && !ghUser) {
      void loadUserProfile(profile.githubUsername);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadRepo = async (rawUrl: string) => {
    const clean = rawUrl.trim();
    if (!clean) return;
    sound.click();
    setRepoInput(clean);
    setRepoLoading(true);
    setRepoError(null);
    setSelectedFile(null);
    setFileError(null);
    setAiResult(null);
    setAiError(null);
    try {
      const resp = await fetch(`/api/github/repo?url=${encodeURIComponent(clean)}`);
      const data = await resp.json();
      if (!resp.ok) {
        setRepoError(data?.error || 'Repo yüklenemedi.');
        setRepoData(null);
      } else {
        setRepoData(data as GithubRepoDetails);
        sound.correct();
      }
    } catch {
      setRepoError('Sunucuya bağlanılamadı.');
    } finally {
      setRepoLoading(false);
    }
  };

  const loadFileContent = async (filePath: string) => {
    if (!repoData) return;
    sound.click();
    setFileLoading(true);
    setFileError(null);
    try {
      const resp = await fetch(
        `/api/github/file?owner=${encodeURIComponent(repoData.owner)}&repo=${encodeURIComponent(
          repoData.repo
        )}&path=${encodeURIComponent(filePath)}`
      );
      const data = await resp.json();
      if (!resp.ok) {
        setFileError(data?.error || 'Dosya okunamadı.');
      } else {
        setSelectedFile({
          path: data.path,
          content: data.content,
          totalLines: data.totalLines || String(data.content || '').split('\n').length,
        });
      }
    } catch {
      setFileError('Dosya alınırken bağlantı hatası oluştu.');
    } finally {
      setFileLoading(false);
    }
  };

  const analyzeWithAi = async (kind: 'repo' | 'file' | 'review') => {
    if (!repoData || aiLoading) return;
    sound.click();
    setAiLoading(true);
    setAiError(null);

    const fileListPreview = repoData.files
      .slice(0, 75)
      .map((f) => `- ${f.path}`)
      .join('\n');

    let prompt = '';
    let codePayload = '';

    if (kind === 'file' && selectedFile) {
      const lineCount = selectedFile.totalLines || selectedFile.content.split('\n').length;
      prompt = `"${repoData.full_name}" reposundaki "${selectedFile.path}" dosyasını (${lineCount} satır) ÜSTÜNKÖRÜ ÖZETLEMEDEN derinlemesine analiz et! Her önemli sınıfı, fonksiyonu, state/veri yapısını, adım adım çalışma akışını, kritik noktaları ve geliştirme önerilerini kapsamlı Türkçe başlıklarla anlat. Sadece kodda/dosyada gerçekten gördüğün öğelerden bahset; olmayan dosya veya kütüphane uydurma ve analizi yarım bırakmadan tamamla.`;
      codePayload = selectedFile.content.slice(0, 12000);
    } else if (kind === 'review') {
      prompt = selectedFile
        ? `"${selectedFile.path}" dosyasını (${selectedFile.totalLines || selectedFile.content.split('\n').length} satır) detaylı incele: güçlü yanları, olası bug/güvenlik riskleri, performans ve okunabilirlik için somut iyileştirme önerilerini bölüm bölüm anlat. Sadece dosyada gerçekten bulunan yapılardan bahset ve yanıtı eksiksiz tamamla.`
        : `"${repoData.full_name}" projesinin tüm yapısını ve README bilgisini derinlemesine incele; mimari değerlendirme ve geliştirme yol haritası sun. Sadece dosya ağacında ve README'de gerçekten gördüğün teknolojileri yaz, yanıtı yarıda kesmeden tamamla.`;
      codePayload = selectedFile
        ? selectedFile.content.slice(0, 12000)
        : `Dosyalar:\n${fileListPreview}\n\nREADME:\n${repoData.readme.slice(0, 4500)}`;
    } else {
      prompt = `"${repoData.full_name}" GitHub reposunun ne işe yaradığını, uçtan uca nasıl çalıştığını, klasör/dosya mimarisini, giriş noktasını ve varsa açık olan dosyanın rolünü detaylı şekilde anlat. Sadece verilen dosya ağacında ve README'de gerçekten bulunan teknolojileri yaz (uydurma ekleme) ve tüm başlıkları eksiksiz tamamla.`;
      codePayload = [
        `Açıklama: ${repoData.description || 'Yok'}`,
        `Ana Dil: ${repoData.language || 'Belirtilmemiş'}`,
        `Dosya Ağacı:\n${fileListPreview}`,
        repoData.readme ? `README:\n${repoData.readme.slice(0, 4000)}` : '',
        selectedFile ? `Açık Dosya (${selectedFile.path}):\n${selectedFile.content.slice(0, 7500)}` : '',
      ]
        .filter(Boolean)
        .join('\n\n');
    }

    const res = await askKodHocaAI({
      messages: [{ role: 'user', content: prompt }],
      context: {
        route: 'github',
        language: profile.preferredLanguage,
        skillLevel: profile.skillLevel ?? 'baslangic',
        topic: `GitHub: ${repoData.full_name}`,
        code: codePayload,
        mode: 'github',
      },
    });

    setAiLoading(false);
    if (res.ok && res.reply) {
      sound.correct();
      setAiResult(res.reply);
      setAiModel(res.model);
    } else {
      sound.wrong();
      setAiError(
        res.detail ||
          res.error ||
          'AI analizi yapılamadı. Sağ üstten "AI Ayarları" ile kendi API anahtarını ekleyebilirsin.'
      );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 pb-24 space-y-6">
      <PageHeaderBar
        title="GitHub Senkronizasyonu & AI Kod Anlatıcı"
        subtitle="GitHub hesabını bağla, istediğin repo linkini yapıştır, çalışma mantığını ve dosyaları yapay zekaya anlattır."
        onBack={onBack}
        rightSlot={
          <button
            type="button"
            onClick={() => {
              sound.click();
              onOpenAiSettings();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 bg-[#111827] hover:bg-slate-800 text-xs font-medium text-slate-200 transition cursor-pointer"
          >
            <KeyRound className="w-3.5 h-3.5" />
            <span>{hasUserApiKey() ? 'AI Anahtarın Hazır' : 'API Key & Model Seç'}</span>
          </button>
        }
      />

      {/* TOP 2 CARDS: GitHub Account Sync + Repo Link Input */}
      <div className="grid lg:grid-cols-12 gap-5">
        {/* Card 1: GitHub Account Link */}
        <section className="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#111827] p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-indigo-300">
                <User className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-white">GitHub Hesabını Bağla</h2>
                <p className="text-xs text-slate-400">Kullanıcı adınla repolarını hemen getir.</p>
              </div>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void loadUserProfile(usernameInput);
            }}
            className="flex flex-col sm:flex-row gap-2"
          >
            <input
              type="text"
              value={usernameInput}
              onChange={(e) => setUsernameInput(e.target.value)}
              placeholder="GitHub kullanıcı adı (ör. keremberk8)"
              className="flex-1 rounded-xl border border-slate-800 bg-[#0B0F17] px-3.5 py-2 text-sm text-white placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={userLoading || !usernameInput.trim()}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium bg-indigo-600 text-white hover:bg-indigo-500 disabled:opacity-45 transition cursor-pointer shrink-0"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${userLoading ? 'animate-spin' : ''}`} />
              <span>{userLoading ? 'Yükleniyor' : 'Hesabı Getir'}</span>
            </button>
          </form>

          {userError && (
            <div className="rounded-xl border border-rose-500/40 bg-rose-950/30 px-3 py-2 text-xs text-rose-200">
              {userError}
            </div>
          )}

          {ghUser && (
            <div className="space-y-3 pt-1">
              <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-[#0B1220] p-3">
                <img
                  src={ghUser.avatar_url}
                  alt={ghUser.login}
                  className="w-12 h-12 rounded-full border border-slate-700 object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-white truncate">{ghUser.name}</span>
                    <a
                      href={ghUser.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-400 hover:text-white"
                      title="GitHub'da Aç"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <div className="text-xs text-slate-400">@{ghUser.login}</div>
                  {ghUser.bio && (
                    <p className="text-xs text-slate-300 mt-1 line-clamp-2">{ghUser.bio}</p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs text-slate-400 px-1">
                <span className="inline-flex items-center gap-1">
                  <FolderGit2 className="w-3.5 h-3.5" /> {ghUser.public_repos} Repo
                </span>
                <span className="inline-flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" /> {ghUser.followers} Takipçi
                </span>
              </div>

              <div className="max-h-56 overflow-y-auto space-y-1.5 pr-1">
                {ghUser.repos.map((r) => (
                  <button
                    key={r.full_name}
                    type="button"
                    onClick={() => void loadRepo(r.full_name)}
                    className="w-full text-left rounded-xl border border-slate-800 bg-[#0B1220]/70 hover:bg-slate-800/70 hover:border-slate-600 px-3 py-2 transition cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-white truncate">{r.name}</span>
                      <div className="flex items-center gap-2 text-[11px] text-slate-400 shrink-0">
                        {r.language && <span>{r.language}</span>}
                        <span className="inline-flex items-center gap-0.5">
                          <Star className="w-3 h-3" /> {r.stargazers_count}
                        </span>
                      </div>
                    </div>
                    {r.description && (
                      <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">{r.description}</p>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Card 2: Repo Link Paste + AI Controls */}
        <section className="lg:col-span-7 rounded-2xl border border-slate-800 bg-[#111827] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-emerald-300">
                <Github className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-white">Repo Linki Yapıştır &amp; İncele</h2>
                <p className="text-xs text-slate-400">
                  Herhangi bir açık GitHub deposunu yapıştır, AI mimarisini ve kodunu anlatsın.
                </p>
              </div>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void loadRepo(repoInput);
            }}
            className="flex flex-col sm:flex-row gap-2"
          >
            <input
              type="text"
              value={repoInput}
              onChange={(e) => setRepoInput(e.target.value)}
              placeholder="https://github.com/keremberk8/kodarena veya sahip/repo"
              className="flex-1 rounded-xl border border-slate-800 bg-[#0B0F17] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={repoLoading || !repoInput.trim()}
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-medium bg-indigo-600 text-white hover:bg-indigo-500 disabled:opacity-45 transition cursor-pointer shrink-0"
            >
              <Search className="w-3.5 h-3.5" />
              <span>{repoLoading ? 'Açılıyor...' : 'Repoyu Aç'}</span>
            </button>
          </form>

          {/* Quick sample buttons */}
          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className="text-slate-500 mr-1">Örnek:</span>
            {['keremberk8/kodarena', 'twbs/bootstrap', 'pallets/flask'].map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => void loadRepo(sample)}
                className="px-2.5 py-1 rounded-lg bg-[#0B1220] hover:bg-slate-800 border border-slate-800 text-slate-300 transition cursor-pointer"
              >
                {sample}
              </button>
            ))}
          </div>

          {repoError && (
            <div className="rounded-xl border border-rose-500/40 bg-rose-950/30 px-3.5 py-2.5 text-xs text-rose-200">
              {repoError}
            </div>
          )}

          {!repoData && !repoLoading && (
            <div className="rounded-xl border border-dashed border-slate-800 bg-[#0B1220]/60 p-6 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
              <MascotAnimator
                characterSrc="/mascot/teacher.png"
                state="idle"
                size="sm"
                showBubble={false}
              />
              <div className="space-y-1">
                <div className="text-sm font-semibold text-white">
                  Hangi projeyi birlikte inceleyelim?
                </div>
                <p className="text-xs text-slate-400">
                  Sol taraftan kendi repolarından birini seç veya yukarıya bir GitHub linki yapıştır.
                  Dosya yapısını çıkarıp çalışma mantığını sade dille açıklayacağım.
                </p>
              </div>
            </div>
          )}

          {repoData && (
            <div className="space-y-4 pt-1">
              {/* Repo Summary Strip */}
              <div className="rounded-xl border border-slate-800 bg-[#0B1220] p-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <a
                      href={repoData.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-bold text-white hover:underline truncate inline-flex items-center gap-1"
                    >
                      <span>{repoData.full_name}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                    </a>
                    {repoData.language && (
                      <span className="px-2 py-0.5 rounded-md bg-[#131C2E] border border-slate-800 text-[11px] font-medium text-slate-300">
                        {repoData.language}
                      </span>
                    )}
                  </div>
                  {repoData.description && (
                    <p className="text-xs text-slate-400 mt-1">{repoData.description}</p>
                  )}
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-300">
                  <span>★ {repoData.stargazers_count}</span>
                  <span>🍴 {repoData.forks_count}</span>
                  <span className="text-slate-500">{repoData.files.length} dosya</span>
                </div>
              </div>

              {/* AI Action Buttons */}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={aiLoading}
                  onClick={() => void analyzeWithAi('repo')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-indigo-600 text-white hover:bg-indigo-500 disabled:opacity-50 transition cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Projenin Çalışma Mantığını Detaylı Anlat</span>
                </button>

                {selectedFile && (
                  <button
                    type="button"
                    disabled={aiLoading}
                    onClick={() => void analyzeWithAi('file')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 disabled:opacity-50 transition cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-indigo-300" />
                    <span>
                      Dosyayı Derinlemesine Anlat ({selectedFile.totalLines || selectedFile.content.split('\n').length} satır)
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  disabled={aiLoading}
                  onClick={() => void analyzeWithAi('review')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 disabled:opacity-50 transition cursor-pointer"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>İnceleme &amp; Geliştirme Önerisi</span>
                </button>
              </div>
            </div>
          )}
        </section>
      </div>

      {/* REPO WORKSPACE: File Tree + File Code + AI Explanation */}
      {repoData && (
        <div className="grid lg:grid-cols-12 gap-5 items-start">
          {/* File Tree */}
          <div className="lg:col-span-4 rounded-2xl border border-slate-800 bg-[#111827] overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-800 bg-[#0B0F17] flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Dosya Ağacı ({repoData.files.length})
              </span>
              <span className="text-[11px] font-mono text-slate-500">{repoData.default_branch}</span>
            </div>
            <div className="max-h-[420px] overflow-y-auto p-2 space-y-0.5">
              {repoData.files.map((f) => {
                const active = selectedFile?.path === f.path;
                return (
                  <button
                    key={f.path}
                    type="button"
                    onClick={() => void loadFileContent(f.path)}
                    className={`w-full text-left flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-mono transition cursor-pointer ${
                      active
                        ? 'bg-indigo-600 text-white font-medium'
                        : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5 shrink-0 opacity-70" />
                    <span className="truncate">{f.path}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Code Viewer & AI Result */}
          <div className="lg:col-span-8 space-y-5">
            {/* AI Explanation Card */}
            {(aiLoading || aiResult || aiError) && (
              <div className="rounded-2xl border border-slate-800 bg-[#111827] p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <MascotAnimator
                      characterSrc="/mascot/present.png"
                      state={aiLoading ? 'thinking' : aiError ? 'error' : 'talking'}
                      size="sm"
                      showBubble={false}
                      className="scale-75 origin-bottom"
                    />
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        {aiLoading
                          ? 'Kod Hoca Repo Kodunu İnceliyor...'
                          : aiError
                          ? 'AI Bağlantısı Kurulamadı'
                          : 'AI Kod & Mimari Açıklaması'}
                      </h3>
                      {aiModel && !aiLoading && (
                        <span className="text-[11px] text-slate-400 font-mono">Model: {aiModel}</span>
                      )}
                    </div>
                  </div>
                  {aiResult && !aiLoading && (
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(aiResult).catch(() => {});
                        sound.click();
                        setCopiedAi(true);
                        window.setTimeout(() => setCopiedAi(false), 1600);
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0B1220] border border-slate-800 text-xs text-slate-300 hover:text-white cursor-pointer"
                    >
                      {copiedAi ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedAi ? 'Kopyalandı' : 'Kopyala'}</span>
                    </button>
                  )}
                </div>

                {aiError && (
                  <div className="rounded-xl border border-rose-500/40 bg-rose-950/30 p-3 text-xs text-rose-200 flex flex-wrap items-center justify-between gap-2">
                    <span>{aiError}</span>
                    <button
                      type="button"
                      onClick={onOpenAiSettings}
                      className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs cursor-pointer"
                    >
                      AI Ayarlarını Aç
                    </button>
                  </div>
                )}

                {aiResult && !aiLoading && (
                  <div className="rounded-xl border border-slate-800 bg-[#0B0F17] p-4 text-xs sm:text-sm text-slate-200 whitespace-pre-wrap leading-relaxed">
                    {aiResult}
                  </div>
                )}
              </div>
            )}

            {/* File / README Viewer */}
            <div className="rounded-2xl border border-slate-800 bg-[#111827] overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-800 bg-[#0B0F17] flex items-center justify-between">
                <span className="text-xs font-mono font-semibold text-slate-200 truncate">
                  {selectedFile
                    ? selectedFile.path
                    : repoData.readme
                    ? 'README.md (Önizleme)'
                    : 'Sol taraftan bir dosya seç'}
                </span>
                {fileLoading && <span className="text-xs text-slate-400">Yükleniyor...</span>}
              </div>

              {fileError && (
                <div className="p-4 text-xs text-rose-300">{fileError}</div>
              )}

              <pre className="p-4 text-xs font-mono text-slate-200 overflow-x-auto max-h-[460px] leading-relaxed whitespace-pre-wrap break-words">
                {selectedFile
                  ? selectedFile.content
                  : repoData.readme || 'Dosya içeriğini görmek için soldaki listeden herhangi bir dosyaya tıkla.'}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
