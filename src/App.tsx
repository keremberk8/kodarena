import React, { useEffect, useMemo, useState } from 'react';
import { AppRoute, PlayerProfile } from './types';
import { loadProfile, saveProfile } from './utils/storage';
import { AppSettings, applyAppSettingsToDom, loadAppSettings } from './utils/appSettings';
import { sound } from './utils/sound';
import {
  AuthAccount,
  AuthSession,
  loadAuthSession,
  logoutAuthSession,
  saveAuthSession,
  syncLeaderboardScore,
} from './utils/authClient';
import { Navbar } from './components/Navbar';
import { HomeHub } from './components/HomeHub';
import { MascotCompanion } from './components/MascotCompanion';
import { PageHeaderBar } from './components/PageHeaderBar';
import { AiSettingsModal } from './components/AiSettingsModal';
import { AuthScreen } from './components/AuthScreen';
import { InviteModal } from './components/InviteModal';
import { AcademyView } from './features/academy/AcademyView';
import { PracticeView } from './features/practice/PracticeView';
import { GamesHub } from './features/games/GamesHub';
import { BombDefusalGame } from './features/games/BombDefusalGame';
import { RoboMazeGame } from './features/games/RoboMazeGame';
import { LogicCircuitsGame } from './features/games/LogicCircuitsGame';
import { BugHunterGame } from './features/games/BugHunterGame';
import { DataFactoryGame } from './features/games/DataFactoryGame';
import { TowerDefenseGame } from './features/games/TowerDefenseGame';
import { MultiplayerArena } from './features/multiplayer/MultiplayerArena';
import { SandboxView } from './features/sandbox/SandboxView';
import { WinFormsStudio } from './features/winforms/WinFormsStudio';
import { ArduinoStudio } from './features/arduino/ArduinoStudio';
import { GitHubStudioView } from './features/github/GitHubStudioView';
import { ProjectAdvisorView } from './features/advisor/ProjectAdvisorView';
import { LeaderboardView } from './features/leaderboard/LeaderboardView';
import { AdminPanelView } from './features/admin/AdminPanelView';
import { SettingsView } from './features/settings/SettingsView';

