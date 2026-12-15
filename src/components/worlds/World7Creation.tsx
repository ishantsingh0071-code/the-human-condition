import React, { useMemo, useState } from 'react';
import { CHAPTERS } from '../../data/chapters';
import { MYSTERY_ENDINGS, WORLDS } from '../../data/mystery';
import { ChapterEngine } from '../ChapterEngine';
import { useGameStore } from '../../store/useGameStore';
import { soundEngine } from '../../audio/soundEngine';

interface World7CreationProps {
  onOpenPhilosopher: (id: string) => void;
}

export const World7Creation: React.FC<World7CreationProps> = ({ onOpenPhilosopher }) => {
  const { progress, setPersonalPhilosophy, addUnresolvedQuestion } = useGameStore();
  const [tab, setTab] = useState<'synthesis' | 'chapters'>('synthesis');

  const [psychInsight, setPsychInsight] = useState('');
  const [philInsight, setPhilInsight] = useState('');
  const [societyInsight, setSocietyInsight] = useState('');
  const [scienceTechInsight, setScienceTechInsight] = useState('');
  const [purposeDraft, setPurposeDraft] = useState(progress.personalPhilosophyDraft || '');
  const [selectedEndingPreview, setSelectedEndingPreview] = useState<string | null>(
    progress.endingReachedId
  );
  const [pinnedQuestions, setPinnedQuestions] = useState<string[]>([]);

  const creationChapters = CHAPTERS.filter((c) => c.worldId === 'creation');

  // Determine resonant ending without judging player morality
  const computedEnding = useMemo(() => {
    const clueRich = progress.discoveredClues.length >= 6 || progress.completedChapters.length >= 4;
    const empiricCount = progress.beliefNodes.filter((n) => n.axis === 'empiricism' || n.axis === 'security').length;
    const freedomCount = progress.beliefNodes.filter((n) => n.axis === 'freedom' || n.axis === 'autonomy' || n.axis === 'meaning').length;

    if (clueRich && Object.values(progress.crossWorldFlags).filter(Boolean).length >= 2) {
      return MYSTERY_ENDINGS[0]; // The Living Dialogue
    }
    if (empiricCount > freedomCount) {
      return MYSTERY_ENDINGS[1]; // The Patient Navigator
    }
    return MYSTERY_ENDINGS[2]; // The Unscripted Author
  }, [progress]);

  const activeEnding =
    MYSTERY_ENDINGS.find((e) => e.id === selectedEndingPreview) || computedEnding;

  const assembleDraft = () => {
    soundEngine.playCue('step');
    const parts = [
      psychInsight.trim() && `Self & Mind: ${psychInsight.trim()}`,
      philInsight.trim() && `Philosophy & Truth: ${philInsight.trim()}`,
      societyInsight.trim() && `Society & Justice: ${societyInsight.trim()}`,
      scienceTechInsight.trim() && `Cosmos & Technology: ${scienceTechInsight.trim()}`,
    ].filter(Boolean);
    if (parts.length > 0) {
      setPurposeDraft((prev) => (prev.trim() ? `${prev.trim()}\n\n${parts.join('\n')}` : parts.join('\n')));
    }
  };

  const handleForgeSynthesis = () => {
    if (!purposeDraft.trim()) return;
    setPersonalPhilosophy(purposeDraft.trim(), computedEnding.id);
    setSelectedEndingPreview(computedEnding.id);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2 border-b border-slate-800 pb-4">
        <p className="text-xs uppercase tracking-[0.18em] text-purple-300/80">
          World VII · Meaning, Purpose &amp; Human Existence
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-slate-100">
          The Creation
        </h1>
        <p className="text-sm text-slate-300 max-w-2xl">
          Every strand across the first six worlds converges here—not to hand you a finished slogan, but to help you forge an independent, honest personal philosophy.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => { soundEngine.playCue('click'); setTab('synthesis'); }}
          className={`min-h-[40px] px-4 rounded-lg text-xs font-medium cursor-pointer ${
            tab === 'synthesis' ? 'bg-purple-600 text-white' : 'bg-[#0e111a] border border-slate-800 text-slate-300'
          }`}
        >
          Synthesis &amp; Central Mystery
        </button>
        <button
          onClick={() => { soundEngine.playCue('click'); setTab('chapters'); }}
          className={`min-h-[40px] px-4 rounded-lg text-xs font-medium cursor-pointer ${
            tab === 'chapters' ? 'bg-purple-600 text-white' : 'bg-[#0e111a] border border-slate-800 text-slate-300'
          }`}
        >
          Final Chapter ({creationChapters.length})
        </button>
      </div>

      {tab === 'synthesis' && (
        <div className="space-y-6">
          {/* 1. Cross-World Convergence Matrix */}
          <div className="p-5 rounded-xl bg-[#0d1018] border border-slate-800 space-y-4">
            <h2 className="font-display text-xl font-semibold text-slate-100">
              How the Six Earlier Worlds Converge
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              {WORLDS.slice(0, 6).map((w) => {
                const done = progress.completedChapters.some((ch) => ch.startsWith(w.id));
                return (
                  <div key={w.id} className="p-3.5 rounded-lg bg-[#121623] border border-slate-800 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-100">{w.name}</span>
                      <span className={done ? 'text-emerald-300' : 'text-slate-500'}>
                        {done ? 'Chapter Done' : 'Exploring'}
                      </span>
                    </div>
                    <p className="text-slate-400 leading-relaxed">{w.centralQuestion}</p>
                  </div>
                );
              })}
            </div>

            {/* Live Cross-World Narrative Echoes */}
            <div className="space-y-2.5 pt-2">
              {progress.crossWorldFlags.libraryInterpretationUnlocked && (
                <div className="p-3.5 rounded-lg bg-violet-500/10 border border-violet-500/30 text-xs sm:text-sm text-violet-200">
                  <strong>Unlocked Library Reading:</strong> Like Rumi’s elephant in the dark and Mahavira’s many-sided truth, each of the first six worlds touched one facet of existence—error only begins when one discipline claims to be the whole elephant.
                </div>
              )}

              {progress.crossWorldFlags.societyPolicyChoice && (
                <div className="p-3.5 rounded-lg bg-blue-500/10 border border-blue-500/30 text-xs sm:text-sm text-blue-200">
                  <strong>Echo from World 3 (The Society):</strong> Your civic governance leaned toward{' '}
                  <span className="font-semibold uppercase">{progress.crossWorldFlags.societyPolicyChoice}</span>. Ask yourself: does your personal philosophy extend that same commitment to strangers you will never meet?
                </div>
              )}

              {progress.crossWorldFlags.machineAlgorithmSolved && (
                <div className="p-3.5 rounded-lg bg-sky-500/10 border border-sky-500/30 text-xs sm:text-sm text-sky-200">
                  <strong>Echo from World 6 (The Machine):</strong> Having audited algorithmic proxies and tuned neural weights, remember: optimization without human wisdom simply accelerates whatever goal we forgot to question.
                </div>
              )}
            </div>
          </div>

          {/* 2. Personal Philosophy Constructor */}
          <div className="p-5 sm:p-6 rounded-xl bg-[#0d1018] border border-slate-800 space-y-4">
            <div>
              <h2 className="font-display text-2xl font-semibold text-slate-100">
                Build Your Personal Philosophy
              </h2>
              <p className="text-sm text-slate-300 mt-1">
                Optionally weave short notes from across domains, then craft a concise synthesis statement in your own voice.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <input
                type="text"
                value={psychInsight}
                onChange={(e) => setPsychInsight(e.target.value)}
                placeholder="Psychology & Mind: e.g. Notice interpretations before assuming motive..."
                className="min-h-[42px] px-3 rounded-lg bg-[#090b11] border border-slate-700 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-purple-400"
              />
              <input
                type="text"
                value={philInsight}
                onChange={(e) => setPhilInsight(e.target.value)}
                placeholder="Philosophy: e.g. Meaning is created through chosen responsibility..."
                className="min-h-[42px] px-3 rounded-lg bg-[#090b11] border border-slate-700 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-purple-400"
              />
              <input
                type="text"
                value={societyInsight}
                onChange={(e) => setSocietyInsight(e.target.value)}
                placeholder="Society: e.g. Protect liberty alongside fair opportunity..."
                className="min-h-[42px] px-3 rounded-lg bg-[#090b11] border border-slate-700 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-purple-400"
              />
              <input
                type="text"
                value={scienceTechInsight}
                onChange={(e) => setScienceTechInsight(e.target.value)}
                placeholder="Science & AI: e.g. Keep evidence falsifiable and tools accountable..."
                className="min-h-[42px] px-3 rounded-lg bg-[#090b11] border border-slate-700 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-purple-400"
              />
            </div>

            <button
              onClick={assembleDraft}
              className="min-h-[38px] px-4 rounded-lg border border-slate-700 hover:border-purple-400 text-xs text-slate-200 cursor-pointer"
            >
              Weave Notes Into Draft Below
            </button>

            <textarea
              rows={5}
              value={purposeDraft}
              onChange={(e) => setPurposeDraft(e.target.value)}
              placeholder="Write your personal philosophy—how knowledge, humility, freedom, science, and care fit together in your life..."
              className="w-full p-3.5 rounded-lg bg-[#090b11] border border-slate-700 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-purple-500"
            />

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={handleForgeSynthesis}
                disabled={!purposeDraft.trim()}
                className="min-h-[44px] px-6 rounded-lg bg-purple-600 hover:bg-purple-500 disabled:opacity-40 text-white text-sm font-medium cursor-pointer"
              >
                Save Philosophy &amp; Reveal Central Mystery Synthesis
              </button>
              {progress.endingReachedId && (
                <span className="text-xs text-emerald-300">
                  Saved to Thought Archive · Clues gathered: {progress.discoveredClues.length}
                </span>
              )}
            </div>
          </div>

          {/* 3. Central Mystery Resolution & Multiple Non-Judgmental Endings */}
          <div className="p-5 sm:p-6 rounded-xl bg-[#0d1018] border border-purple-500/40 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div>
                <div className="text-xs uppercase tracking-[0.16em] text-purple-300">
                  Central Mystery Resolution · Non-Judgmental Reflection
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-100 mt-0.5">
                  {activeEnding.title}
                </h2>
                <p className="text-xs text-slate-400">{activeEnding.subtitle}</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {MYSTERY_ENDINGS.map((end) => (
                  <button
                    key={end.id}
                    onClick={() => {
                      soundEngine.playCue('click');
                      setSelectedEndingPreview(end.id);
                    }}
                    className={`min-h-[36px] px-3 rounded-lg text-xs cursor-pointer ${
                      activeEnding.id === end.id
                        ? 'bg-purple-600 text-white'
                        : 'bg-[#121623] border border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {end.title}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-xs text-slate-400">{activeEnding.conditionNote}</p>
            <p className="text-sm sm:text-base text-slate-100 leading-relaxed bg-[#121623] p-4 rounded-xl border border-slate-800">
              {activeEnding.narrative}
            </p>

            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-purple-200 uppercase tracking-wider">
                Questions to Carry Forward
              </div>
              {activeEnding.closingQuestions.map((q) => {
                const pinned = pinnedQuestions.includes(q) || progress.unresolvedQuestions.includes(q);
                return (
                  <div
                    key={q}
                    className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-lg bg-[#121623] border border-slate-800 text-sm text-slate-200"
                  >
                    <span>“{q}”</span>
                    <button
                      onClick={() => {
                        addUnresolvedQuestion(q);
                        setPinnedQuestions((prev) => [...prev, q]);
                      }}
                      disabled={pinned}
                      className="min-h-[34px] px-3 rounded border border-slate-700 disabled:opacity-50 text-xs text-purple-200 hover:border-purple-400 cursor-pointer"
                    >
                      {pinned ? 'In Thought Archive' : 'Pin to Archive'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {tab === 'chapters' && (
        <ChapterEngine chapters={creationChapters} onOpenPhilosopher={onOpenPhilosopher} />
      )}
    </div>
  );
};
