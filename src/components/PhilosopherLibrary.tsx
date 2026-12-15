import React, { useMemo, useState } from 'react';
import { Search, Scale, Clock, BookOpen, ArrowLeft } from 'lucide-react';
import {
  PHILOSOPHERS,
  PHILOSOPHER_TRADITIONS,
  FLAGSHIP_COMPARISONS,
  getPhilosopherById,
} from '../data/philosophers';
import { LearningDepth, PhilosopherProfile, PhilosopherTradition } from '../types/game';
import { useGameStore } from '../store/useGameStore';
import { soundEngine } from '../audio/soundEngine';

interface PhilosopherLibraryProps {
  initialPhilosopherId?: string | null;
  onGoToDebates: () => void;
}

export const PhilosopherLibrary: React.FC<PhilosopherLibraryProps> = ({
  initialPhilosopherId,
  onGoToDebates,
}) => {
  const { progress, markPhilosopherStudied, addReflection } = useGameStore();
  const [viewMode, setViewMode] = useState<'database' | 'timeline' | 'compare'>('database');
  const [search, setSearch] = useState('');
  const [tradition, setTradition] = useState<'All' | PhilosopherTradition>('All');
  const [selectedId, setSelectedId] = useState<string | null>(initialPhilosopherId || null);
  const [depth, setDepth] = useState<LearningDepth>('beginner');
  const [quizSelection, setQuizSelection] = useState<number | null>(null);
  const [advancedResponse, setAdvancedResponse] = useState('');
  const [advancedSaved, setAdvancedSaved] = useState(false);

  // Comparison state
  const [compareA, setCompareA] = useState<string>('nietzsche');
  const [compareB, setCompareB] = useState<string>('camus');
  const [compareTopic, setCompareTopic] = useState<keyof PhilosopherProfile['comparisonPositions']>('meaningOfLife');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PHILOSOPHERS.filter((p) => {
      const matchTrad = tradition === 'All' || p.tradition === tradition;
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q) ||
        p.majorConcepts.some((c) => c.term.toLowerCase().includes(q));
      return matchTrad && matchSearch;
    });
  }, [search, tradition]);

  const sortedTimeline = useMemo(
    () => [...PHILOSOPHERS].sort((a, b) => a.eraYear - b.eraYear),
    []
  );

  const selectedPhilosopher = selectedId ? getPhilosopherById(selectedId) : null;

  const openProfile = (id: string) => {
    soundEngine.playCue('click');
    setSelectedId(id);
    setDepth('beginner');
    setQuizSelection(null);
    setAdvancedResponse('');
    setAdvancedSaved(false);
    markPhilosopherStudied(id);
  };

  if (selectedPhilosopher) {
    const p = selectedPhilosopher;
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <button
            onClick={() => {
              soundEngine.playCue('click');
              setSelectedId(null);
            }}
            className="min-h-[40px] inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All {PHILOSOPHERS.length} Philosophers</span>
          </button>

          {/* 3-Level Learning System Switch */}
          <div className="flex items-center gap-1 p-1 bg-[#0e111a] border border-slate-800 rounded-lg">
            {(['beginner', 'intermediate', 'advanced'] as LearningDepth[]).map((lvl) => (
              <button
                key={lvl}
                onClick={() => {
                  soundEngine.playCue('click');
                  setDepth(lvl);
                }}
                className={`min-h-[36px] px-3 py-1 rounded text-xs font-medium capitalize transition-colors cursor-pointer ${
                  depth === lvl ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* Profile Header */}
        <div className="space-y-2">
          <div className="text-xs text-violet-300">
            {p.tradition} · {p.period} · {p.origin}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-slate-100">
            {p.name}
          </h1>
          <p className="text-base text-slate-300 leading-relaxed max-w-3xl">{p.summary}</p>
        </div>

        {/* Level-specific Learning Track */}
        <div className="p-5 rounded-xl bg-[#101421] border border-violet-500/35 space-y-4">
          <div className="text-xs uppercase tracking-wider text-violet-300 font-medium">
            {depth} Learning Track
          </div>

          {depth === 'beginner' && (
            <div className="space-y-4 text-sm">
              <p className="text-slate-100 leading-relaxed">{p.levels.beginner.simpleIdea}</p>
              <div className="p-3.5 rounded-lg bg-[#0b0e17] border border-slate-800">
                <span className="text-xs text-blue-300 font-medium">Everyday Example: </span>
                <span className="text-slate-300">{p.levels.beginner.everydayExample}</span>
              </div>
              <p className="text-xs text-slate-400">
                Key Term: <strong className="text-slate-200">{p.levels.beginner.keyTerm}</strong>
              </p>

              <div className="pt-2 border-t border-slate-800 space-y-2">
                <p className="text-sm font-medium text-slate-100">{p.levels.beginner.checkQuestion}</p>
                <div className="space-y-2">
                  {p.levels.beginner.checkOptions.map((opt, idx) => {
                    const right = idx === p.levels.beginner.correctIndex;
                    return (
                      <button
                        key={idx}
                        onClick={() => {
                          setQuizSelection(idx);
                          soundEngine.playCue(right ? 'insight' : 'error');
                        }}
                        className={`w-full min-h-[42px] text-left px-3.5 py-2 rounded-lg border text-xs sm:text-sm cursor-pointer ${
                          quizSelection === null
                            ? 'bg-[#0b0e17] border-slate-700 text-slate-200 hover:border-violet-400'
                            : right
                            ? 'bg-emerald-950/40 border-emerald-500 text-emerald-100'
                            : quizSelection === idx
                            ? 'bg-rose-950/40 border-rose-500 text-rose-100'
                            : 'bg-[#0b0e17] border-slate-800 text-slate-400'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {quizSelection !== null && (
                  <p className="text-xs text-slate-300 pt-1">{p.levels.beginner.checkExplanation}</p>
                )}
              </div>
            </div>
          )}

          {depth === 'intermediate' && (
            <div className="space-y-3 text-sm text-slate-300">
              <p><strong className="text-slate-100">Argument Structure:</strong> {p.levels.intermediate.argumentStructure}</p>
              <p><strong className="text-slate-100">Real-World Application:</strong> {p.levels.intermediate.realWorldApplication}</p>
              <p><strong className="text-slate-100">Comparison Note:</strong> {p.levels.intermediate.comparisonNote}</p>
              <p className="text-violet-200 italic pt-1">{p.levels.intermediate.criticalPrompt}</p>
            </div>
          )}

          {depth === 'advanced' && (
            <div className="space-y-3 text-sm text-slate-300">
              <p><strong className="text-slate-100">Competing Theories:</strong> {p.levels.advanced.competingTheory}</p>
              <p><strong className="text-slate-100">Logical Tension:</strong> {p.levels.advanced.logicalTension}</p>
              <p><strong className="text-slate-100">Historical Criticism:</strong> {p.levels.advanced.historicalCritique}</p>
              <div className="pt-2 space-y-2">
                <p className="text-xs text-violet-200">{p.levels.advanced.problemPrompt}</p>
                <textarea
                  rows={2}
                  value={advancedResponse}
                  onChange={(e) => setAdvancedResponse(e.target.value)}
                  placeholder="Write your independent philosophical argument or critique..."
                  className="w-full p-3 rounded-lg bg-[#090b11] border border-slate-700 text-sm text-slate-100 focus:outline-none focus:border-violet-500"
                />
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      addReflection(`Critique of ${p.name}`, advancedResponse, 'library', [p.name]);
                      setAdvancedSaved(true);
                    }}
                    disabled={!advancedResponse.trim()}
                    className="min-h-[38px] px-4 rounded bg-violet-600 hover:bg-violet-500 disabled:opacity-40 text-white text-xs font-medium cursor-pointer"
                  >
                    Save Argument to Archive
                  </button>
                  {advancedSaved && <span className="text-xs text-emerald-300">Saved</span>}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Complete 20-Point Educational Profile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
          <div className="p-5 rounded-xl bg-[#0d1018] border border-slate-800 space-y-3">
            <h2 className="font-display text-xl font-semibold text-slate-100">Life &amp; Historical Context</h2>
            <p className="text-slate-300"><strong className="text-slate-100">Biography:</strong> {p.biography}</p>
            <p className="text-slate-300"><strong className="text-slate-100">Early Life &amp; Context:</strong> {p.childhoodAndContext}</p>
            <p className="text-slate-300"><strong className="text-slate-100">Historical Environment:</strong> {p.historicalEnvironment}</p>
            <p className="text-slate-300"><strong className="text-slate-100">Major Influences:</strong> {p.influences.join(', ')}</p>
            <p className="text-slate-300"><strong className="text-slate-100">Intellectual Evolution:</strong> {p.intellectualDevelopment}</p>
          </div>

          <div className="p-5 rounded-xl bg-[#0d1018] border border-slate-800 space-y-3">
            <h2 className="font-display text-xl font-semibold text-slate-100">Core Beliefs &amp; Major Works</h2>
            <ul className="list-disc list-inside space-y-1 text-slate-300">
              {p.mainBeliefs.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
            <div>
              <strong className="text-slate-100">Key Concepts:</strong>
              {p.majorConcepts.map((c, i) => (
                <p key={i} className="text-slate-300 mt-1">
                  <span className="text-violet-300 font-medium">{c.term}:</span> {c.explanation}
                </p>
              ))}
            </div>
            <p className="text-slate-300"><strong className="text-slate-100">Important Works:</strong> {p.importantWorks.join(' · ')}</p>
          </div>

          <div className="p-5 rounded-xl bg-[#0d1018] border border-slate-800 space-y-3">
            <h2 className="font-display text-xl font-semibold text-slate-100">Arguments &amp; Real Examples</h2>
            <p className="text-slate-300"><strong className="text-slate-100">Key Argument:</strong> {p.keyArguments.join(' ')}</p>
            <p className="text-slate-300"><strong className="text-slate-100">Concrete Example:</strong> {p.realExamples.join(' ')}</p>
            <p className="text-slate-300"><strong className="text-slate-100">Historical Influence:</strong> {p.historicalInfluence}</p>
            <p className="text-slate-300"><strong className="text-slate-100">Modern Applications:</strong> {p.modernApplications.join(' · ')}</p>
          </div>

          <div className="p-5 rounded-xl bg-[#0d1018] border border-slate-800 space-y-3">
            <h2 className="font-display text-xl font-semibold text-slate-100">Criticism &amp; Further Reading</h2>
            <p className="text-slate-300"><strong className="text-slate-100">Opposing Perspectives:</strong> {p.opposingPerspectives.join(' ')}</p>
            <p className="text-slate-300"><strong className="text-slate-100">Criticisms &amp; Limits:</strong> {p.criticisms.join(' ')}</p>
            <p className="text-amber-200/90"><strong>Common Misunderstanding:</strong> {p.commonMisunderstandings.join(' ')}</p>
            <p className="text-slate-300"><strong className="text-slate-100">Recommended Reading:</strong> {p.recommendedReading.join(' · ')}</p>
          </div>
        </div>
      </div>
    );
  }

  const thinkerA = getPhilosopherById(compareA);
  const thinkerB = getPhilosopherById(compareB);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-[0.18em] text-violet-300/80">
            World II · The Library of Existence
          </p>
          <h1 className="font-display text-3xl font-semibold text-slate-100">
            Philosopher Archive ({PHILOSOPHERS.length} Thinkers)
          </h1>
          <p className="text-sm text-slate-400">
            Studied {progress.studiedPhilosophers.length} / {PHILOSOPHERS.length} thinkers across nine global traditions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              soundEngine.playCue('click');
              setViewMode('database');
            }}
            className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer ${
              viewMode === 'database' ? 'bg-violet-600 text-white' : 'bg-[#0e111a] border border-slate-800 text-slate-300'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Thinkers</span>
          </button>
          <button
            onClick={() => {
              soundEngine.playCue('click');
              setViewMode('timeline');
            }}
            className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer ${
              viewMode === 'timeline' ? 'bg-violet-600 text-white' : 'bg-[#0e111a] border border-slate-800 text-slate-300'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Timeline</span>
          </button>
          <button
            onClick={() => {
              soundEngine.playCue('click');
              setViewMode('compare');
            }}
            className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer ${
              viewMode === 'compare' ? 'bg-violet-600 text-white' : 'bg-[#0e111a] border border-slate-800 text-slate-300'
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
            <span>Compare</span>
          </button>
          <button
            onClick={() => {
              soundEngine.playCue('click');
              onGoToDebates();
            }}
            className="min-h-[40px] px-3.5 py-1.5 rounded-lg border border-blue-500/40 bg-blue-500/10 text-xs font-medium text-blue-200 hover:bg-blue-500/20 cursor-pointer"
          >
            Debate Arena →
          </button>
        </div>
      </div>

      {viewMode === 'database' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search any philosopher, concept, or origin..."
                className="w-full min-h-[44px] pl-9 pr-3 rounded-lg bg-[#0d1018] border border-slate-800 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-violet-500"
              />
            </div>
            <select
              value={tradition}
              onChange={(e) => setTradition(e.target.value as 'All' | PhilosopherTradition)}
              className="min-h-[44px] px-3 rounded-lg bg-[#0d1018] border border-slate-800 text-sm text-slate-200 focus:outline-none focus:border-violet-500"
            >
              <option value="All">All Traditions ({PHILOSOPHERS.length})</option>
              {PHILOSOPHER_TRADITIONS.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((p) => {
              const studied = progress.studiedPhilosophers.includes(p.id);
              return (
                <button
                  key={p.id}
                  onClick={() => openProfile(p.id)}
                  className="text-left p-4 rounded-xl bg-[#0d1018] border border-slate-800 hover:border-violet-500/50 transition-colors space-y-2 cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>{p.tradition}</span>
                    <span>{studied ? 'Studied' : p.period}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-slate-100">{p.name}</h3>
                  <p className="text-xs text-slate-400">{p.origin}</p>
                  <p className="text-sm text-slate-300 line-clamp-2 leading-relaxed">{p.summary}</p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {viewMode === 'timeline' && (
        <div className="space-y-3">
          <p className="text-sm text-slate-400">
            Chronological arc of human inquiry from ancient Upanishadic &amp; Greek debate to contemporary thinkers:
          </p>
          <div className="space-y-2 max-h-[600px] overflow-y-auto pr-2">
            {sortedTimeline.map((p) => (
              <button
                key={p.id}
                onClick={() => openProfile(p.id)}
                className="w-full text-left p-3.5 rounded-lg bg-[#0d1018] border border-slate-800 hover:border-violet-400/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer"
              >
                <div>
                  <span className="font-mono-tabular text-xs text-violet-300 mr-3">{p.period}</span>
                  <span className="text-sm font-semibold text-slate-100">{p.name}</span>
                  <span className="text-xs text-slate-400 ml-2">({p.origin})</span>
                </div>
                <span className="text-xs text-slate-400 shrink-0">{p.tradition} →</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {viewMode === 'compare' && (
        <div className="space-y-6">
          {/* Flagship Curated Pairs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {FLAGSHIP_COMPARISONS.map((pair) => (
              <button
                key={pair.id}
                onClick={() => {
                  soundEngine.playCue('click');
                  setCompareA(pair.philosopherAId);
                  setCompareB(pair.philosopherBId);
                }}
                className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                  compareA === pair.philosopherAId && compareB === pair.philosopherBId
                    ? 'bg-violet-500/15 border-violet-400'
                    : 'bg-[#0d1018] border-slate-800 hover:border-slate-600'
                }`}
              >
                <div className="text-sm font-semibold text-slate-100">{pair.title}</div>
                <div className="text-xs text-slate-400 mt-0.5">{pair.subtitle}</div>
              </button>
            ))}
          </div>

          {/* Custom Pair & Topic Selector */}
          <div className="p-5 rounded-xl bg-[#0d1018] border border-slate-800 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select
                value={compareA}
                onChange={(e) => setCompareA(e.target.value)}
                className="min-h-[44px] px-3 rounded-lg bg-[#090b11] border border-slate-700 text-sm text-slate-100"
              >
                {PHILOSOPHERS.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
              <select
                value={compareTopic}
                onChange={(e) => setCompareTopic(e.target.value as keyof PhilosopherProfile['comparisonPositions'])}
                className="min-h-[44px] px-3 rounded-lg bg-[#090b11] border border-slate-700 text-sm text-violet-200"
              >
                <option value="meaningOfLife">Topic: Meaning of Life &amp; Purpose</option>
                <option value="humanNature">Topic: Human Nature</option>
                <option value="truthAndKnowledge">Topic: Truth &amp; Knowledge</option>
                <option value="moralityAndPower">Topic: Morality, Society &amp; Power</option>
                <option value="freedom">Topic: Freedom</option>
                <option value="consciousnessAndReality">Topic: Consciousness &amp; Reality</option>
              </select>
              <select
                value={compareB}
                onChange={(e) => setCompareB(e.target.value)}
                className="min-h-[44px] px-3 rounded-lg bg-[#090b11] border border-slate-700 text-sm text-slate-100"
              >
                {PHILOSOPHERS.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>

            {thinkerA && thinkerB && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-lg bg-[#121623] border border-slate-800 space-y-2">
                  <div className="text-xs text-violet-300">{thinkerA.tradition} · {thinkerA.period}</div>
                  <h3 className="font-display text-xl font-semibold text-slate-100">{thinkerA.name}</h3>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {thinkerA.comparisonPositions[compareTopic]}
                  </p>
                  <button
                    onClick={() => openProfile(thinkerA.id)}
                    className="text-xs text-violet-300 hover:underline cursor-pointer"
                  >
                    Read Full Profile →
                  </button>
                </div>

                <div className="p-4 rounded-lg bg-[#121623] border border-slate-800 space-y-2">
                  <div className="text-xs text-blue-300">{thinkerB.tradition} · {thinkerB.period}</div>
                  <h3 className="font-display text-xl font-semibold text-slate-100">{thinkerB.name}</h3>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {thinkerB.comparisonPositions[compareTopic]}
                  </p>
                  <button
                    onClick={() => openProfile(thinkerB.id)}
                    className="text-xs text-blue-300 hover:underline cursor-pointer"
                  >
                    Read Full Profile →
                  </button>
                </div>
              </div>
            )}

            {/* Show curated similarities/disagreements if a flagship pair is active */}
            {FLAGSHIP_COMPARISONS.filter(
              (c) =>
                (c.philosopherAId === compareA && c.philosopherBId === compareB) ||
                (c.philosopherAId === compareB && c.philosopherBId === compareA)
            ).map((match) => (
              <div key={match.id} className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-800 text-xs">
                <div className="space-y-1">
                  <div className="font-semibold text-emerald-300">Shared Ground</div>
                  {match.similarities.map((s, i) => <p key={i} className="text-slate-300">• {s}</p>)}
                </div>
                <div className="space-y-1">
                  <div className="font-semibold text-amber-300">Core Disagreements</div>
                  {match.disagreements.map((d, i) => <p key={i} className="text-slate-300">• {d}</p>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
