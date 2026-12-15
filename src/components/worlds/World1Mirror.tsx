import React, { useState } from 'react';
import { CHAPTERS } from '../../data/chapters';
import { PSYCHOLOGISTS } from '../../data/psychologists';
import { ChapterEngine } from '../ChapterEngine';
import { useGameStore } from '../../store/useGameStore';
import { soundEngine } from '../../audio/soundEngine';

interface World1MirrorProps {
  onOpenPhilosopher: (id: string) => void;
}

const CASE_CLUES = [
  {
    id: 'c1',
    text: 'Two coworkers walked past Julian silently while carrying coffee toward a 9:00 AM deadline.',
    kind: 'fact' as const,
    note: 'Observable behavior—does not specify why they were silent.',
  },
  {
    id: 'c2',
    text: 'Julian thinks: "They deliberately ignored me because everyone here secretly thinks I’m incompetent."',
    kind: 'interpretation' as const,
    note: 'Mind-reading + confirmation bias turning hurry into personal rejection.',
  },
  {
    id: 'c3',
    text: 'Yesterday a teammate thanked Julian clearly for fixing a shared report error.',
    kind: 'fact' as const,
    note: 'Contradictory fact that confirmation bias quietly filters out.',
  },
  {
    id: 'c4',
    text: 'Julian assumes: "Because I blushed during Tuesday’s meeting, the whole room stared and judged me all week."',
    kind: 'interpretation' as const,
    note: 'Spotlight Effect: overestimating how intensely others notice our minor awkward moments.',
  },
];

