/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useEffect, useState } from 'react';
import { GameStoreProvider, useGameStore } from './store/useGameStore';
import { CharacterProfile, ScreenMode, WorldId } from './types/game';
import { soundEngine } from './audio/soundEngine';
import { ParticleCanvas } from './components/ParticleCanvas';
import { OpeningCinematic } from './components/OpeningCinematic';
import { GameShell } from './components/GameShell';
import { CrossroadsHub } from './components/CrossroadsHub';
import { DialogueModal } from './components/DialogueModal';
import { SettingsModal } from './components/SettingsModal';
import { PhilosopherLibrary } from './components/PhilosopherLibrary';
import { DebateArena } from './components/DebateArena';
import { ThoughtArchive } from './components/ThoughtArchive';
import { BeliefMap } from './components/BeliefMap';
import { QuestionEngineScreen } from './components/QuestionEngineScreen';
import { ProgressionAndAchievements } from './components/ProgressionAndAchievements';
import { World1Mirror } from './components/worlds/World1Mirror';
import { World2Library } from './components/worlds/World2Library';
import { World3Society } from './components/worlds/World3Society';
import { World4MindLab } from './components/worlds/World4MindLab';
import { World5Void } from './components/worlds/World5Void';
import { World6Machine } from './components/worlds/World6Machine';
import { World7Creation } from './components/worlds/World7Creation';

const HumanConditionApp: React.FC = () => {
  const { progress, markCinematicSeen } = useGameStore();
  const [screen, setScreen] = useState<ScreenMode>(() =>
    progress.hasSeenCinematic ? 'title' : 'cinematic'
  );
  const [activeWorld, setActiveWorld] = useState<WorldId>('crossroads');
  const [activeCharacter, setActiveCharacter] = useState<CharacterProfile | null>(null);
  const [selectedPhilosopherId, setSelectedPhilosopherId] = useState<string | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const hasSavedProgress =
    progress.insightPoints > 0 ||
    progress.completedChapters.length > 0 ||
    progress.thoughtArchive.length > 0 ||
    progress.studiedPhilosophers.length > 0;

  useEffect(() => {
    if (screen !== 'cinematic' && screen !== 'title' && progress.settings.soundEnabled) {
      soundEngine.playWorldAmbience(activeWorld);
    }
  }, [activeWorld, screen, progress.settings.soundEnabled]);

  const navigate = (nextScreen: ScreenMode, worldId?: WorldId) => {
    if (worldId) {
      setActiveWorld(worldId);
    }
    if (nextScreen !== 'library') {
      setSelectedPhilosopherId(null);
    }
    setScreen(nextScreen);
    window.scrollTo({ top: 0, behavior: progress.settings.reducedMotion ? 'auto' : 'smooth' });
  };

  const enterWorld = (worldId: WorldId) => {
    soundEngine.playCue('step');
    setActiveWorld(worldId);
    setScreen('world');
    window.scrollTo({ top: 0, behavior: progress.settings.reducedMotion ? 'auto' : 'smooth' });
  };

  const openPhilosopherProfile = (philosopherId: string) => {
    soundEngine.playCue('click');
    setSelectedPhilosopherId(philosopherId);
    setActiveWorld('library');
    setScreen('library');
    window.scrollTo({ top: 0, behavior: progress.settings.reducedMotion ? 'auto' : 'smooth' });
  };

  const handleStartJourney = () => {
    markCinematicSeen();
    soundEngine.playWorldAmbience('crossroads');
    navigate('crossroads', 'crossroads');
  };

  if (screen === 'cinematic' || screen === 'title') {
    return (
      <div className="min-h-[100dvh] bg-[#08090d] text-slate-100 relative overflow-x-hidden">
        <ParticleCanvas worldId="crossroads" reducedMotion={progress.settings.reducedMotion} />
        <OpeningCinematic
          hasProgress={hasSavedProgress}
          onStart={handleStartJourney}
          onQuickSkipToHub={handleStartJourney}
        />
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-[#08090d] text-slate-100 relative overflow-x-hidden">
      <ParticleCanvas worldId={activeWorld} reducedMotion={progress.settings.reducedMotion} />

      <GameShell
        screen={screen}
        activeWorld={activeWorld}
        onNavigate={navigate}
        onOpenSettings={() => setSettingsOpen(true)}
      >
        {screen === 'crossroads' && (
          <CrossroadsHub
            onEnterWorld={enterWorld}
            onNavigateScreen={(sc) => navigate(sc)}
            onOpenDialogue={(ch) => setActiveCharacter(ch)}
          />
        )}

        {screen === 'world' && activeWorld === 'mirror' && (
          <World1Mirror onOpenPhilosopher={openPhilosopherProfile} />
        )}

        {screen === 'world' && activeWorld === 'library' && (
          <World2Library
            onOpenLibraryCatalog={() => navigate('library', 'library')}
            onOpenDebateArena={() => navigate('debates', 'library')}
            onOpenPhilosopher={openPhilosopherProfile}
          />
        )}

        {screen === 'world' && activeWorld === 'society' && (
          <World3Society onOpenPhilosopher={openPhilosopherProfile} />
        )}

        {screen === 'world' && activeWorld === 'mindlab' && (
          <World4MindLab onOpenPhilosopher={openPhilosopherProfile} />
        )}

        {screen === 'world' && activeWorld === 'void' && (
          <World5Void onOpenPhilosopher={openPhilosopherProfile} />
        )}

        {screen === 'world' && activeWorld === 'machine' && (
          <World6Machine onOpenPhilosopher={openPhilosopherProfile} />
        )}

        {screen === 'world' && activeWorld === 'creation' && (
          <World7Creation onOpenPhilosopher={openPhilosopherProfile} />
        )}

        {screen === 'library' && (
          <PhilosopherLibrary
            key={selectedPhilosopherId || 'catalog'}
            initialPhilosopherId={selectedPhilosopherId}
            onGoToDebates={() => navigate('debates', 'library')}
          />
        )}

        {screen === 'debates' && (
          <DebateArena onOpenPhilosopher={openPhilosopherProfile} />
        )}

        {screen === 'archive' && (
          <ThoughtArchive onOpenPhilosopher={openPhilosopherProfile} />
        )}

        {screen === 'beliefmap' && <BeliefMap />}

        {screen === 'questions' && (
          <QuestionEngineScreen onOpenPhilosopher={openPhilosopherProfile} />
        )}

        {screen === 'progression' && <ProgressionAndAchievements />}
      </GameShell>

      {activeCharacter && (
        <DialogueModal
          character={activeCharacter}
          onClose={() => setActiveCharacter(null)}
        />
      )}

      {settingsOpen && <SettingsModal onClose={() => setSettingsOpen(false)} />}
    </div>
  );
};

export default function App() {
  return (
    <GameStoreProvider>
      <HumanConditionApp />
    </GameStoreProvider>
  );
}
