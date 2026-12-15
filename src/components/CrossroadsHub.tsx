import React, { useState } from 'react';
import { WORLDS, SYMBOLIC_OBJECTS } from '../data/mystery';
import { CHARACTERS } from '../data/characters';
import { CharacterProfile, ScreenMode, SymbolicObject, WorldId } from '../types/game';
import { useGameStore } from '../store/useGameStore';
import { soundEngine } from '../audio/soundEngine';

interface CrossroadsHubProps {
  onEnterWorld: (worldId: WorldId) => void;
  onNavigateScreen: (screen: ScreenMode) => void;
  onOpenDialogue: (character: CharacterProfile) => void;
}

export const CrossroadsHub: React.FC<CrossroadsHubProps> = ({
  onEnterWorld,
  onNavigateScreen,
  onOpenDialogue,
}) => {
  const { progress, inspectSymbol } = useGameStore();
  const [selectedSymbol, setSelectedSymbol] = useState<SymbolicObject | null>(null);

  const inspectedCount = progress.inspectedSymbols.length;
  const completedWorldCount = WORLDS.filter((w) =>
    progress.completedChapters.some((ch) => ch.startsWith(w.id))
  ).length;

  const handleInspect = (sym: SymbolicObject) => {
    inspectSymbol(sym.id, sym.clueUnlockedId);
    setSelectedSymbol(sym);
  };

  return (
    <div className="space-y-10">
      {/* Hero Sanctuary Overview & Interactive SVG Crossroads Map */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-4">
          <p className="text-xs tracking-[0.18em] uppercase text-violet-300/80">
            Central Hub · The Crossroads
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-slate-100 leading-tight [text-wrap:balance]">
            Seven doors stand before you. None asks for blind faith.
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Every world illuminates one facet of the central mystery: why human knowledge, psychology, society, science, machines, and meaning belong to a single universe.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => {
                soundEngine.playCue('click');
                onNavigateScreen('questions');
              }}
              className="min-h-[44px] px-5 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium transition-colors cursor-pointer"
            >
              Open Question Engine
            </button>
            <button
              onClick={() => {
                soundEngine.playCue('click');
                onNavigateScreen('debates');
              }}
              className="min-h-[44px] px-5 py-2.5 rounded-lg border border-slate-700 hover:border-slate-500 text-slate-200 text-sm transition-colors cursor-pointer"
            >
              Enter Debate Arena
            </button>
          </div>

          <div className="pt-2 text-xs text-slate-400 flex flex-wrap items-center gap-2 tabular-nums">
            <span>{completedWorldCount}/7 Worlds Completed</span>
            <span aria-hidden="true">·</span>
            <span>{progress.studiedPhilosophers.length}/94 Philosophers Studied</span>
            <span aria-hidden="true">·</span>
            <span>{inspectedCount}/10 Symbols Examined</span>
            <span aria-hidden="true">·</span>
            <span>{progress.discoveredClues.length} Clues Found</span>
          </div>
        </div>

        {/* Interactive Crossroads SVG Map connecting all 7 Entrances */}
        <div className="lg:col-span-7 bg-[#0d1018] border border-slate-800/80 rounded-xl p-4 sm:p-6">
          <svg
            viewBox="0 0 520 340"
            className="w-full h-auto max-h-[340px]"
            role="img"
            aria-label="Interactive map of The Crossroads connecting the seven worlds"
          >
            {/* Concentric rings */}
            <circle cx="260" cy="170" r="126" fill="none" stroke="#1E293B" strokeWidth="1" />
            <circle cx="260" cy="170" r="76" fill="none" stroke="#1E293B" strokeDasharray="3 4" strokeWidth="1" />

            {/* Cross-world connection arcs showing hidden dependencies */}
            <path d="M 150 92 Q 260 65 370 92" fill="none" stroke="#8B5CF6" strokeOpacity={progress.crossWorldFlags.mirrorBiasSolved ? 0.65 : 0.18} strokeWidth="1.2" />
            <path d="M 118 190 Q 260 220 402 190" fill="none" stroke="#38BDF8" strokeOpacity={progress.crossWorldFlags.mindlabNeuroClue ? 0.65 : 0.18} strokeWidth="1.2" />

            {WORLDS.map((w, idx) => {
              const angle = (idx * Math.PI * 2) / 7 - Math.PI / 2;
              const radius = 122;
              const x = 260 + Math.cos(angle) * radius;
              const y = 170 + Math.sin(angle) * radius;
              const hasCompleted = progress.completedChapters.some((ch) => ch.startsWith(w.id));

              return (
                <g
                  key={w.id}
                  onClick={() => {
                    soundEngine.playCue('step');
                    onEnterWorld(w.id);
                  }}
                  className="cursor-pointer group"
                >
                  <line
                    x1="260"
                    y1="170"
                    x2={x}
                    y2={y}
                    stroke={hasCompleted ? w.accentHex : '#334155'}
                    strokeWidth={hasCompleted ? 1.8 : 1}
                    strokeOpacity="0.65"
                  />
                  <circle
                    cx={x}
                    cy={y}
                    r="21"
                    fill="#111521"
                    stroke={w.accentHex}
                    strokeWidth={hasCompleted ? 2.2 : 1.2}
                    className="transition-transform duration-200 group-hover:scale-110"
                    style={{ transformOrigin: `${x}px ${y}px` }}
                  />
                  <text
                    x={x}
                    y={y + 4}
                    textAnchor="middle"
                    fill="#E2E8F0"
                    fontSize="11"
                    fontWeight="600"
                  >
                    {idx + 1}
                  </text>
                  <text
                    x={x}
                    y={y + (y < 170 ? -29 : 34)}
                    textAnchor="middle"
                    fill="#CBD5E1"
                    fontSize="10.5"
                    fontWeight="500"
                  >
                    {w.name.replace('The ', '')}
                  </text>
                </g>
              );
            })}

            {/* Center Sanctuary Node */}
            <circle cx="260" cy="170" r="28" fill="#0F131E" stroke="#CBD5E1" strokeWidth="1.4" />
            <text x="260" y="167" textAnchor="middle" fill="#F8FAFC" fontSize="9.5" fontWeight="600">
              CROSSROADS
            </text>
            <text x="260" y="180" textAnchor="middle" fill="#94A3B8" fontSize="8">
              Stage {progress.stage}/5
            </text>
          </svg>
        </div>
      </section>

      {/* Seven World Entrances Grid */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between border-b border-slate-800/80 pb-2">
          <h2 className="font-display text-2xl font-semibold text-slate-100">
            The Seven Great Worlds
          </h2>
          <span className="text-xs text-slate-400">Select any corridor to explore</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {WORLDS.map((world) => {
            const chapterDone = progress.completedChapters.some((ch) => ch.startsWith(world.id));
            return (
              <button
                key={world.id}
                onClick={() => {
                  soundEngine.playCue('step');
                  onEnterWorld(world.id);
                }}
                className="text-left p-5 rounded-xl bg-[#0e111a] border border-slate-800/90 hover:border-violet-500/50 transition-colors flex flex-col justify-between gap-4 cursor-pointer"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>{world.numberLabel}</span>
                    <span>{chapterDone ? 'Chapter Complete' : 'Open to Explore'}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-slate-100">
                    {world.name}
                  </h3>
                  <p className="text-xs text-violet-300/90">{world.subtitle}</p>
                  <p className="text-sm text-slate-300 leading-relaxed line-clamp-3">
                    {world.environmentDesc}
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-800/70 flex items-center justify-between text-xs text-slate-400">
                  <span className="truncate max-w-[200px]">{world.domain}</span>
                  <span className="text-violet-300 font-medium shrink-0">Enter →</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Six Original Characters */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between border-b border-slate-800/80 pb-2">
          <h2 className="font-display text-2xl font-semibold text-slate-100">
            Voices at the Crossroads
          </h2>
          <span className="text-xs text-slate-400">Each carries a perspective—and a piece of the mystery</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CHARACTERS.map((char) => {
            const affinity = progress.characterAffinity[char.id] || 0;
            const talked = progress.completedCharacters.includes(char.id);
            return (
              <button
                key={char.id}
                onClick={() => {
                  soundEngine.playCue('click');
                  onOpenDialogue(char);
                }}
                className="text-left p-4 rounded-xl bg-[#0d1018] border border-slate-800/90 hover:border-slate-600 transition-colors space-y-2 cursor-pointer"
              >
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span style={{ color: char.accentColor }} className="font-medium">
                    {char.title}
                  </span>
                  <span className="tabular-nums">
                    {talked ? `Conversed · Trust ${affinity}` : 'New Dialogue'}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-slate-100">{char.name}</h3>
                <p className="text-xs text-slate-400">{char.epithet}</p>
                <p className="text-sm text-slate-300 leading-relaxed line-clamp-2">
                  {char.personality}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Symbolic Environmental Design (All 10 Interactable Meaningful Symbols) */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between border-b border-slate-800/80 pb-2">
          <h2 className="font-display text-2xl font-semibold text-slate-100">
            Symbolic Artifacts
          </h2>
          <span className="text-xs text-slate-400">
            Every object exists for a narrative or philosophical reason
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {SYMBOLIC_OBJECTS.map((sym) => {
            const inspected = progress.inspectedSymbols.includes(sym.id);
            const active = selectedSymbol?.id === sym.id;
            return (
              <button
                key={sym.id}
                onClick={() => handleInspect(sym)}
                className={`min-h-[68px] p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-violet-500/15 border-violet-400/70'
                    : inspected
                    ? 'bg-[#101420] border-slate-700/80 hover:border-slate-500'
                    : 'bg-[#0b0d14] border-slate-800/80 hover:border-violet-500/40'
                }`}
              >
                <div className="text-xs font-medium text-slate-200">{sym.symbol}</div>
                <div className="text-[11px] text-slate-400 mt-0.5">{sym.represents}</div>
              </button>
            );
          })}
        </div>

        {selectedSymbol && (
          <div className="p-5 rounded-xl bg-[#10131d] border border-violet-500/30 space-y-2">
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-display text-xl font-semibold text-slate-100">
                {selectedSymbol.title}
              </h3>
              <span className="text-xs text-violet-300">{selectedSymbol.symbol} = {selectedSymbol.represents}</span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              {selectedSymbol.observationText}
            </p>
            <p className="text-sm text-violet-200 italic pt-1">
              Question: {selectedSymbol.deeperQuestion}
            </p>
          </div>
        )}
      </section>
    </div>
  );
};
