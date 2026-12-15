import React, { useState } from 'react';
import { CHAPTERS } from '../../data/chapters';
import { ChapterEngine } from '../ChapterEngine';
import { useGameStore } from '../../store/useGameStore';
import { soundEngine } from '../../audio/soundEngine';

interface World3SocietyProps {
  onOpenPhilosopher: (id: string) => void;
}

interface PolicyDilemma {
  id: string;
  title: string;
  prompt: string;
  options: {
    label: string;
    tag: 'liberty' | 'security' | 'equity';
    deltas: { liberty: number; security: number; equity: number; trust: number };
    outcome: string;
  }[];
}

const DILEMMAS: PolicyDilemma[] = [
  {
    id: 'd1',
    title: 'District I: Resource Distribution & Opportunity',
    prompt: 'Automation raised output across the metropolis, yet lower-district schools and clinics lack funding while top investors demand zero taxes to stay competitive.',
    options: [
      {
        label: 'Apply John Rawls’ Difference Principle: tax extreme surpluses to fund public education & health floors.',
        tag: 'equity',
        deltas: { liberty: -2, security: +4, equity: +18, trust: +10 },
        outcome: 'Mobility rises sharply in lower districts; some capital flight sparks debate over balancing incentives.',
      },
      {
        label: 'Keep taxes minimal and rely purely on market growth and voluntary charity.',
        tag: 'liberty',
        deltas: { liberty: +14, security: -4, equity: -14, trust: -8 },
        outcome: 'High-earning districts boom rapidly while frustration deepens among families locked out of basic opportunity.',
      },
    ],
  },
  {
    id: 'd2',
    title: 'District II: Privacy vs. Predictive Surveillance',
    prompt: 'Street theft spiked 12% this quarter. Security officials propose citywide facial recognition and automated speech flagging.',
    options: [
      {
        label: 'Deploy citywide predictive monitoring (Hobbesian safety priority).',
        tag: 'security',
        deltas: { liberty: -18, security: +18, equity: -6, trust: -12 },
        outcome: 'Visible street incidents drop, yet Foucault’s Panopticon effect chills lawful assembly and sparks resentment.',
      },
      {
        label: 'Ban blanket mass surveillance; require warrants and invest in community lighting & mediators (Mill & Arendt).',
        tag: 'liberty',
        deltas: { liberty: +14, security: +4, equity: +6, trust: +12 },
        outcome: 'Civic trust strengthens and privacy endures, though crime reduction unfolds gradually.',
      },
    ],
  },
  {
    id: 'd3',
    title: 'District III: Media Monopolies & Propaganda',
    prompt: 'Two conglomerates own 90% of local news feeds and amplify outrage rumors ahead of municipal elections.',
    options: [
      {
        label: 'Create an independent citizen-audited public media fund and anti-monopoly rules (Chomsky & Ambedkar).',
        tag: 'equity',
        deltas: { liberty: +8, security: +4, equity: +10, trust: +14 },
        outcome: 'Diverse investigative journalism revives, countering manufactured outrage without state censorship.',
      },
      {
        label: 'Appoint a central Ministry of Truth to pre-approve political broadcasts.',
        tag: 'security',
        deltas: { liberty: -20, security: +6, equity: 0, trust: -18 },
        outcome: 'Orwell’s warning materializes: official approval silences genuine whistleblowers alongside rumors.',
      },
    ],
  },
];

