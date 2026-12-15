import React from 'react';
import { CHAPTERS } from '../../data/chapters';
import { ChapterEngine } from '../ChapterEngine';
import { useGameStore } from '../../store/useGameStore';
import { soundEngine } from '../../audio/soundEngine';

interface World2LibraryProps {
  onOpenLibraryCatalog: () => void;
  onOpenDebateArena: () => void;
  onOpenPhilosopher: (id: string) => void;
}

export const World2Library: React.FC<World2LibraryProps> = ({
  onOpenLibraryCatalog,
  onOpenDebateArena,
  onOpenPhilosopher,
}) => {
  const { progress, setCrossWorldFlag } = useGameStore();
  const libraryChapters = CHAPTERS.filter((c) => c.worldId === 'library');

  const handleOpenCatalog = () => {
    soundEngine.playCue('step');
    setCrossWorldFlag('libraryInterpretationUnlocked', true);
    onOpenLibraryCatalog();
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2 border-b border-slate-800 pb-4">
        <p className="text-xs uppercase tracking-[0.18em] text-violet-300/80">
          World II · Philosophy &amp; The History of Human Thought
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-slate-100">
          The Library of Existence
        </h1>
        <p className="text-sm text-slate-300 max-w-2xl">
          Vast vaulted reading halls preserving 94 global philosophers, chronological timelines, Beginner-to-Advanced tracks, side-by-side Comparisons, and the Debate Arena.
        </p>
      </div>

      {/* Main Library Portals */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={handleOpenCatalog}
          className="text-left p-5 rounded-xl bg-[#0e111a] border border-violet-500/40 hover:border-violet-400 transition-colors space-y-2 cursor-pointer"
        >
          <div className="text-xs text-violet-300">94 Complete Profiles</div>
          <h2 className="font-display text-xl font-semibold text-slate-100">
            Philosopher Database &amp; Timeline
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            Explore Greek, Stoic, Existential, Literary, Modern, Political, Indian, East Asian, and African traditions in 3 difficulty depths.
          </p>
          <div className="text-xs text-violet-300 pt-1">
            Studied: {progress.studiedPhilosophers.length} / 94 →
          </div>
        </button>

        <button
          onClick={() => {
            soundEngine.playCue('step');
            setCrossWorldFlag('libraryInterpretationUnlocked', true);
            onOpenLibraryCatalog();
          }}
          className="text-left p-5 rounded-xl bg-[#0e111a] border border-slate-800 hover:border-blue-400 transition-colors space-y-2 cursor-pointer"
        >
          <div className="text-xs text-blue-300">Cross-Tradition Synthesis</div>
          <h2 className="font-display text-xl font-semibold text-slate-100">
            Philosopher Comparison Room
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            Compare Nietzsche vs. Camus, Plato vs. Aristotle, Hobbes vs. Rousseau, Confucius vs. Machiavelli, or any two thinkers side by side.
          </p>
          <div className="text-xs text-blue-300 pt-1">Compare Thinkers →</div>
        </button>

        <button
          onClick={() => {
            soundEngine.playCue('step');
            setCrossWorldFlag('libraryInterpretationUnlocked', true);
            onOpenDebateArena();
          }}
          className="text-left p-5 rounded-xl bg-[#0e111a] border border-slate-800 hover:border-violet-400 transition-colors space-y-2 cursor-pointer"
        >
          <div className="text-xs text-violet-300">Educational Reconstructions</div>
          <h2 className="font-display text-xl font-semibold text-slate-100">
            Debate Chamber
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            Examine competing positions, expose hidden assumptions, catch logical fallacies, and defend or revise your thesis.
          </p>
          <div className="text-xs text-violet-300 pt-1">
            Completed: {progress.completedDebates.length} Debates →
          </div>
        </button>
      </div>

      {/* World 2 Chapter */}
      <ChapterEngine chapters={libraryChapters} onOpenPhilosopher={onOpenPhilosopher} />
    </div>
  );
};
