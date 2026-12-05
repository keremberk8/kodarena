import React, { useEffect, useState } from 'react';
import { AppRoute, PlayerProfile } from './types';
import { loadProfile, saveProfile } from './utils/storage';
import { sound } from './utils/sound';
import { Navbar } from './components/Navbar';
import { HomeHub } from './components/HomeHub';
import { MascotCompanion } from './components/MascotCompanion';
import { PageHeaderBar } from './components/PageHeaderBar';
import { AiSettingsModal } from './components/AiSettingsModal';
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

export function App() {
  const [route, setRoute] = useState<AppRoute>('home');
  const [, setRouteHistory] = useState<AppRoute[]>([]);
  const [showAiSettings, setShowAiSettings] = useState(false);
  const [profile, setProfile] = useState<PlayerProfile>(() => {
    const loaded = loadProfile();
    sound.setEnabled(loaded.soundEnabled);
    return loaded;
  });

  useEffect(() => {
    saveProfile(profile);
  }, [profile]);

  useEffect(() => {
    const handler = () => setShowAiSettings(true);
    window.addEventListener('kodarena:open-ai-settings', handler);
    return () => window.removeEventListener('kodarena:open-ai-settings', handler);
  }, []);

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

  return (
    <div className="min-h-screen flex flex-col bg-[#09090B] text-zinc-100">
      <Navbar
        route={route}
        onNavigate={handleNavigate}
        profile={profile}
        onUpdateProfile={handleUpdateProfile}
        onOpenAiSettings={() => setShowAiSettings(true)}
      />

      <main className="flex-1">
        {route === 'home' && (
          <HomeHub
            profile={profile}
            onNavigate={handleNavigate}
            onUpdateProfile={handleUpdateProfile}
            onOpenAiSettings={() => setShowAiSettings(true)}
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
                subtitle="Okul Wi-Fi ağı üzerinden arkadaşlarınla veya tek başına botlara karşı yarış"
                onBack={handleBack}
                aiQuestion="Çok Oyunculu Arenadaki modlar nasıl oynanır ve başlangıç seviyesinde hangi modu seçmeliyim?"
                aiTopic="Çok Oyunculu Arena"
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

      {/* Global Interactive Kod Hoca Mascot & AI Mentor */}
      <MascotCompanion
        route={route}
        profile={profile}
        onUpdateProfile={handleUpdateProfile}
      />
    </div>
  );
}

export default App;
