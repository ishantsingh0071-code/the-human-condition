import React from 'react';
import { Award, CheckCircle2 } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/mystery';
import { useGameStore } from '../store/useGameStore';

const STAGES = [
  { level: 1, name: 'Observation', desc: 'Learn fundamental concepts and recognize basic patterns.' },
  { level: 2, name: 'Questioning', desc: 'Identify assumptions, cognitive biases, and contradictions.' },
  { level: 3, name: 'Analysis', desc: 'Compare ideas, theories, evidence, and competing arguments.' },
  { level: 4, name: 'Challenge', desc: 'Solve advanced problems and confront difficult dilemmas.' },
  { level: 5, name: 'The Unknown', desc: 'Synthesize complex domains without predetermined simple answers.' },
];

export const ProgressionAndAchievements: React.FC = () => {
  const { progress } = useGameStore();

  return (
    <div className="space-y-8">
      <div className="space-y-2 border-b border-slate-800 pb-4">
        <p className="text-xs uppercase tracking-[0.18em] text-violet-300/80">
          Intellectual Development &amp; Achievements
        </p>
        <h1 className="font-display text-3xl font-semibold text-slate-100">
          Stage {progress.stage}: {STAGES[progress.stage - 1]?.name}
        </h1>
        <p className="text-sm text-slate-400">
          Progression grows through genuine exploration, reasoning, and cross-world discovery—never repetitive grinding.
        </p>
      </div>

      {/* 5 Progressive Stages */}
      <section className="grid grid-cols-1 sm:grid-cols-5 gap-3">
        {STAGES.map((st) => {
          const reached = progress.stage >= st.level;
          const active = progress.stage === st.level;
          return (
            <div
              key={st.level}
              className={`p-4 rounded-xl border space-y-1.5 ${
                active
                  ? 'bg-violet-500/15 border-violet-400'
                  : reached
                  ? 'bg-[#0e121e] border-blue-500/40'
                  : 'bg-[#0b0d14] border-slate-800 opacity-65'
              }`}
            >
              <div className="text-xs font-mono-tabular text-violet-300">
                Stage {st.level} {reached ? '· Reached' : ''}
              </div>
              <div className="text-sm font-semibold text-slate-100">{st.name}</div>
              <p className="text-xs text-slate-300 leading-relaxed">{st.desc}</p>
            </div>
          );
        })}
      </section>

      {/* Cross-World Interconnections Status */}
      <section className="p-5 rounded-xl bg-[#0d1018] border border-slate-800 space-y-3">
        <h2 className="font-display text-2xl font-semibold text-slate-100">
          Discovered World Interconnections
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
          <div className="p-3 rounded-lg bg-[#121623] border border-slate-800 flex items-center justify-between">
            <span>Mirror Bias Insight → Society Citizen Dialogue</span>
            <span className={progress.crossWorldFlags.mirrorBiasSolved ? 'text-emerald-300' : 'text-slate-500'}>
              {progress.crossWorldFlags.mirrorBiasSolved ? 'Linked' : 'Unlinked'}
            </span>
          </div>
          <div className="p-3 rounded-lg bg-[#121623] border border-slate-800 flex items-center justify-between">
            <span>Mind Lab Neural Clue → Void Probability</span>
            <span className={progress.crossWorldFlags.mindlabNeuroClue ? 'text-emerald-300' : 'text-slate-500'}>
              {progress.crossWorldFlags.mindlabNeuroClue ? 'Linked' : 'Unlinked'}
            </span>
          </div>
          <div className="p-3 rounded-lg bg-[#121623] border border-slate-800 flex items-center justify-between">
            <span>Machine Code Audit → Society &amp; Creation</span>
            <span className={progress.crossWorldFlags.machineAlgorithmSolved ? 'text-emerald-300' : 'text-slate-500'}>
              {progress.crossWorldFlags.machineAlgorithmSolved ? 'Linked' : 'Unlinked'}
            </span>
          </div>
          <div className="p-3 rounded-lg bg-[#121623] border border-slate-800 flex items-center justify-between">
            <span>Society Civic Choice → Final Synthesis</span>
            <span className={progress.crossWorldFlags.societyPolicyChoice ? 'text-emerald-300' : 'text-slate-500'}>
              {progress.crossWorldFlags.societyPolicyChoice ? `Set (${progress.crossWorldFlags.societyPolicyChoice})` : 'Pending'}
            </span>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-100">
          Achievements ({progress.achievements.length}/{ACHIEVEMENTS.length})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = progress.achievements.includes(ach.id);
            return (
              <div
                key={ach.id}
                className={`p-4 rounded-xl border space-y-1.5 ${
                  unlocked
                    ? 'bg-[#101422] border-violet-500/45'
                    : 'bg-[#0b0d14] border-slate-800/80 opacity-60'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>{ach.category}</span>
                  {unlocked ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                  ) : (
                    <Award className="w-4 h-4 text-slate-600" />
                  )}
                </div>
                <div className="text-sm font-semibold text-slate-100">{ach.title}</div>
                <p className="text-xs text-slate-300 leading-relaxed">{ach.description}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