export const World1Mirror: React.FC<World1MirrorProps> = ({ onOpenPhilosopher }) => {
  const { progress, setCrossWorldFlag, completeInteractiveLab, addBeliefNode } = useGameStore();
  const [tab, setTab] = useState<'investigation' | 'chapters' | 'psychologists'>('investigation');
  const [classifications, setClassifications] = useState<Record<string, 'fact' | 'interpretation'>>({});
  const [selectedPsychId, setSelectedPsychId] = useState(PSYCHOLOGISTS[0].id);

  // Interactive Anchoring Experiment
  const [anchorGroup] = useState<'high' | 'low'>(() => (Math.random() > 0.5 ? 'high' : 'low'));
  const [anchorGuess, setAnchorGuess] = useState<string>('');
  const [anchorRevealed, setAnchorRevealed] = useState(false);

  const mirrorChapters = CHAPTERS.filter((c) => c.worldId === 'mirror');
  const activePsych = PSYCHOLOGISTS.find((p) => p.id === selectedPsychId) || PSYCHOLOGISTS[0];

  const correctCount = CASE_CLUES.filter((c) => classifications[c.id] === c.kind).length;
  const allClassified = Object.keys(classifications).length === CASE_CLUES.length;
  const caseSolved = allClassified && correctCount === CASE_CLUES.length;

  const handleClassify = (clueId: string, choice: 'fact' | 'interpretation') => {
    const clue = CASE_CLUES.find((c) => c.id === clueId);
    const isRight = clue?.kind === choice;
    soundEngine.playCue(isRight ? 'step' : 'error');
    const next = { ...classifications, [clueId]: choice };
    setClassifications(next);

    if (
      Object.keys(next).length === CASE_CLUES.length &&
      CASE_CLUES.every((c) => next[c.id] === c.kind)
    ) {
      setCrossWorldFlag('mirrorBiasSolved', true);
      completeInteractiveLab('mirror_bias_case', 'ach_bias');
      addBeliefNode({
        topic: 'Fact vs. Interpretation',
        stance: 'Distinguishing observable facts from threat stories reduces confirmation bias.',
        axis: 'empiricism',
        polarity: 'positive',
        worldId: 'mirror',
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2 border-b border-slate-800 pb-4">
        <p className="text-xs uppercase tracking-[0.18em] text-violet-300/80">
          World I · Human Psychology &amp; Behaviour
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-slate-100">
          The Mirror
        </h1>
        <p className="text-sm text-slate-300 max-w-2xl">
          An atmospheric city of observation rooms and shifting corridors. Separate observable evidence from mental shortcuts, test cognitive biases, and study 16 foundational psychologists.
        </p>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => { soundEngine.playCue('click'); setTab('investigation'); }}
          className={`min-h-[40px] px-4 rounded-lg text-xs font-medium cursor-pointer ${
            tab === 'investigation' ? 'bg-violet-600 text-white' : 'bg-[#0e111a] border border-slate-800 text-slate-300'
          }`}
        >
          Bias Investigation &amp; Lab
        </button>
        <button
          onClick={() => { soundEngine.playCue('click'); setTab('chapters'); }}
          className={`min-h-[40px] px-4 rounded-lg text-xs font-medium cursor-pointer ${
            tab === 'chapters' ? 'bg-violet-600 text-white' : 'bg-[#0e111a] border border-slate-800 text-slate-300'
          }`}
        >
          Structured Lessons ({mirrorChapters.length})
        </button>
        <button
          onClick={() => { soundEngine.playCue('click'); setTab('psychologists'); }}
          className={`min-h-[40px] px-4 rounded-lg text-xs font-medium cursor-pointer ${
            tab === 'psychologists' ? 'bg-violet-600 text-white' : 'bg-[#0e111a] border border-slate-800 text-slate-300'
          }`}
        >
          16 Psychologists Archive
        </button>
      </div>

      {tab === 'investigation' && (
        <div className="space-y-6">
          {/* Case Investigation: "Everyone dislikes me" */}
          <div className="p-5 sm:p-6 rounded-xl bg-[#0d1018] border border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-semibold text-slate-100">
                Case Study: “Everyone Dislikes Me”
              </h2>
              <span className="text-xs text-slate-400">
                Reflective Exercise · Not a Clinical Diagnosis
              </span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Julian leaves the office convinced nobody respects him. Help him untangle raw <strong className="text-blue-300">Observed Facts</strong> from automatic <strong className="text-violet-300">Interpretations</strong>:
            </p>

            <div className="space-y-3">
              {CASE_CLUES.map((clue) => {
                const chosen = classifications[clue.id];
                const right = chosen === clue.kind;
                return (
                  <div key={clue.id} className="p-4 rounded-lg bg-[#121623] border border-slate-800 space-y-2.5">
                    <p className="text-sm text-slate-100">{clue.text}</p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => handleClassify(clue.id, 'fact')}
                        className={`min-h-[38px] px-3.5 rounded text-xs font-medium border cursor-pointer ${
                          chosen === 'fact'
                            ? right
                              ? 'bg-emerald-950/50 border-emerald-500 text-emerald-200'
                              : 'bg-rose-950/50 border-rose-500 text-rose-200'
                            : 'border-slate-700 text-slate-300 hover:border-blue-400'
                        }`}
                      >
                        Observed Fact
                      </button>
                      <button
                        onClick={() => handleClassify(clue.id, 'interpretation')}
                        className={`min-h-[38px] px-3.5 rounded text-xs font-medium border cursor-pointer ${
                          chosen === 'interpretation'
                            ? right
                              ? 'bg-emerald-950/50 border-emerald-500 text-emerald-200'
                              : 'bg-rose-950/50 border-rose-500 text-rose-200'
                            : 'border-slate-700 text-slate-300 hover:border-violet-400'
                        }`}
                      >
                        Bias / Interpretation
                      </button>
                    </div>
                    {chosen && (
                      <p className={`text-xs ${right ? 'text-emerald-300' : 'text-amber-300'}`}>
                        {right ? 'Accurate: ' : 'Look closer: '} {clue.note}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {caseSolved && (
              <div className="p-4 rounded-lg bg-emerald-950/30 border border-emerald-500/40 text-sm text-emerald-200 space-y-1">
                <div className="font-semibold">Case Resolved · Cross-World Insight Unlocked</div>
                <p className="text-xs text-emerald-100/90">
                  Separating raw facts from mind-reading reveals how confirmation bias and the spotlight effect fabricate certainty. Notice how this same psychology drives social suspicion inside World 3: The Society!
                </p>
              </div>
            )}
          </div>

          {/* Live Anchoring Heuristic Mini-Experiment */}
          <div className="p-5 sm:p-6 rounded-xl bg-[#0d1018] border border-slate-800 space-y-3">
            <h3 className="font-display text-xl font-semibold text-slate-100">
              Live Perception Experiment: Anchoring Heuristic
            </h3>
            <p className="text-sm text-slate-300">
              Consider this random baseline number: <strong className="font-mono-tabular text-violet-300">{anchorGroup === 'high' ? '92' : '14'}</strong>. Now estimate from intuition: roughly what percentage of the world’s countries sit in Africa?
            </p>
            <div className="flex flex-wrap gap-2 items-center">
              <input
                type="number"
                min={1}
                max={100}
                value={anchorGuess}
                onChange={(e) => setAnchorGuess(e.target.value)}
                placeholder="Your % estimate"
                className="min-h-[42px] w-40 px-3 rounded-lg bg-[#090b11] border border-slate-700 text-sm text-slate-100"
              />
              <button
                onClick={() => {
                  soundEngine.playCue('insight');
                  setAnchorRevealed(true);
                }}
                disabled={!anchorGuess}
                className="min-h-[42px] px-4 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white text-xs font-medium cursor-pointer"
              >
                Reveal Kahneman &amp; Tversky Result
              </button>
            </div>
            {anchorRevealed && (
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-[#121623] p-3.5 rounded-lg border border-slate-700">
                The real share is ~28% (54 of 195 countries). In Daniel Kahneman &amp; Amos Tversky’s famous 1974 study, participants spun a rigged wheel landing on 65 vs 10—and guessed ~45% vs ~25% respectively, pulled unconsciously toward the irrelevant anchor!
              </p>
            )}
          </div>
        </div>
      )}

      {tab === 'chapters' && (
        <ChapterEngine chapters={mirrorChapters} onOpenPhilosopher={onOpenPhilosopher} />
      )}

      {tab === 'psychologists' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-4 space-y-1.5 max-h-[540px] overflow-y-auto pr-1">
            {PSYCHOLOGISTS.map((ps) => (
              <button
                key={ps.id}
                onClick={() => {
                  soundEngine.playCue('click');
                  setSelectedPsychId(ps.id);
                }}
                className={`w-full text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                  selectedPsychId === ps.id
                    ? 'bg-violet-500/15 border-violet-400'
                    : 'bg-[#0d1018] border-slate-800 hover:border-slate-600'
                }`}
              >
                <div className="text-sm font-semibold text-slate-100">{ps.name}</div>
                <div className="text-xs text-slate-400">{ps.school} · {ps.era}</div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 p-5 sm:p-6 rounded-xl bg-[#0d1018] border border-slate-800 space-y-4">
            <div className="space-y-1 border-b border-slate-800 pb-3">
              <div className="text-xs text-violet-300">
                {activePsych.school} · {activePsych.era} · {activePsych.epistemicNote}
              </div>
              <h2 className="font-display text-2xl font-semibold text-slate-100">
                {activePsych.name}
              </h2>
            </div>

            <div className="space-y-3 text-sm text-slate-300">
              <div>
                <h3 className="text-xs uppercase tracking-wider text-slate-400 mb-1">Key Contributions</h3>
                <ul className="list-disc list-inside space-y-1">
                  {activePsych.contributions.map((c, i) => <li key={i}>{c}</li>)}
                </ul>
              </div>
              <p><strong className="text-slate-100">Core Theories:</strong> {activePsych.theories}</p>
              <p><strong className="text-slate-100">Scientific Disagreements:</strong> {activePsych.disagreements}</p>
              <p className="text-amber-200/90"><strong>Limitations &amp; Caveats:</strong> {activePsych.limitations}</p>
            </div>
          </div>
        </div>
      )}

      {progress.crossWorldFlags.mirrorBiasSolved && (
        <div className="text-xs text-slate-400">
          Status: Mirror Bias Investigation complete · Cross-World link active in The Society.
        </div>
      )}
    </div>
  );
};