export function App() {
  const [route, setRoute] = useState<AppRoute>('home');
  const [, setRouteHistory] = useState<AppRoute[]>([]);
  const [showAiSettings, setShowAiSettings] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);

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

  useEffect(() => {
    saveProfile(profile);
  }, [profile]);

  useEffect(() => {
    const onAppSettings = () => setAppSettings(loadAppSettings());
    window.addEventListener('kodarena:app-settings-changed', onAppSettings);
    return () => window.removeEventListener('kodarena:app-settings-changed', onAppSettings);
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
      void syncLeaderboardScore(authSession.username, profile);
    }, 900);
    return () => window.clearTimeout(timer);
  }, [
    authSession?.username,
    profile.xp,
    profile.completedLessons.length,
    profile.solvedChallenges.length,
    profile.skillLevel,
    profile.streak,
    profile.avatar,
    profile.gameHighScores,
    profile.gameStars,
  ]);

  const handleAuthenticated = (account: AuthAccount, token?: string) => {
    const nextSession: AuthSession = {
      username: account.username,
      avatar: account.avatar,
      role: account.role || 'member',
      token,
      loggedInAt: new Date().toISOString(),
    };
    saveAuthSession(nextSession);
    setAuthSession(nextSession);
    setForceAuthScreen(false);
    setGuestMode(false);
    setProfile((prev) => ({
      ...prev,
      name: account.username,
      avatar: account.avatar || prev.avatar,
      skillLevel: account.skillLevel || prev.skillLevel,
    }));
    void syncLeaderboardScore(account.username, profile);
  };

  const handleContinueGuest = () => {
    try {
      localStorage.setItem('kodarena_guest_dismissed_v1', '1');
    } catch {
      // ignore
    }
    setGuestMode(true);
    setForceAuthScreen(false);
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

  const handleNavigate = (nextRoute: AppRoute) => {
    if (nextRoute !== route) {
      setRouteHistory((prev) => [...prev.slice(-19), route]);
      setRoute(nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setRouteHistory((prev) => {
      if (prev.length === 0) {
        setRoute('home');
        return [];
      }
      const nextPrev = [...prev];
      const target = nextPrev.pop() || 'home';
      setRoute(target);
      return nextPrev;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showAuthGate = forceAuthScreen || (!authSession && !guestMode);

  if (showAuthGate) {
    return (
      <>
        <AuthScreen
          invitedBy={invitedBy}
          onAuthenticated={handleAuthenticated}
          onContinueGuest={handleContinueGuest}
          onOpenAiSettings={() => setShowAiSettings(true)}
        />
        <AiSettingsModal open={showAiSettings} onClose={() => setShowAiSettings(false)} />
      </>
    );
  }

  return (
    <div
      className={`min-h-screen flex flex-col text-slate-100 ${
        appSettings.themeTone === 'midnight' ? 'bg-[#0B1220]' : 'bg-transparent'
      }`}
    >
      <Navbar
        route={route}
        onNavigate={handleNavigate}
        profile={profile}
        onUpdateProfile={handleUpdateProfile}
        onOpenAiSettings={() => setShowAiSettings(true)}
        onOpenInvite={() => setShowInviteModal(true)}
        authUsername={authSession?.username ?? null}
        authRole={authSession?.role}
        onOpenLogin={() => setForceAuthScreen(true)}
        onLogout={handleLogout}
      />

      <main className="flex-1">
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
            onBack={handleBack}
          />
        )}

        {route === 'practice' && (
          <PracticeView
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onBack={handleBack}
          />
        )}

        {route === 'games' && (
          <GamesHub
            profile={profile}
            onNavigate={handleNavigate}
            onUpdateProfile={handleUpdateProfile}
            onBack={handleBack}
          />
        )}

        {route === 'winforms' && (
          <WinFormsStudio
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onBack={handleBack}
          />
        )}

        {route === 'arduino' && (
          <ArduinoStudio
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onBack={handleBack}
          />
        )}

        {route === 'github' && (
          <GitHubStudioView
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onBack={handleBack}
            onOpenAiSettings={() => setShowAiSettings(true)}
          />
        )}

        {route === 'advisor' && (
          <ProjectAdvisorView
            profile={profile}
            onNavigate={handleNavigate}
            onBack={handleBack}
            onOpenAiSettings={() => setShowAiSettings(true)}
          />
        )}

        {route === 'leaderboard' && (
          <LeaderboardView
            profile={profile}
            loggedInUsername={authSession?.username ?? null}
            onBack={handleBack}
            onOpenInvite={() => setShowInviteModal(true)}
          />
        )}

        {route === 'admin' && (
          <AdminPanelView
            currentUsername={authSession?.username || ''}
            currentRole={authSession?.role || 'member'}
            onBack={handleBack}
          />
        )}

        {route === 'settings' && (
          <SettingsView
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onNavigate={handleNavigate}
            onBack={handleBack}
            onOpenAiSettings={() => setShowAiSettings(true)}
            onOpenInvite={() => setShowInviteModal(true)}
            authUsername={authSession?.username ?? null}
            authRole={authSession?.role}
            onOpenLogin={() => setForceAuthScreen(true)}
            onLogout={handleLogout}
          />
        )}

        {route === 'game-bomb' && (
          <BombDefusalGame
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onBack={handleBack}
          />
        )}

        {route === 'game-robo' && (
          <RoboMazeGame
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onBack={handleBack}
          />
        )}

        {route === 'game-circuits' && (
          <LogicCircuitsGame
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onBack={handleBack}
          />
        )}

        {route === 'game-bugs' && (
          <BugHunterGame
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onBack={handleBack}
          />
        )}

        {route === 'game-factory' && (
          <DataFactoryGame
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onBack={handleBack}
          />
        )}

        {route === 'game-tower' && (
          <TowerDefenseGame
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onBack={handleBack}
          />
        )}

        {route === 'multiplayer' && (
          <div className="space-y-2">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-5">
              <PageHeaderBar
                title="Çok Oyunculu Kod Arenası"
                subtitle="Arkadaşını davet et, canlı odada yarış veya tek başına botlara meydan oku"
                onBack={handleBack}
                aiQuestion="Çok Oyunculu Arenadaki modlar nasıl oynanır ve başlangıç seviyesinde hangi modu seçmeliyim?"
                aiTopic="Çok Oyunculu Arena"
                rightSlot={
                  <button
                    type="button"
                    onClick={() => {
                      sound.click();
                      setShowInviteModal(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition cursor-pointer"
                  >
                    Arkadaş Davet Et
                  </button>
                }
              />
            </div>
            <MultiplayerArena profile={profile} onUpdateProfile={handleUpdateProfile} />
          </div>
        )}

        {route === 'sandbox' && (
          <SandboxView
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onBack={handleBack}
          />
        )}
      </main>

      <AiSettingsModal open={showAiSettings} onClose={() => setShowAiSettings(false)} />

      <InviteModal
        open={showInviteModal}
        username={authSession?.username || profile.name}
        onClose={() => setShowInviteModal(false)}
      />

      {/* Global Interactive Kod Hoca Mascot & AI Mentor */}
      {appSettings.showMascot && (
        <MascotCompanion
          route={route}
          profile={profile}
          onUpdateProfile={handleUpdateProfile}
        />
      )}
    </div>
  );
}

export default App;
