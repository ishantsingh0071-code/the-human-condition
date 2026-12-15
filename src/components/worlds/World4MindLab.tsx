import React, { useState } from 'react';
import { CHAPTERS } from '../../data/chapters';
import { ChapterEngine } from '../ChapterEngine';
import { useGameStore } from '../../store/useGameStore';
import { soundEngine } from '../../audio/soundEngine';

interface World4MindLabProps {
  onOpenPhilosopher: (id: string) => void;
}

const BRAIN_REGIONS = [
  {
    id: 'pfc',
    name: 'Prefrontal Cortex',
    cx: 105,
    cy: 112,
    r: 28,
    fact: 'Established Fact: Coordinates executive planning, impulse inhibition, working memory, and counterfactual evaluation (System 2).',
    question: 'Open Question: How does distributed prefrontal activity give rise to the subjective sense of deliberate willpower?',
  },
  {
    id: 'amygdala',
    name: 'Amygdala',
    cx: 175,
    cy: 145,
    r: 18,
    fact: 'Established Fact: Rapidly flags emotional salience, threat detection, and fear conditioning before slow cortical deliberation completes.',
    question: 'Open Question: Why do subjective feelings of dread accompany amygdala arousal in conscious minds rather than silent mechanical reflexes?',
  },
  {
    id: 'hippocampus',
    name: 'Hippocampus',
    cx: 215,
    cy: 138,
    r: 20,
    fact: 'Established Fact: Essential for forming new declarative/episodic memories and spatial mental maps; replays patterns during sleep.',
    question: 'Open Question: How do compressed neural replay indices re-evoke vivid first-person nostalgia?',
  },
  {
    id: 'visual',
    name: 'Visual Cortex (Occipital)',
    cx: 300,
    cy: 128,
    r: 26,
    fact: 'Established Fact: Extracts edges, motion, depth, and color ratios from retinal input via hierarchical feature maps.',
    question: 'Open Question (The Hard Problem): Why does 650nm wavelength processing feel subjectively like vibrant "red"?',
  },
];

const STROOP_TRIALS = [
  { word: 'BLUE', ink: '#EF4444', inkName: 'Red' },
  { word: 'GREEN', ink: '#3B82F6', inkName: 'Blue' },
  { word: 'RED', ink: '#10B981', inkName: 'Green' },
  { word: 'VIOLET', ink: '#F59E0B', inkName: 'Amber' },
];

