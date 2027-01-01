import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import { Megaphone, MessageSquare, X } from 'lucide-react';
import { AppRoute, PlayerProfile } from './types';
import { loadProfile, saveProfile } from './utils/storage';
import { AppSettings, applyAppSettingsToDom, loadAppSettings, saveAppSettings } from './utils/appSettings';
import { setActiveAiUser } from './utils/aiSettings';
import { sound } from './utils/sound';
import { adrestekiSayfa, sayfaAdresi, sekmeBasligi } from './utils/sayfaAdresi';
import { HataSiniri } from './components/HataSiniri';
import {
  AuthAccount,
  AuthSession,
  ClubChatMessage,
  ClubConfig,
  DirectMessage,
  fetchClubConfig,
  loadAuthSession,
  logoutAuthSession,
  saveAuthSession,
  socketAuth,
  syncLeaderboardScore,
} from './utils/authClient';
import { Navbar } from './components/Navbar';
import { HomeHub } from './components/HomeHub';
import { MascotCompanion } from './components/MascotCompanion';
import { PageHeaderBar } from './components/PageHeaderBar';
import { AiSettingsModal } from './components/AiSettingsModal';
import { AuthScreen } from './components/AuthScreen';
import { InviteModal } from './components/InviteModal';

const AcademyView = lazy(() =>
  import('./features/academy/AcademyView').then((m) => ({ default: m.AcademyView }))
);
const PracticeView = lazy(() =>
  import('./features/practice/PracticeView').then((m) => ({ default: m.PracticeView }))
);
const GamesHub = lazy(() =>
  import('./features/games/GamesHub').then((m) => ({ default: m.GamesHub }))
);
const BombDefusalGame = lazy(() =>
  import('./features/games/BombDefusalGame').then((m) => ({ default: m.BombDefusalGame }))
);
const RoboMazeGame = lazy(() =>
  import('./features/games/RoboMazeGame').then((m) => ({ default: m.RoboMazeGame }))
);
const LogicCircuitsGame = lazy(() =>
  import('./features/games/LogicCircuitsGame').then((m) => ({ default: m.LogicCircuitsGame }))
);
const BugHunterGame = lazy(() =>
  import('./features/games/BugHunterGame').then((m) => ({ default: m.BugHunterGame }))
);
const DataFactoryGame = lazy(() =>
  import('./features/games/DataFactoryGame').then((m) => ({ default: m.DataFactoryGame }))
);
const TowerDefenseGame = lazy(() =>
  import('./features/games/TowerDefenseGame').then((m) => ({ default: m.TowerDefenseGame }))
);
const MultiplayerArena = lazy(() =>
  import('./features/multiplayer/MultiplayerArena').then((m) => ({ default: m.MultiplayerArena }))
);
const SandboxView = lazy(() =>
  import('./features/sandbox/SandboxView').then((m) => ({ default: m.SandboxView }))
);
const WinFormsStudio = lazy(() =>
  import('./features/winforms/WinFormsStudio').then((m) => ({ default: m.WinFormsStudio }))
);
const ArduinoStudio = lazy(() =>
  import('./features/arduino/ArduinoStudio').then((m) => ({ default: m.ArduinoStudio }))
);
const GitHubStudioView = lazy(() =>
  import('./features/github/GitHubStudioView').then((m) => ({ default: m.GitHubStudioView }))
);
const ProjectAdvisorView = lazy(() =>
  import('./features/advisor/ProjectAdvisorView').then((m) => ({ default: m.ProjectAdvisorView }))
);
const LeaderboardView = lazy(() =>
  import('./features/leaderboard/LeaderboardView').then((m) => ({ default: m.LeaderboardView }))
);
const AdminPanelView = lazy(() =>
  import('./features/admin/AdminPanelView').then((m) => ({ default: m.AdminPanelView }))
);
const SettingsView = lazy(() =>
  import('./features/settings/SettingsView').then((m) => ({ default: m.SettingsView }))
);
const CommunityView = lazy(() =>
  import('./features/community/CommunityView').then((m) => ({ default: m.CommunityView }))
);
const DirectMessagesView = lazy(() =>
  import('./features/community/DirectMessagesView').then((m) => ({ default: m.DirectMessagesView }))
);

