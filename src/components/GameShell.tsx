import React from 'react';
import { Volume2, VolumeX, Settings, Compass, BookOpen, Archive, GitBranch, Award } from 'lucide-react';
import { ScreenMode, WorldId } from '../types/game';
import { useGameStore } from '../store/useGameStore';
import { soundEngine } from '../audio/soundEngine';

interface GameShellProps {
  screen: ScreenMode;
  activeWorld: WorldId;
  onNavigate: (screen: ScreenMode, worldId?: WorldId) => void;
  onOpenSettings: () => void;
  children: React.ReactNode;
}

const STAGE_NAMES: Record<number, string> = {
  1: 'Observation',
  2: 'Questioning',
  3: 'Analysis',
  4: 'Challenge',
  5: 'The Unknown',
};

export const GameShell: React.FC<GameShellProps> = ({
  screen,
  activeWorld,
  onNavigate,
  onOpenSettings,
  children,
}) => {
  const { progress, updateSettings } = useGameStore();
  const unresolvedCount = progress.contradictions.filter((c) => !c.resolved).length;

  return (
    <div className="relative z-10 min-h-[100dvh] flex flex-col">
      {/* Top Bar Contract: Brand — Concise Nav Links — Action Controls */}
      <header className="sticky top-0 z-30 bg-[#08090d]/90 border-b border-slate-800/80 px-4 sm:px-6 h-14 flex items-center justify-between gap-4 sm:gap-8">
        <button
          onClick={() => {
            soundEngine.playCue('click');
            onNavigate('crossroads', 'crossroads');
          }}
          className="font-display text-base sm:text-lg font-semibold tracking-wide text-slate-100 hover:text-violet-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          THE HUMAN CONDITION
        </button>

        <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
          <button
            onClick={() => {
              soundEngine.playCue('click');
              onNavigate('crossroads', 'crossroads');
            }}
            className={`whitespace-nowrap shrink-0 hover:text-white transition-colors cursor-pointer ${
              screen === 'crossroads' ? 'text-violet-300 font-medium' : ''
            }`}
          >
            Crossroads
          </button>
          <button
            onClick={() => {
              soundEngine.playCue('click');
              onNavigate('library', 'library');
            }}
            className={`whitespace-nowrap shrink-0 hover:text-white transition-colors cursor-pointer ${
              screen === 'library' ? 'text-violet-300 font-medium' : ''
            }`}
          >
            Library
          </button>
          <button
            onClick={() => {
              soundEngine.playCue('click');
              onNavigate('debates', 'library');
            }}
            className={`whitespace-nowrap shrink-0 hover:text-white transition-colors cursor-pointer ${
              screen === 'debates' ? 'text-violet-300 font-medium' : ''
            }`}
          >
            Debates
          </button>
          <button
            onClick={() => {
              soundEngine.playCue('click');
              onNavigate('archive');
            }}
            className={`whitespace-nowrap shrink-0 hover:text-white transition-colors cursor-pointer ${
              screen === 'archive' ? 'text-violet-300 font-medium' : ''
            }`}
          >
            Thought Archive
          </button>
          <button
            onClick={() => {
              soundEngine.playCue('click');
              onNavigate('beliefmap');
            }}
            className={`whitespace-nowrap shrink-0 hover:text-white transition-colors cursor-pointer ${
              screen === 'beliefmap' ? 'text-violet-300 font-medium' : ''
            }`}
          >
            Belief Map{unresolvedCount > 0 ? ` (${unresolvedCount})` : ''}
          </button>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            onClick={() => {
              soundEngine.playCue('click');
              onNavigate('progression');
            }}
            className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-slate-800 hover:border-slate-700 text-xs text-slate-300 tabular-nums whitespace-nowrap shrink-0 cursor-pointer"
            title="View Learning Progression & Achievements"
          >
            <span>Stage {progress.stage}: {STAGE_NAMES[progress.stage]}</span>
            <span aria-hidden="true">·</span>
            <span>{progress.insightPoints} Insight</span>
          </button>

          <button
            onClick={() => updateSettings({ soundEnabled: !progress.settings.soundEnabled })}
            aria-label={progress.settings.soundEnabled ? 'Mute sound' : 'Enable sound'}
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-md border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            {progress.settings.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            onClick={() => {
              soundEngine.playCue('click');
              onOpenSettings();
            }}
            aria-label="Open Settings"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-md border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Playfield */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 pb-24 md:pb-10">
        {screen === 'world' && activeWorld !== 'crossroads' && (
          <div className="mb-4 flex items-center justify-between gap-4">
            <button
              onClick={() => {
                soundEngine.playCue('click');
                onNavigate('crossroads', 'crossroads');
              }}
              className="min-h-[40px] inline-flex items-center gap-2 text-xs sm:text-sm text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <span aria-hidden="true">←</span> Return to The Crossroads
            </button>
            <button
              onClick={() => {
                soundEngine.playCue('click');
                onNavigate('questions');
              }}
              className="min-h-[40px] px-3 py-1.5 rounded-md border border-violet-500/40 bg-violet-500/10 hover:bg-violet-500/20 text-xs text-violet-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              Question Engine
            </button>
          </div>
        )}
        {children}
      </main>

      {/* Mobile Bottom Thumb Navigation (<= 15% mobile height, >= 44px touch targets) */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#0b0d14]/95 border-t border-slate-800/90 px-1 py-1 grid grid-cols-5 gap-1"
      >
        <button
          onClick={() => {
            soundEngine.playCue('click');
            onNavigate('crossroads', 'crossroads');
          }}
          className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded text-[11px] cursor-pointer ${
            screen === 'crossroads' ? 'text-violet-300 bg-violet-500/10' : 'text-slate-400'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>Hub</span>
        </button>
        <button
          onClick={() => {
            soundEngine.playCue('click');
            onNavigate('library', 'library');
          }}
          className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded text-[11px] cursor-pointer ${
            screen === 'library' || screen === 'debates' ? 'text-violet-300 bg-violet-500/10' : 'text-slate-400'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Library</span>
        </button>
        <button
          onClick={() => {
            soundEngine.playCue('click');
            onNavigate('archive');
          }}
          className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded text-[11px] cursor-pointer ${
            screen === 'archive' ? 'text-violet-300 bg-violet-500/10' : 'text-slate-400'
          }`}
        >
          <Archive className="w-4 h-4" />
          <span>Archive</span>
        </button>
        <button
          onClick={() => {
            soundEngine.playCue('click');
            onNavigate('beliefmap');
          }}
          className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded text-[11px] cursor-pointer ${
            screen === 'beliefmap' ? 'text-violet-300 bg-violet-500/10' : 'text-slate-400'
          }`}
        >
          <GitBranch className="w-4 h-4" />
          <span>Beliefs{unresolvedCount > 0 ? ` (${unresolvedCount})` : ''}</span>
        </button>
        <button
          onClick={() => {
            soundEngine.playCue('click');
            onNavigate('progression');
          }}
          className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded text-[11px] cursor-pointer ${
            screen === 'progression' ? 'text-violet-300 bg-violet-500/10' : 'text-slate-400'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Stage {progress.stage}</span>
        </button>
      </nav>
    </div>
  );
};
