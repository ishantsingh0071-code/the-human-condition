import React, { useState } from 'react';
import { QUESTIONS } from '../data/questions';
import { getPhilosopherById } from '../data/philosophers';
import { useGameStore } from '../store/useGameStore';
import { QuestionCategory } from '../types/game';
import { soundEngine } from '../audio/soundEngine';

interface QuestionEngineScreenProps {
  onOpenPhilosopher: (id: string) => void;
}

const CATEGORIES: ('All' | QuestionCategory)[] = [
  'All',
  'Psychological',
  'Philosophical',
  'Scientific',
  'Mathematical',
  'Ethical',
  'Social',
  'Logical',
  'Technological',
  'Existential',
];

export const QuestionEngineScreen: React.FC<QuestionEngineScreenProps> = ({ onOpenPhilosopher }) => {
  const { progress, recordQuestionAnswer, addUnresolvedQuestion } = useGameStore();
  const [categoryFilter, setCategoryFilter] = useState<'All' | QuestionCategory>('All');
  const [selectedId, setSelectedId] = useState<string>(QUESTIONS[0].id);
  const [customNote, setCustomNote] = useState('');
  const [revising, setRevising] = useState(false);

  const filtered = QUESTIONS.filter((q) => categoryFilter === 'All' || q.category === categoryFilter);
  const activeQ = filtered.find((q) => q.id === selectedId) || filtered[0] || QUESTIONS[0];
  const savedAnswer = progress.answeredQuestions[activeQ.id];

  const handleChooseOption = (optIdx: number) => {
    const opt = activeQ.options?.[optIdx];
    if (!opt) return;
    const belief =
      opt.beliefAxis && opt.beliefPolarity
        ? {
            topic: activeQ.prompt.slice(0, 46) + '...',
            stance: opt.stanceTag || opt.text,
            axis: opt.beliefAxis,
            polarity: opt.beliefPolarity,
            worldId: activeQ.worldId,
          }
        : undefined;

    recordQuestionAnswer(
      activeQ.id,
      activeQ.prompt,
      opt.text,
      activeQ.worldId,
      activeQ.relevantConcepts,
      belief
    );
    setRevising(false);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2 border-b border-slate-800 pb-4">
        <p className="text-xs uppercase tracking-[0.18em] text-violet-300/80">
          The Question &amp; Challenge Engine
        </p>
        <h1 className="font-display text-3xl font-semibold text-slate-100">
          Examine Arguments, Never Personal Worth
        </h1>
        <p className="text-sm text-slate-400">
          Every answer reveals competing perspectives, counterarguments, real examples, and an option to revise your view anytime.
        </p>
      </div>

      {/* Category Filter Buttons */}
      <div className="flex flex-wrap gap-1.5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              soundEngine.playCue('click');
              setCategoryFilter(cat);
            }}
            className={`min-h-[38px] px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              categoryFilter === cat
                ? 'bg-violet-600 text-white'
                : 'bg-[#10131e] border border-slate-800 text-slate-300 hover:border-slate-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Question Selector List */}
        <div className="lg:col-span-4 space-y-2 max-h-[540px] overflow-y-auto pr-1">
          {filtered.map((q) => {
            const answered = Boolean(progress.answeredQuestions[q.id]);
            return (
              <button
                key={q.id}
                onClick={() => {
                  soundEngine.playCue('click');
                  setSelectedId(q.id);
                  setRevising(false);
                }}
                className={`w-full text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                  activeQ.id === q.id
                    ? 'bg-violet-500/15 border-violet-400/70'
                    : 'bg-[#0d1018] border-slate-800 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
                  <span>{q.category} · Stage {q.stage}</span>
                  <span>{answered ? 'Examined' : q.format}</span>
                </div>
                <p className="text-sm text-slate-100 leading-snug line-clamp-2">{q.prompt}</p>
              </button>
            );
          })}
        </div>

        {/* Active Question Workspace */}
        <div className="lg:col-span-8 bg-[#0d1018] border border-slate-800 rounded-xl p-5 sm:p-6 space-y-5">
          <div className="space-y-2">
            <div className="text-xs text-violet-300">
              {activeQ.category} · {activeQ.format} · Difficulty Stage {activeQ.stage}
            </div>
            <h2 className="font-display text-2xl font-semibold text-slate-100 leading-snug">
              {activeQ.prompt}
            </h2>
            {activeQ.context && (
              <p className="text-sm text-slate-400">{activeQ.context}</p>
            )}
          </div>

          {(!savedAnswer || revising) && activeQ.options && (
            <div className="space-y-2.5">
              {activeQ.options.map((opt, idx) => (
                <button
                  key={opt.id}
                  onClick={() => handleChooseOption(idx)}
                  className="w-full min-h-[48px] text-left p-4 rounded-lg bg-[#121623] border border-slate-700/80 hover:border-violet-400/80 hover:bg-violet-500/10 text-sm text-slate-200 transition-colors cursor-pointer"
                >
                  {opt.text}
                </button>
              ))}
            </div>
          )}

          {savedAnswer && !revising && (
            <div className="space-y-5">
              <div className="p-4 rounded-lg bg-[#121623] border border-violet-500/40 space-y-2">
                <div className="flex items-center justify-between text-xs text-violet-300">
                  <span>Your Position{savedAnswer.revised ? ' (Revised)' : ''}</span>
                  <button
                    onClick={() => setRevising(true)}
                    className="underline hover:text-white cursor-pointer"
                  >
                    Revise Answer
                  </button>
                </div>
                <p className="text-sm text-slate-100">{savedAnswer.answer}</p>
              </div>

              <div className="space-y-3 text-sm text-slate-300">
                <div>
                  <h3 className="text-xs uppercase tracking-wider text-slate-400 mb-1">Detailed Analysis</h3>
                  <p className="leading-relaxed text-slate-200">{activeQ.explanation}</p>
                </div>

                <div>
                  <h3 className="text-xs uppercase tracking-wider text-slate-400 mb-1">Relevant Concepts</h3>
                  <p className="text-violet-200 text-xs">{activeQ.relevantConcepts.join(' · ')}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="p-3.5 rounded-lg bg-[#10131e] border border-slate-800 space-y-1">
                    <div className="text-xs font-medium text-blue-300">Competing Perspectives</div>
                    {activeQ.competingPerspectives.map((p, i) => (
                      <p key={i} className="text-xs text-slate-300 leading-relaxed">{p}</p>
                    ))}
                  </div>
                  <div className="p-3.5 rounded-lg bg-[#10131e] border border-slate-800 space-y-1">
                    <div className="text-xs font-medium text-amber-300">Counterarguments</div>
                    {activeQ.counterarguments.map((c, i) => (
                      <p key={i} className="text-xs text-slate-300 leading-relaxed">{c}</p>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs uppercase tracking-wider text-slate-400 mb-1">Real-World Examples</h3>
                  <p className="text-xs text-slate-300">{activeQ.realWorldExamples.join(' ')}</p>
                </div>

                {activeQ.relatedPhilosopherIds.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="text-xs text-slate-400">Explore Thinkers:</span>
                    {activeQ.relatedPhilosopherIds.map((pid) => {
                      const p = getPhilosopherById(pid);
                      if (!p) return null;
                      return (
                        <button
                          key={pid}
                          onClick={() => onOpenPhilosopher(pid)}
                          className="min-h-[34px] px-3 py-1 rounded border border-slate-700 hover:border-violet-400 text-xs text-slate-200 cursor-pointer"
                        >
                          {p.name}
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className="p-3.5 rounded-lg bg-[#0b0d14] border border-slate-800 space-y-2">
                  <div className="text-xs text-slate-400">Further Question to Carry Forward:</div>
                  <p className="text-sm text-violet-200 italic">{activeQ.furtherQuestions[0]}</p>
                  <button
                    onClick={() => addUnresolvedQuestion(activeQ.furtherQuestions[0])}
                    className="text-xs text-blue-300 hover:underline cursor-pointer"
                  >
                    + Pin to Unresolved Questions in Thought Archive
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Optional Personal Reasoning Note */}
          <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder="Write your own argument or objection..."
              className="flex-1 min-h-[42px] px-3 rounded-lg bg-[#090b11] border border-slate-700 text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-violet-500"
            />
            <button
              onClick={() => {
                if (!customNote.trim()) return;
                recordQuestionAnswer(
                  activeQ.id,
                  activeQ.prompt,
                  customNote.trim(),
                  activeQ.worldId,
                  activeQ.relevantConcepts
                );
                setCustomNote('');
              }}
              disabled={!customNote.trim()}
              className="min-h-[42px] px-4 rounded-lg border border-slate-700 hover:border-violet-400 disabled:opacity-40 text-xs font-medium text-slate-200 cursor-pointer whitespace-nowrap"
            >
              Record Custom Argument
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