export const World3Society: React.FC<World3SocietyProps> = ({ onOpenPhilosopher }) => {
  const { progress, setCrossWorldFlag, completeInteractiveLab, addBeliefNode } = useGameStore();
  const [tab, setTab] = useState<'sim' | 'chapters'>('sim');
  const [choices, setChoices] = useState<Record<string, number>>({});

  const societyChapters = CHAPTERS.filter((c) => c.worldId === 'society');

  const stats = DILEMMAS.reduce(
    (acc, d) => {
      const idx = choices[d.id];
      if (idx === undefined) return acc;
      const delta = d.options[idx].deltas;
      return {
        liberty: Math.max(0, Math.min(100, acc.liberty + delta.liberty)),
        security: Math.max(0, Math.min(100, acc.security + delta.security)),
        equity: Math.max(0, Math.min(100, acc.equity + delta.equity)),
        trust: Math.max(0, Math.min(100, acc.trust + delta.trust)),
      };
    },
    { liberty: 55, security: 55, equity: 50, trust: 55 }
  );

  const choosePolicy = (dilemmaId: string, optionIdx: number) => {
    const dilemma = DILEMMAS.find((d) => d.id === dilemmaId);
    if (!dilemma) return;
    const opt = dilemma.options[optionIdx];
    soundEngine.playCue('step');

    const nextChoices = { ...choices, [dilemmaId]: optionIdx };
    setChoices(nextChoices);

    addBeliefNode({
      topic: dilemma.title,
      stance: opt.label,
      axis: opt.tag === 'security' ? 'security' : 'freedom',
      polarity: 'positive',
      worldId: 'society',
    });

    if (Object.keys(nextChoices).length === DILEMMAS.length) {
      setCrossWorldFlag('societyPolicyChoice', opt.tag);
      completeInteractiveLab('society_civic_sim', 'ach_society');
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2 border-b border-slate-800 pb-4">
        <p className="text-xs uppercase tracking-[0.18em] text-blue-300/80">
          World III · Civilization, Power &amp; Human Nature
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-slate-100">
          The Society
        </h1>
        <p className="text-sm text-slate-300 max-w-2xl">
          Govern an interconnected metropolis. Every policy trades off liberty, security, equity, and trust—and ripples straight into your Belief Map and The Creation.
        </p>
      </div>

      {/* Cross-World Link from Mirror or Machine */}
      {(progress.crossWorldFlags.mirrorBiasSolved || progress.crossWorldFlags.machineAlgorithmSolved) && (
        <div className="p-4 rounded-xl bg-violet-500/10 border border-violet-500/35 text-xs sm:text-sm text-violet-200 space-y-1">
          {progress.crossWorldFlags.mirrorBiasSolved && (
            <p>
              <strong>Mirror Insight Applied:</strong> Having solved cognitive bias in World 1, you recognize District II citizens’ fear isn’t purely crime rates—sensational rumor loops amplify threat perception.
            </p>
          )}
          {progress.crossWorldFlags.machineAlgorithmSolved && (
            <p>
              <strong>Machine Code Audit Applied:</strong> Your coding audit in World 6 reveals the city’s "neutral" predictive camera weights disproportionately flag low-income zip codes.
            </p>
          )}
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => { soundEngine.playCue('click'); setTab('sim'); }}
          className={`min-h-[40px] px-4 rounded-lg text-xs font-medium cursor-pointer ${
            tab === 'sim' ? 'bg-blue-600 text-white' : 'bg-[#0e111a] border border-slate-800 text-slate-300'
          }`}
        >
          Civilization Policy Simulator
        </button>
        <button
          onClick={() => { soundEngine.playCue('click'); setTab('chapters'); }}
          className={`min-h-[40px] px-4 rounded-lg text-xs font-medium cursor-pointer ${
            tab === 'chapters' ? 'bg-blue-600 text-white' : 'bg-[#0e111a] border border-slate-800 text-slate-300'
          }`}
        >
          Structured Lessons ({societyChapters.length})
        </button>
      </div>

      {tab === 'sim' && (
        <div className="space-y-6">
          {/* Live Society Telemetry */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Individual Liberty', val: stats.liberty, color: 'bg-violet-500' },
              { label: 'Public Security', val: stats.security, color: 'bg-blue-500' },
              { label: 'Economic Equity', val: stats.equity, color: 'bg-emerald-500' },
              { label: 'Civic Trust', val: stats.trust, color: 'bg-sky-400' },
            ].map((m) => (
              <div key={m.label} className="p-3.5 rounded-xl bg-[#0d1018] border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span>{m.label}</span>
                  <span className="font-mono-tabular font-semibold">{m.val}%</span>
                </div>
                <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full ${m.color} transition-all duration-200`} style={{ width: `${m.val}%` }} />
                </div>
              </div>
            ))}
          </div>

          {/* Policy Decisions */}
          <div className="space-y-4">
            {DILEMMAS.map((d) => {
              const chosenIdx = choices[d.id];
              return (
                <div key={d.id} className="p-5 rounded-xl bg-[#0d1018] border border-slate-800 space-y-3">
                  <h2 className="font-display text-xl font-semibold text-slate-100">{d.title}</h2>
                  <p className="text-sm text-slate-300 leading-relaxed">{d.prompt}</p>
                  <div className="space-y-2">
                    {d.options.map((opt, idx) => (
                      <button
                        key={idx}
                        onClick={() => choosePolicy(d.id, idx)}
                        className={`w-full min-h-[46px] text-left p-3.5 rounded-lg border text-xs sm:text-sm transition-colors cursor-pointer ${
                          chosenIdx === idx
                            ? 'bg-blue-500/15 border-blue-400 text-slate-100'
                            : 'bg-[#121623] border-slate-800 hover:border-slate-600 text-slate-300'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  {chosenIdx !== undefined && (
                    <p className="text-xs sm:text-sm text-blue-200 bg-[#121623] p-3.5 rounded-lg border border-blue-500/30">
                      <strong>Outcome:</strong> {d.options[chosenIdx].outcome}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'chapters' && (
        <ChapterEngine chapters={societyChapters} onOpenPhilosopher={onOpenPhilosopher} />
      )}
    </div>
  );
};