export function App() {
  const urlRoomCode = useMemo(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('room')?.trim().toUpperCase() || null;
    } catch {
      return null;
    }
  }, []);

  const [route, setRoute] = useState<AppRoute>(() => (urlRoomCode ? 'multiplayer' : adrestekiSayfa() ?? 'home'));
  const routeHistoryRef = useRef<AppRoute[]>([]);
  const [showAiSettings, setShowAiSettings] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [duelTarget, setDuelTarget] = useState<string | null>(null);
  const [dmTarget, setDmTarget] = useState<string | null>(null);
  const [unreadChatCount, setUnreadChatCount] = useState<number>(0);
  const [unreadDmCount, setUnreadDmCount] = useState<number>(0);
  const [chatToast, setChatToast] = useState<{
    id: string;
    sender: string;
    preview: string;
    isDm: boolean;
  } | null>(null);

  const invitedBy = useMemo(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('invite')?.trim() || null;
    } catch {
      return null;
    }
  }, []);

  const [authSession, setAuthSession] = useState<AuthSession | null>(() => loadAuthSession());
  const [guestMode, setGuestMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('kodarena_guest_dismissed_v1') === '1';
    } catch {
      return false;
    }
  });
  const [forceAuthScreen, setForceAuthScreen] = useState<boolean>(false);

  const [profile, setProfile] = useState<PlayerProfile>(() => {
    const loaded = loadProfile();
    sound.setEnabled(loaded.soundEnabled);
    return loaded;
  });

  const [appSettings, setAppSettings] = useState<AppSettings>(() => {
    const initial = loadAppSettings();
    applyAppSettingsToDom(initial);
    return initial;
  });

  const [clubConfig, setClubConfig] = useState<ClubConfig>({
    announcements: [],
    quests: [],
    motd: '',
    siteName: 'KODARENA',
    siteSubtitle: 'Kodlama & Kulüp Platformu',
    allowRegistration: true,
    allowGuest: true,
    maintenanceMode: false,
    maintenanceMessage: '',
    xpMultiplier: 1,
    disabledModules: [],
  });

  useEffect(() => {
    saveProfile(profile);
  }, [profile]);

  useEffect(() => {
    const onAppSettings = () => setAppSettings(loadAppSettings());
    const loadCfg = () => void fetchClubConfig().then((cfg) => setClubConfig(cfg));
    loadCfg();
    window.addEventListener('kodarena:app-settings-changed', onAppSettings);
    window.addEventListener('kodarena:club-config-changed', loadCfg);
    return () => {
      window.removeEventListener('kodarena:app-settings-changed', onAppSettings);
      window.removeEventListener('kodarena:club-config-changed', loadCfg);
    };
  }, []);

  useEffect(() => {
    const handler = () => setShowAiSettings(true);
    window.addEventListener('kodarena:open-ai-settings', handler);
    return () => window.removeEventListener('kodarena:open-ai-settings', handler);
  }, []);

  // Sync logged-in account score cleanly when profile stats change
  useEffect(() => {
    if (!authSession?.username) return;
    const timer = window.setTimeout(() => {
      void syncLeaderboardScore(profile).then((res) => {
        // Oturum bitmişse girişli görünmeye devam etme; puanlar sessizce işlenmez kalırdı.
        if (res.sessionExpired && loadAuthSession()?.token === authSession.token) handleLogout();
        if (!res.ok) return;
        if (typeof res.unlockAllMode === 'boolean' && res.unlockAllMode !== profile.unlockAllMode) {
          setProfile((prev) => ({ ...prev, unlockAllMode: Boolean(res.unlockAllMode) }));
        }
        if (res.role && res.role !== authSession.role) {
          const updatedSession: AuthSession = { ...authSession, role: res.role };
          saveAuthSession(updatedSession);
          setAuthSession(updatedSession);
        }
      });
    }, 900);
    return () => window.clearTimeout(timer);
  }, [
    authSession?.username,
    authSession?.role,
    profile.xp,
    profile.completedLessons.length,
    profile.solvedChallenges.length,
    profile.skillLevel,
    profile.streak,
    profile.avatar,
    profile.gameHighScores,
    profile.gameStars,
    profile.unlockAllMode,
  ]);

  const handleAuthenticated = (account: AuthAccount, token?: string) => {
    const nextSession: AuthSession = {
      username: account.username,
      avatar: account.avatar,
      role: account.role || 'member',
      token,
      loggedInAt: new Date().toISOString(),
    };
    const serverUnlock = account.role === 'superadmin' ? true : Boolean(account.unlockAllMode);
    saveAuthSession(nextSession);
    setAuthSession(nextSession);
    setForceAuthScreen(false);
    setGuestMode(false);
    setProfile((prev) => ({
      ...prev,
      name: account.username,
      avatar: account.avatar || prev.avatar,
      skillLevel: account.skillLevel || prev.skillLevel,
      unlockAllMode: serverUnlock,
    }));
    void syncLeaderboardScore(profile);
  };

  const handleContinueGuest = () => {
    try {
      localStorage.setItem('kodarena_guest_dismissed_v1', '1');
    } catch {
      // ignore
    }
    setGuestMode(true);
    setForceAuthScreen(false);
    setProfile((prev) => (prev.unlockAllMode ? { ...prev, unlockAllMode: false } : prev));
  };

  const handleLogout = () => {
    logoutAuthSession();
    try {
      localStorage.removeItem('kodarena_guest_dismissed_v1');
    } catch {
      // ignore
    }
    setAuthSession(null);
    setGuestMode(false);
    setForceAuthScreen(true);
  };

  const handleUpdateProfile = (updater: (p: PlayerProfile) => PlayerProfile) => {
    setProfile((prev) => {
      const next = updater(prev);
      sound.setEnabled(next.soundEnabled);
      return next;
    });
  };

  const routeRef = useRef<AppRoute>(route);
  routeRef.current = route;

  const handleNavigate = useCallback((nextRoute: AppRoute) => {
    if (nextRoute === 'community') {
      setUnreadChatCount(0);
      setChatToast((prev) => (prev && !prev.isDm ? null : prev));
    }
    if (nextRoute === 'dm') {
      setUnreadDmCount(0);
      setChatToast((prev) => (prev && prev.isDm ? null : prev));
    }
    if (nextRoute !== routeRef.current) {
      routeHistoryRef.current = [...routeHistoryRef.current.slice(-19), routeRef.current];
      try {
        window.history.pushState({ kodarenaRoute: nextRoute }, '', sayfaAdresi(nextRoute));
      } catch {
        // ignore history push errors in restricted contexts
      }
      setRoute(nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleGoBack = useCallback(() => {
    if (routeHistoryRef.current.length > 0) {
      window.history.back();
      return;
    }
    if (routeRef.current !== 'home') {
      setRoute('home');
      try {
        window.history.replaceState({ kodarenaRoute: 'home' }, '', sayfaAdresi('home'));
      } catch {
        // ignore
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const showAuthGate = forceAuthScreen || (!authSession && !guestMode);
  const isAdminUser = authSession?.role === 'superadmin' || authSession?.role === 'admin';
  const authUsername = authSession?.username ?? null;

  const authUsernameRef = useRef<string | null>(authUsername);
  authUsernameRef.current = authUsername;
  const profileNameRef = useRef<string>(profile.name);
  profileNameRef.current = profile.name;
  const soundEnabledRef = useRef<boolean>(profile.soundEnabled);
  soundEnabledRef.current = profile.soundEnabled;
  const toastTimerRef = useRef<number | null>(null);
  const showAiSettingsRef = useRef(showAiSettings);
  showAiSettingsRef.current = showAiSettings;
  const showInviteModalRef = useRef(showInviteModal);
  showInviteModalRef.current = showInviteModal;
  const forceAuthScreenRef = useRef(forceAuthScreen);
  forceAuthScreenRef.current = forceAuthScreen;
  const canDismissAuthRef = useRef(Boolean(authSession || guestMode));
  canDismissAuthRef.current = Boolean(authSession || guestMode);

  useEffect(() => {
    try {
      if (!window.history.state?.kodarenaRoute) {
        window.history.replaceState({ kodarenaRoute: routeRef.current }, '');
      }
    } catch {
      // ignore
    }
    const onPopState = (e: PopStateEvent) => {
      // Durum yoksa adres elle yazılmıştır (#mesajlar gibi).
      const typed = e.state ? null : adrestekiSayfa();
      const target = (e.state?.kodarenaRoute as AppRoute | undefined) ?? typed;
      if (target) {
        if (!typed) routeHistoryRef.current.pop();
        setRoute(target);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (routeHistoryRef.current.length > 0) {
        const prev = routeHistoryRef.current.pop() || 'home';
        setRoute(prev);
        try {
          window.history.replaceState({ kodarenaRoute: prev }, '');
        } catch {
          // ignore
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (routeRef.current !== 'home') {
        setRoute('home');
        try {
          window.history.replaceState({ kodarenaRoute: 'home' }, '', sayfaAdresi('home'));
        } catch {
          // ignore
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return;
      if (showAiSettingsRef.current) {
        e.preventDefault();
        setShowAiSettings(false);
        return;
      }
      if (showInviteModalRef.current) {
        e.preventDefault();
        setShowInviteModal(false);
        return;
      }
      if (forceAuthScreenRef.current && canDismissAuthRef.current) {
        e.preventDefault();
        setForceAuthScreen(false);
        return;
      }
      const activeEl = document.activeElement;
      if (
        activeEl instanceof HTMLCanvasElement ||
        activeEl?.closest('[data-game-canvas]') ||
        activeEl?.closest('[role="dialog"]')
      ) {
        return;
      }
      if (routeRef.current !== 'home') {
        e.preventDefault();
        handleGoBack();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleGoBack]);

  useEffect(() => {
    document.title = sekmeBasligi(route, unreadDmCount);
  }, [route, unreadDmCount]);

  useEffect(() => {
    setActiveAiUser(authUsername);
  }, [authUsername]);

  useEffect(() => {
    if (route === 'community') {
      setUnreadChatCount(0);
      setChatToast((prev) => (prev && !prev.isDm ? null : prev));
    } else if (route === 'dm') {
      setUnreadDmCount(0);
      setChatToast((prev) => (prev && prev.isDm ? null : prev));
    }
  }, [route]);

  useEffect(() => {
    if (showAuthGate) return;
    const socket = io({ transports: ['websocket', 'polling'], tryAllTransports: true, auth: socketAuth });

    const matchesCurrentUser = (candidate?: string | null) => {
      const clean = (candidate || '').trim().toLowerCase();
      if (!clean) return false;
      const myAuth = (authUsernameRef.current || '').trim().toLowerCase();
      const myProfile = (profileNameRef.current || '').trim().toLowerCase();
      return (Boolean(myAuth) && clean === myAuth) || (Boolean(myProfile) && clean === myProfile);
    };

    const handleIncomingMessage = (
      id: string,
      sender: string,
      rawMessage: string,
      hasAudio: boolean,
      audioDurationSec: number | undefined,
      isDm: boolean
    ) => {
      if (isDm && routeRef.current === 'dm') return;
      if (!isDm && routeRef.current === 'community') return;

      if (isDm) {
        setUnreadDmCount((prev) => prev + 1);
      } else {
        setUnreadChatCount((prev) => prev + 1);
      }

      if (soundEnabledRef.current) {
        sound.powerup();
      }

      const cleanText = rawMessage.trim();
      const rawPreview = cleanText
        ? cleanText
        : hasAudio
        ? `Sesli mesaj${audioDurationSec ? ` (${Math.round(audioDurationSec)}sn)` : ''}`
        : 'Yeni kod / mesaj';
      const preview = rawPreview.length > 64 ? `${rawPreview.slice(0, 64)}…` : rawPreview;

      setChatToast({ id, sender, preview, isDm });
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = window.setTimeout(() => {
        setChatToast(null);
      }, 7500);

      if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
        try {
          const notif = new Notification(
            isDm ? `@${sender} · Özel Mesaj` : `@${sender} · Kulüp Duyurusu`,
            { body: preview }
          );
          notif.onclick = () => {
            window.focus();
            if (isDm) {
              setDmTarget(sender);
              handleNavigate('dm');
            } else {
              handleNavigate('community');
            }
            notif.close();
          };
        } catch {
          // Ignore Notification errors on restricted mobile webviews
        }
      }
    };

    socket.on('club:chat:new', (msg: ClubChatMessage) => {
      if (!msg?.id) return;
      if (matchesCurrentUser(msg.author)) return;
      handleIncomingMessage(
        msg.id,
        msg.author,
        msg.message || '',
        Boolean(msg.audioData),
        msg.audioDurationSec,
        false
      );
    });

    socket.on('club:dm:new', (msg: DirectMessage) => {
      if (!msg?.id) return;
      if (matchesCurrentUser(msg.from)) return;
      if (!matchesCurrentUser(msg.to)) return;
      handleIncomingMessage(
        msg.id,
        msg.from,
        msg.message || '',
        Boolean(msg.audioData),
        msg.audioDurationSec,
        true
      );
    });

    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      socket.disconnect();
    };
  }, [showAuthGate, handleNavigate, authSession?.token]);

  if (showAuthGate) {
    return (
      <>
        <AuthScreen
          invitedBy={invitedBy}
          allowRegistration={clubConfig.allowRegistration}
          allowGuest={clubConfig.allowGuest}
          onAuthenticated={handleAuthenticated}
          onContinueGuest={handleContinueGuest}
          onOpenAiSettings={() => setShowAiSettings(true)}
        />
        <AiSettingsModal open={showAiSettings} onClose={() => setShowAiSettings(false)} />
      </>
    );
  }

  if (clubConfig.maintenanceMode && !isAdminUser) {
    return (
      <div className="min-h-screen bg-zemin text-slate-100 flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-xl border border-slate-800 bg-yuzey p-7 text-center space-y-4">
          <div className="w-11 h-11 rounded-xl bg-slate-800 border border-slate-700 text-amber-300 flex items-center justify-center mx-auto text-xl">
            🛠️
          </div>
          <h1 className="text-xl font-semibold text-white">
            {clubConfig.siteName || 'KODARENA'} Bakım Modunda
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            {clubConfig.maintenanceMessage ||
              'Platform şu anda güncelleniyor. Kısa süre sonra tekrar deneyin!'}
          </p>
          <button
            type="button"
            onClick={() => setForceAuthScreen(true)}
            className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium cursor-pointer transition-colors"
          >
            Yönetici Girişi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip">
      <button
        type="button"
        onClick={() => document.getElementById('icerik')?.focus()}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-3 focus:rounded-xl focus:bg-mercan focus:text-[#2b0f0b] focus:text-sm focus:font-bold"
      >
        İçeriğe geç
      </button>
      <Navbar
        route={route}
        onNavigate={handleNavigate}
        profile={profile}
        onUpdateProfile={handleUpdateProfile}
        onOpenAiSettings={() => setShowAiSettings(true)}
        onOpenInvite={() => setShowInviteModal(true)}
        authUsername={authSession?.username ?? null}
        authRole={authSession?.role}
        clubConfig={clubConfig}
        unreadChatCount={unreadChatCount}
        unreadDmCount={unreadDmCount}
        uiTheme={appSettings.uiMode}
        onToggleTheme={() => {
          const nextMode = appSettings.uiMode === 'dark' ? 'light' : 'dark';
          const next = { ...appSettings, uiMode: nextMode } as AppSettings;
          setAppSettings(next);
          saveAppSettings(next);
        }}
        onOpenLogin={() => setForceAuthScreen(true)}
        onLogout={handleLogout}
      />

      {chatToast && ((chatToast.isDm && route !== 'dm') || (!chatToast.isDm && route !== 'community')) && (
        <div className="fixed top-20 left-3 right-3 sm:left-auto sm:right-5 sm:w-[390px] z-50 animate-pop">
          <div
            role="button"
            tabIndex={0}
            onClick={() => {
              sound.click();
              if (chatToast.isDm) {
                setDmTarget(chatToast.sender);
                handleNavigate('dm');
              } else {
                handleNavigate('community');
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                if (chatToast.isDm) {
                  setDmTarget(chatToast.sender);
                  handleNavigate('dm');
                } else {
                  handleNavigate('community');
                }
              }
            }}
            className="w-full text-left flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl border border-slate-700 bg-yuzey hover:border-slate-600 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 text-indigo-300 flex items-center justify-center shrink-0">
                {chatToast.isDm ? <MessageSquare className="w-4 h-4" /> : <Megaphone className="w-4 h-4" />}
              </div>
              <div className="min-w-0 flex-1 text-xs">
                <div className="text-slate-100 truncate">
                  <span className="font-semibold text-white">@{chatToast.sender}:</span>{' '}
                  <span className="text-slate-300">{chatToast.preview}</span>
                </div>
                <div className="text-[11px] font-medium text-indigo-400">
                  {chatToast.isDm ? 'Özel Mesajı Aç →' : 'Duyuruyu Aç →'}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setChatToast(null);
              }}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 shrink-0 cursor-pointer"
              aria-label="Bildirimi kapat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <main id="icerik" tabIndex={-1} className="flex-1 pb-20 focus:outline-none">
        <HataSiniri key={route}>
        <Suspense
          fallback={
            <div className="min-h-[60vh] flex flex-col items-center justify-center gap-2 text-sm text-slate-400">
              <div className="w-7 h-7 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
              <span>Modül yükleniyor...</span>
            </div>
          }
        >
          {route === 'home' && (
            <HomeHub
              profile={profile}
              onNavigate={handleNavigate}
              onUpdateProfile={handleUpdateProfile}
              onOpenAiSettings={() => setShowAiSettings(true)}
              onOpenInvite={() => setShowInviteModal(true)}
              onOpenLogin={() => setForceAuthScreen(true)}
              authUsername={authSession?.username ?? null}
              authRole={authSession?.role}
            />
          )}

          {route === 'academy' && (
            <AcademyView
              profile={profile}
              onUpdateProfile={handleUpdateProfile}
              onNavigate={handleNavigate}
              onBack={handleGoBack}
            />
          )}

        {route === 'practice' && (
          <PracticeView
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onBack={handleGoBack}
          />
        )}

        {route === 'games' && (
          <GamesHub
            profile={profile}
            onNavigate={handleNavigate}
            onUpdateProfile={handleUpdateProfile}
            onBack={handleGoBack}
          />
        )}

        {route === 'winforms' && (
          <WinFormsStudio
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onBack={handleGoBack}
          />
        )}

        {route === 'arduino' && (
          <ArduinoStudio
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onBack={handleGoBack}
          />
        )}

        {route === 'github' && (
          <GitHubStudioView
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onBack={handleGoBack}
            onOpenAiSettings={() => setShowAiSettings(true)}
          />
        )}

        {route === 'advisor' && (
          <ProjectAdvisorView
            profile={profile}
            onNavigate={handleNavigate}
            onBack={handleGoBack}
            onOpenAiSettings={() => setShowAiSettings(true)}
          />
        )}

        {route === 'leaderboard' && (
          <LeaderboardView
            profile={profile}
            loggedInUsername={authSession?.username ?? null}
            onBack={handleGoBack}
            onOpenInvite={() => setShowInviteModal(true)}
            onDuelUser={(targetUsername) => {
              setDuelTarget(targetUsername);
              handleNavigate('multiplayer');
            }}
            onMessageUser={(targetUsername) => {
              setDmTarget(targetUsername);
              handleNavigate('dm');
            }}
          />
        )}

        {route === 'admin' && (
          <AdminPanelView
            currentUsername={authSession?.username || ''}
            currentRole={authSession?.role || 'member'}
            onBack={handleGoBack}
          />
        )}

        {route === 'settings' && (
          <SettingsView
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onNavigate={handleNavigate}
            onBack={handleGoBack}
            onOpenAiSettings={() => setShowAiSettings(true)}
            onOpenInvite={() => setShowInviteModal(true)}
            authUsername={authSession?.username ?? null}
            authRole={authSession?.role}
            onOpenLogin={() => setForceAuthScreen(true)}
            onLogout={handleLogout}
            onSessionToken={(token) => {
              if (!authSession) return;
              const next: AuthSession = { ...authSession, token };
              saveAuthSession(next);
              setAuthSession(next);
            }}
          />
        )}

        {route === 'community' && (
          <CommunityView
            profile={profile}
            authUsername={authSession?.username ?? null}
            authRole={authSession?.role}
            initialDmTarget={dmTarget}
            onBack={handleGoBack}
            onOpenDm={(username?: string) => {
              if (username) setDmTarget(username);
              handleNavigate('dm');
            }}
          />
        )}

        {route === 'dm' && (
          <DirectMessagesView
            profile={profile}
            authUsername={authSession?.username ?? null}
            initialDmTarget={dmTarget}
            onBack={handleGoBack}
            onOpenLogin={() => setForceAuthScreen(true)}
          />
        )}

        {/* Oyun sahneleri kendi karanlık zeminleriyle çizildi; açık temada da koyu kalır. */}
        {route.startsWith('game-') && (
          <div className="koyu-alan bg-zemin">
        {route === 'game-bomb' && (
          <BombDefusalGame
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onBack={handleGoBack}
          />
        )}

        {route === 'game-robo' && (
          <RoboMazeGame
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onBack={handleGoBack}
          />
        )}

        {route === 'game-circuits' && (
          <LogicCircuitsGame
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onBack={handleGoBack}
          />
        )}

        {route === 'game-bugs' && (
          <BugHunterGame
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onBack={handleGoBack}
          />
        )}

        {route === 'game-factory' && (
          <DataFactoryGame
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onBack={handleGoBack}
          />
        )}

        {route === 'game-tower' && (
          <TowerDefenseGame
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onBack={handleGoBack}
          />
        )}
          </div>
        )}

        {route === 'multiplayer' && (
          <div className="space-y-2">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-5">
              <PageHeaderBar
                title="Çok Oyunculu Arena"
                subtitle="Arkadaşını davet et, canlı odada yarış ya da tek başına botlara meydan oku. 5 mod var."
                onBack={handleGoBack}
                aiQuestion="Çok Oyunculu Arenadaki modlar nasıl oynanır ve başlangıç seviyesinde hangi modu seçmeliyim?"
                aiTopic="Çok Oyunculu Arena"
                rightSlot={
                  <button
                    type="button"
                    onClick={() => {
                      sound.click();
                      setShowInviteModal(true);
                    }}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Arkadaş Davet Et
                  </button>
                }
              />
            </div>
            <MultiplayerArena
              profile={profile}
              onUpdateProfile={handleUpdateProfile}
              initialRoomCode={urlRoomCode}
              duelTarget={duelTarget}
              onClearDuelTarget={() => setDuelTarget(null)}
            />
          </div>
        )}

        {route === 'sandbox' && (
          <SandboxView
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onNavigate={handleNavigate}
            onBack={handleGoBack}
          />
        )}
        </Suspense>
        </HataSiniri>
      </main>

      <AiSettingsModal open={showAiSettings} onClose={() => setShowAiSettings(false)} />

      <InviteModal
        open={showInviteModal}
        username={authSession?.username || profile.name}
        onClose={() => setShowInviteModal(false)}
      />

      {/* Kod Hoca maskotu; telefonda mesaj ve ayar formlarının üstünü kapatmaz. */}
      {appSettings.showMascot && (
        <div className={route === 'dm' || route === 'settings' ? 'hidden md:block' : undefined}>
          <MascotCompanion
          route={route}
          profile={profile}
          onUpdateProfile={handleUpdateProfile}
          onOpenAiSettings={() => setShowAiSettings(true)}
        />
        </div>
      )}
    </div>
  );
}

export default App;
