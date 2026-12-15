import React, { useState } from 'react';
import { DEBATE_TOPICS } from '../data/debates';
import { getPhilosopherById } from '../data/philosophers';
import { useGameStore } from '../store/useGameStore';
import { soundEngine } from '../audio/soundEngine';

interface DebateArenaProps {
  onOpenPhilosopher: (id: string) => void;
}

export const DebateArena: React.FC<DebateArenaProps> = ({ onOpenPhilosopher }) => {
  const { progress, completeDebate } = useGameStore();
  const [activeId, setActiveId] = useState(DEBATE_TOPICS[0].id);
  const [assumptionChoice, setAssumptionChoice] = useState<number | null>(null);
  const [fallacyChoice, setFallacyChoice] = useState<number | null>(null);
  const [thesis, setThesis] = useState('');
  const [aiFeedback, setAiFeedback] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  const topic = DEBATE_TOPICS.find((t) => t.id === activeId) || DEBATE_TOPICS[0];
  const thinkerA = getPhilosopherById(topic.thinkerAId);
  const thinkerB = getPhilosopherById(topic.thinkerBId);
  const isDone = progress.completedDebates.includes(topic.id);

  const selectDebate = (id: string) => {
    soundEngine.playCue('click');
    setActiveId(id);
    setAssumptionChoice(null);
    setFallacyChoice(null);
    setThesis('');
    setAiFeedback(null);
    setAiError(null);
  };

  const handleSubmitSynthesis = () => {
    if (!thesis.trim()) return;
    completeDebate(topic.id, thesis.trim(), [topic.title, thinkerA?.name || '', thinkerB?.name || '']);
  };

  const handleGetDebateFeedback = async () => {
    if (!thesis.trim() || aiLoading) return;
    setAiLoading(true);
    setAiError(null);
    try {
      const res = await fetch('/api/socratic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'debate_feedback',
          debateTitle: `${topic.title}: ${thinkerA?.name} vs ${thinkerB?.name}`,
          userMessage: thesis.trim(),
          stage: progress.stage,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAiError(data.error || 'Debate feedback endpoint unavailable.');
      } else {
        setAiFeedback(data.reply);
      }
    } catch {
      setAiError('Unable to reach server for optional debate feedback.');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2 border-b border-slate-800 pb-4">
        <p className="text-xs uppercase tracking-[0.18em] text-violet-300/80">
          Philosopher Debate Arena
        </p>
        <h1 className="font-display text-3xl font-semibold text-slate-100">
          Test Assumptions, Spot Fallacies &amp; Defend Your Thesis
        </h1>
        <p className="text-xs text-amber-200/90">
          All debates below are clearly labeled educational reconstructions synthesizing historical arguments—never claimed as literal verbatim transcripts.
        </p>
      </div>

      {/* Debate Selector */}
      <div className="flex flex-wrap gap-2">
        {DEBATE_TOPICS.map((d) => {
          const done = progress.completedDebates.includes(d.id);
          return (
            <button
              key={d.id}
              onClick={() => selectDebate(d.id)}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                d.id === topic.id
                  ? 'bg-violet-600 text-white'
                  : 'bg-[#0e111a] border border-slate-800 text-slate-300 hover:border-slate-600'
              }`}
            >
              {d.title}{done ? ' · Completed' : ''}
            </button>
          );
        })}
      </div>

      <div className="bg-[#0d1018] border border-slate-800 rounded-xl p-5 sm:p-6 space-y-6">
        <div className="space-y-1.5">
          <div className="text-xs text-slate-400">{topic.disclaimer}</div>
          <h2 className="font-display text-2xl font-semibold text-slate-100">{topic.topicQuestion}</h2>
        </div>

        {/* Competing Arguments */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#121623] border border-violet-500/30 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-violet-300">{thinkerA?.name}</span>
              {thinkerA && (
                <button
                  onClick={() => onOpenPhilosopher(thinkerA.id)}
                  className="text-xs text-slate-400 hover:text-white underline cursor-pointer"
                >
                  Profile
                </button>
              )}
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">“{topic.rounds.speakerAArgument}”</p>
          </div>

          <div className="p-4 rounded-xl bg-[#121623] border border-blue-500/30 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-blue-300">{thinkerB?.name}</span>
              {thinkerB && (
                <button
                  onClick={() => onOpenPhilosopher(thinkerB.id)}
                  className="text-xs text-slate-400 hover:text-white underline cursor-pointer"
                >
                  Profile
                </button>
              )}
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">“{topic.rounds.speakerBResponse}”</p>
          </div>
        </div>

        {/* Step 1: Identify Hidden Assumption */}
        <div className="space-y-3 pt-2 border-t border-slate-800">
          <h3 className="text-sm font-semibold text-slate-100">
            1. Identify the Hidden Assumption
          </h3>
          <p className="text-sm text-slate-300">{topic.rounds.hiddenAssumptionQuestion}</p>
          <div className="space-y-2">
            {topic.rounds.assumptionOptions.map((opt, idx) => {
              const right = idx === topic.rounds.correctAssumptionIndex;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    setAssumptionChoice(idx);
                    soundEngine.playCue(right ? 'insight' : 'error');
                  }}
                  className={`w-full min-h-[44px] text-left p-3.5 rounded-lg border text-xs sm:text-sm cursor-pointer ${
                    assumptionChoice === null
                      ? 'bg-[#121623] border-slate-800 hover:border-slate-600 text-slate-200'
                      : right
                      ? 'bg-emerald-950/40 border-emerald-500 text-emerald-100'
                      : assumptionChoice === idx
                      ? 'bg-rose-950/40 border-rose-500 text-rose-100'
                      : 'bg-[#121623] border-slate-800 text-slate-400'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Detect Logical Fallacy */}
        <div className="space-y-3 pt-2 border-t border-slate-800">
          <h3 className="text-sm font-semibold text-slate-100">
            2. Detect the Logical Fallacy
          </h3>
          <p className="text-sm text-amber-200/90 bg-[#121623] border border-slate-800 rounded-lg p-3">
            Faulty claim: {topic.rounds.fallacyCheck.statement}
          </p>
          <div className="space-y-2">
            {topic.rounds.fallacyCheck.options.map((opt, idx) => {
              const right = idx === topic.rounds.fallacyCheck.correctIndex;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    setFallacyChoice(idx);
                    soundEngine.playCue(right ? 'insight' : 'error');
                  }}
                  className={`w-full min-h-[44px] text-left p-3.5 rounded-lg border text-xs sm:text-sm cursor-pointer ${
                    fallacyChoice === null
                      ? 'bg-[#121623] border-slate-800 hover:border-slate-600 text-slate-200'
                      : right
                      ? 'bg-emerald-950/40 border-emerald-500 text-emerald-100'
                      : fallacyChoice === idx
                      ? 'bg-rose-950/40 border-rose-500 text-rose-100'
                      : 'bg-[#121623] border-slate-800 text-slate-400'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {fallacyChoice !== null && (
            <p className="text-xs text-slate-300">{topic.rounds.fallacyCheck.explanation}</p>
          )}
        </div>

        {/* Step 3: Construct & Defend or Revise Conclusion */}
        <div className="space-y-3 pt-2 border-t border-slate-800">
          <h3 className="text-sm font-semibold text-slate-100">
            3. Construct Your Argument
          </h3>
          <p className="text-sm text-slate-300">{topic.synthesisPrompt}</p>
          <textarea
            rows={3}
            value={thesis}
            onChange={(e) => setThesis(e.target.value)}
            placeholder="State your thesis, one piece of supporting reasoning, and one potential counterargument..."
            className="w-full p-3 rounded-lg bg-[#090b11] border border-slate-700 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-violet-500"
          />
          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleSubmitSynthesis}
              disabled={!thesis.trim()}
              className="min-h-[44px] px-5 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-40 text-white text-xs sm:text-sm font-medium cursor-pointer"
            >
              {isDone ? 'Update Debate Conclusion' : 'Record Debate Conclusion'}
            </button>
            <button
              onClick={handleGetDebateFeedback}
              disabled={!thesis.trim() || aiLoading}
              className="min-h-[44px] px-4 py-2 rounded-lg border border-blue-500/40 bg-blue-500/10 hover:bg-blue-500/20 disabled:opacity-40 text-blue-200 text-xs sm:text-sm cursor-pointer"
            >
              {aiLoading ? 'Analyzing Argument...' : 'Optional: Test Against Counter-Critique'}
            </button>
          </div>
          {aiError && <p className="text-xs text-amber-300">{aiError}</p>}
          {aiFeedback && (
            <div className="p-4 rounded-lg bg-[#121623] border border-blue-500/40 text-sm text-slate-200 leading-relaxed">
              {aiFeedback}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
