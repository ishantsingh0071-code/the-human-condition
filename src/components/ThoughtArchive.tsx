import React, { useState } from 'react';
import { Trash2, Plus } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import { getPhilosopherById } from '../data/philosophers';

interface ThoughtArchiveProps {
  onOpenPhilosopher: (id: string) => void;
}

export const ThoughtArchive: React.FC<ThoughtArchiveProps> = ({ onOpenPhilosopher }) => {
  const { progress, addUnresolvedQuestion, removeUnresolvedQuestion, addReflection } = useGameStore();
  const [newQuestion, setNewQuestion] = useState('');
  const [journalTitle, setJournalTitle] = useState('');
  const [journalBody, setJournalBody] = useState('');

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim()) return;
    addUnresolvedQuestion(newQuestion);
    setNewQuestion('');
  };

  const handleAddJournal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!journalBody.trim()) return;
    addReflection(journalTitle.trim() || 'Independent Reflection', journalBody.trim(), 'crossroads', ['Personal Reflection']);
    setJournalTitle('');
    setJournalBody('');
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2 border-b border-slate-800 pb-4">
        <p className="text-xs uppercase tracking-[0.18em] text-violet-300/80">
          Persistent Memory · The Thought Archive
        </p>
        <h1 className="font-display text-3xl font-semibold text-slate-100">
          Timeline of Your Evolving Understanding
        </h1>
        <p className="text-sm text-slate-400">
          Records every question examined, position revised, concept learned, and open mystery you continue carrying.
        </p>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
        <div className="p-4 rounded-xl bg-[#0d1018] border border-slate-800">
          <div className="font-mono-tabular text-2xl font-semibold text-slate-100">
            {Object.keys(progress.answeredQuestions).length}
          </div>
          <div className="text-xs text-slate-400 mt-1">Questions Examined</div>
        </div>
        <div className="p-4 rounded-xl bg-[#0d1018] border border-slate-800">
          <div className="font-mono-tabular text-2xl font-semibold text-violet-300">
            {progress.studiedPhilosophers.length}
          </div>
          <div className="text-xs text-slate-400 mt-1">Philosophers Studied</div>
        </div>
        <div className="p-4 rounded-xl bg-[#0d1018] border border-slate-800">
          <div className="font-mono-tabular text-2xl font-semibold text-blue-300">
            {progress.discoveredConcepts.length}
          </div>
          <div className="text-xs text-slate-400 mt-1">Concepts Learned</div>
        </div>
        <div className="p-4 rounded-xl bg-[#0d1018] border border-slate-800">
          <div className="font-mono-tabular text-2xl font-semibold text-emerald-300">
            {progress.completedChapters.length}
          </div>
          <div className="text-xs text-slate-400 mt-1">Chapters Completed</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Timeline Feed + New Entry */}
        <div className="lg:col-span-7 space-y-5">
          <form onSubmit={handleAddJournal} className="p-5 rounded-xl bg-[#0d1018] border border-slate-800 space-y-3">
            <h2 className="text-sm font-semibold text-slate-100">Add a New Journal Reflection</h2>
            <input
              type="text"
              value={journalTitle}
              onChange={(e) => setJournalTitle(e.target.value)}
              placeholder="Title or topic (optional)"
              className="w-full min-h-[42px] px-3 rounded-lg bg-[#090b11] border border-slate-700 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-violet-500"
            />
            <textarea
              rows={3}
              value={journalBody}
              onChange={(e) => setJournalBody(e.target.value)}
              placeholder="Write a thought, realization, or argument you want to remember..."
              className="w-full p-3 rounded-lg bg-[#090b11] border border-slate-700 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-violet-500"
            />
            <button
              type="submit"
              disabled={!journalBody.trim()}
              className="min-h-[42px] px-5 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-40 text-white text-xs font-medium cursor-pointer"
            >
              Record Entry
            </button>
          </form>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-semibold text-slate-100">Thinking Timeline</h2>
            {progress.thoughtArchive.length === 0 ? (
              <p className="text-sm text-slate-400 p-4 rounded-xl bg-[#0d1018] border border-slate-800">
                Your timeline grows as you answer questions, debate thinkers, resolve Belief Map tensions, and complete world reflections.
              </p>
            ) : (
              <div className="space-y-3">
                {progress.thoughtArchive.map((entry) => (
                  <div key={entry.id} className="p-4 rounded-xl bg-[#0d1018] border border-slate-800 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <span className="uppercase tracking-wider text-violet-300">
                        {entry.type.replace('_', ' ')} · {entry.worldId}
                      </span>
                      <span className="tabular-nums">
                        {new Date(entry.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-slate-100">{entry.title}</h3>
                    <p className="text-sm text-slate-300 whitespace-pre-line leading-relaxed">
                      {entry.userAnswer}
                    </p>
                    {entry.revisedFrom && (
                      <p className="text-xs text-amber-200/80 pt-1">
                        Earlier view revised from: “{entry.revisedFrom}”
                      </p>
                    )}
                    {entry.concepts.length > 0 && (
                      <p className="text-xs text-slate-500 pt-1">{entry.concepts.join(' · ')}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Unresolved Questions & Studied Concepts/Thinkers */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-5 rounded-xl bg-[#0d1018] border border-slate-800 space-y-3">
            <h2 className="text-base font-semibold text-slate-100">Unresolved Questions</h2>
            <p className="text-xs text-slate-400">
              Questions worth living with even before finding tidy answers.
            </p>
            <form onSubmit={handleAddQuestion} className="flex gap-2">
              <input
                type="text"
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                placeholder="Add your own open question..."
                className="flex-1 min-h-[42px] px-3 rounded-lg bg-[#090b11] border border-slate-700 text-xs sm:text-sm text-slate-100 focus:outline-none focus:border-violet-500"
              />
              <button
                type="submit"
                aria-label="Add unresolved question"
                className="min-w-[42px] min-h-[42px] flex items-center justify-center rounded-lg bg-blue-600 hover:bg-blue-500 text-white cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </form>
            <ul className="space-y-2 pt-1">
              {progress.unresolvedQuestions.map((q) => (
                <li
                  key={q}
                  className="p-3 rounded-lg bg-[#121623] border border-slate-800 flex items-start justify-between gap-2 text-xs sm:text-sm text-slate-200"
                >
                  <span>{q}</span>
                  <button
                    onClick={() => removeUnresolvedQuestion(q)}
                    aria-label="Remove question"
                    className="text-slate-500 hover:text-rose-300 shrink-0 p-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-5 rounded-xl bg-[#0d1018] border border-slate-800 space-y-3">
            <h2 className="text-base font-semibold text-slate-100">Studied Philosophers</h2>
            {progress.studiedPhilosophers.length === 0 ? (
              <p className="text-xs text-slate-400">Visit The Library of Existence to study thinkers.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {progress.studiedPhilosophers.map((pid) => {
                  const p = getPhilosopherById(pid);
                  if (!p) return null;
                  return (
                    <button
                      key={pid}
                      onClick={() => onOpenPhilosopher(pid)}
                      className="min-h-[34px] px-3 py-1 rounded-md border border-slate-700 hover:border-violet-400 text-xs text-slate-200 cursor-pointer"
                    >
                      {p.name}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