export const World4MindLab: React.FC<World4MindLabProps> = ({ onOpenPhilosopher }) => {
  const { setCrossWorldFlag, completeInteractiveLab } = useGameStore();
  const [tab, setTab] = useState<'lab' | 'chapters'>('lab');
  const [selectedRegion, setSelectedRegion] = useState(BRAIN_REGIONS[0]);

  // Hebbian Synaptic Plasticity Simulator
  const [synapseWeight, setSynapseWeight] = useState(0.25);
  const [fireCount, setFireCount] = useState(0);

  // Stroop Attention Challenge
  const [stroopIdx, setStroopIdx] = useState(0);
  const [stroopScore, setStroopScore] = useState(0);
  const [stroopDone, setStroopDone] = useState(false);

  const mindChapters = CHAPTERS.filter((c) => c.worldId === 'mindlab');

  const fireSynapse = () => {
    soundEngine.playCue('step');
    const nextCount = fireCount + 1;
    const nextWeight = Math.min(1, Number((synapseWeight + 0.15).toFixed(2)));
    setFireCount(nextCount);
    setSynapseWeight(nextWeight);
    if (nextWeight >= 0.85) {
      setCrossWorldFlag('mindlabNeuroClue', true);
      completeInteractiveLab('mindlab_plasticity', 'ach_neuro');
    }
  };

  const handleStroopAnswer = (colorChoice: string) => {
    const trial = STROOP_TRIALS[stroopIdx];
    const correct = colorChoice === trial.inkName;
    soundEngine.playCue(correct ? 'insight' : 'error');
    if (correct) setStroopScore((s) => s + 1);
    if (stroopIdx < STROOP_TRIALS.length - 1) {
      setStroopIdx((i) => i + 1);
    } else {
      setStroopDone(true);
      setCrossWorldFlag('mindlabNeuroClue', true);
      completeInteractiveLab('mindlab_stroop', 'ach_neuro');
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2 border-b border-slate-800 pb-4">
        <p className="text-xs uppercase tracking-[0.18em] text-sky-300/80">
          World IV · Neuroscience, Cognition &amp; Consciousness
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-slate-100">
          The Mind Laboratory
        </h1>
        <p className="text-sm text-slate-300 max-w-2xl">
          Inspect living neural anatomy, strengthen simulated synapses via Hebbian plasticity, test selective attention, and draw an honest scientific line between brain mechanisms and unsolved consciousness mysteries.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => { soundEngine.playCue('click'); setTab('lab'); }}
          className={`min-h-[40px] px-4 rounded-lg text-xs font-medium cursor-pointer ${
            tab === 'lab' ? 'bg-sky-600 text-white' : 'bg-[#0e111a] border border-slate-800 text-slate-300'
          }`}
        >
          Brain &amp; Neural Simulators
        </button>
        <button
          onClick={() => { soundEngine.playCue('click'); setTab('chapters'); }}
          className={`min-h-[40px] px-4 rounded-lg text-xs font-medium cursor-pointer ${
            tab === 'chapters' ? 'bg-sky-600 text-white' : 'bg-[#0e111a] border border-slate-800 text-slate-300'
          }`}
        >
          Structured Lessons ({mindChapters.length})
        </button>
      </div>

      {tab === 'lab' && (
        <div className="space-y-6">
          {/* Interactive Brain Anatomy SVG */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 bg-[#0d1018] border border-slate-800 rounded-xl p-5">
            <div className="lg:col-span-6 flex items-center justify-center">
              <svg viewBox="0 0 380 230" className="w-full max-w-sm" role="img" aria-label="Interactive Brain Anatomy Map">
                {/* Stylized cortical silhouette */}
                <path
                  d="M 85 150 C 65 110, 95 45, 195 45 C 295 45, 340 90, 325 145 C 315 170, 270 175, 235 165 C 215 190, 185 205, 175 195 C 165 175, 130 175, 85 150 Z"
                  fill="#121826"
                  stroke="#334155"
                  strokeWidth="2"
                />
                {BRAIN_REGIONS.map((reg) => {
                  const active = selectedRegion.id === reg.id;
                  return (
                    <g
                      key={reg.id}
                      onClick={() => {
                        soundEngine.playCue('click');
                        setSelectedRegion(reg);
                      }}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={reg.cx}
                        cy={reg.cy}
                        r={reg.r}
                        fill={active ? 'rgba(56, 189, 248, 0.28)' : 'rgba(99, 102, 241, 0.14)'}
                        stroke={active ? '#38BDF8' : '#64748B'}
                        strokeWidth={active ? 2 : 1.2}
                      />
                      <text
                        x={reg.cx}
                        y={reg.cy + 3}
                        textAnchor="middle"
                        fill="#F1F5F9"
                        fontSize="8.5"
                        fontWeight="600"
                      >
                        {reg.name.split(' ')[0]}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="lg:col-span-6 space-y-3 flex flex-col justify-center">
              <div className="text-xs text-sky-300 uppercase tracking-wider">Selected Neural Region</div>
              <h2 className="font-display text-2xl font-semibold text-slate-100">{selectedRegion.name}</h2>
              <p className="text-sm text-emerald-200/90 leading-relaxed bg-[#121623] p-3 rounded-lg border border-slate-800">
                {selectedRegion.fact}
              </p>
              <p className="text-sm text-violet-200/90 leading-relaxed bg-[#121623] p-3 rounded-lg border border-slate-800">
                {selectedRegion.question}
              </p>
            </div>
          </div>

          {/* Interactive Hebbian Plasticity + Stroop Test */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-5 rounded-xl bg-[#0d1018] border border-slate-800 space-y-4">
              <h3 className="font-display text-xl font-semibold text-slate-100">
                Neuroplasticity Simulator (Hebbian Rule)
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                “Neurons that fire together, wire together.” Stimulate the pathway repeatedly to strengthen synaptic conductivity:
              </p>

              <svg viewBox="0 0 320 90" className="w-full h-24 bg-[#090b11] rounded-lg border border-slate-800">
                <circle cx="55" cy="45" r="18" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
                <text x="55" y="49" textAnchor="middle" fill="#E2E8F0" fontSize="9">Pre</text>

                <line
                  x1="73"
                  y1="45"
                  x2="247"
                  y2="45"
                  stroke="#38BDF8"
                  strokeWidth={2 + synapseWeight * 8}
                  strokeOpacity={0.35 + synapseWeight * 0.65}
                />

                <circle cx="265" cy="45" r="18" fill="#1E293B" stroke="#8B5CF6" strokeWidth="2" />
                <text x="265" y="49" textAnchor="middle" fill="#E2E8F0" fontSize="9">Post</text>
              </svg>

              <div className="flex items-center justify-between text-xs text-slate-300 tabular-nums">
                <span>Synaptic Weight: {Math.round(synapseWeight * 100)}%</span>
                <span>Firing Cycles: {fireCount}</span>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={fireSynapse}
                  className="flex-1 min-h-[42px] rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-medium cursor-pointer"
                >
                  Fire Action Potential
                </button>
                <button
                  onClick={() => { setSynapseWeight(0.25); setFireCount(0); }}
                  className="min-h-[42px] px-4 rounded-lg border border-slate-700 text-slate-300 text-xs cursor-pointer"
                >
                  Prune
                </button>
              </div>
              {synapseWeight >= 0.85 && (
                <p className="text-xs text-emerald-300">
                  Long-Term Potentiation reached! This predictive-learning insight unlocks a probability clue in World 5: The Void.
                </p>
              )}
            </div>

            {/* Stroop Selective Attention Test */}
            <div className="p-5 rounded-xl bg-[#0d1018] border border-slate-800 space-y-4">
              <h3 className="font-display text-xl font-semibold text-slate-100">
                Selective Attention Test (Stroop Effect)
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Select the <strong>INK COLOR</strong>—not the word written—to feel automatic reading collide with prefrontal executive control:
              </p>

              {!stroopDone ? (
                <div className="space-y-4">
                  <div className="py-5 rounded-lg bg-[#090b11] border border-slate-800 text-center">
                    <span
                      className="text-3xl font-bold tracking-wider"
                      style={{ color: STROOP_TRIALS[stroopIdx].ink }}
                    >
                      {STROOP_TRIALS[stroopIdx].word}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {['Red', 'Blue', 'Green', 'Amber'].map((c) => (
                      <button
                        key={c}
                        onClick={() => handleStroopAnswer(c)}
                        className="min-h-[42px] rounded-lg bg-[#121623] border border-slate-700 hover:border-sky-400 text-xs font-medium text-slate-200 cursor-pointer"
                      >
                        Ink: {c}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-lg bg-[#121623] border border-sky-500/40 space-y-2 text-sm">
                  <div className="font-semibold text-sky-200 tabular-nums">
                    Score: {stroopScore} / {STROOP_TRIALS.length}
                  </div>
                  <p className="text-xs text-slate-300">
                    The brief hesitation you felt proves automatic linguistic habits compete directly with conscious top-down attention!
                  </p>
                  <button
                    onClick={() => { setStroopIdx(0); setStroopScore(0); setStroopDone(false); }}
                    className="min-h-[38px] px-3 rounded border border-slate-700 text-xs text-slate-200 cursor-pointer"
                  >
                    Run Again
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {tab === 'chapters' && (
        <ChapterEngine chapters={mindChapters} onOpenPhilosopher={onOpenPhilosopher} />
      )}
    </div>
  );
};
