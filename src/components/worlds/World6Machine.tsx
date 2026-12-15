import React, { useMemo, useState } from 'react';
import { Play, RotateCcw, CheckCircle2, AlertCircle } from 'lucide-react';
import { CHAPTERS } from '../../data/chapters';
import { ChapterEngine } from '../ChapterEngine';
import { useGameStore } from '../../store/useGameStore';
import { soundEngine } from '../../audio/soundEngine';

interface World6MachineProps {
  onOpenPhilosopher: (id: string) => void;
}

interface CodingChallenge {
  id: string;
  title: string;
  concept: string;
  prompt: string;
  fnName: string;
  starterCode: string;
  solutionCode: string;
  runTests: (fn: (...args: unknown[]) => unknown) => { name: string; pass: boolean; detail: string }[];
  explanation: string;
}

const CODING_CHALLENGES: CodingChallenge[] = [
  {
    id: 'code_debug_even',
    title: 'Challenge 1 · Debugging Loop Logic',
    concept: 'Conditionals, Modulo & Off-By-One Errors',
    prompt:
      'Fix the bug in `sumAboveThreshold(nums, minVal)`: it should sum all EVEN numbers strictly greater than `minVal`, but currently uses `>=` and checks odd numbers (`!== 0`).',
    fnName: 'sumAboveThreshold',
    starterCode: `function sumAboveThreshold(nums, minVal) {
  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    // BUG 1: checks odd instead of even (n % 2 === 0)
    // BUG 2: uses >= instead of strictly greater (>)
    if (nums[i] % 2 !== 0 && nums[i] >= minVal) {
      total += nums[i];
    }
  }
  return total;
}`,
    solutionCode: `function sumAboveThreshold(nums, minVal) {
  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] % 2 === 0 && nums[i] > minVal) {
      total += nums[i];
    }
  }
  return total;
}`,
    runTests: (fn) => {
      const f = fn as (nums: number[], minVal: number) => number;
      const cases = [
        { input: [[2, 4, 5, 6, 8], 4], expected: 14, label: 'sumAboveThreshold([2,4,5,6,8], 4) === 14' },
        { input: [[1, 3, 7], 0], expected: 0, label: 'sumAboveThreshold([1,3,7], 0) === 0' },
        { input: [[10, 12, 15], 9], expected: 22, label: 'sumAboveThreshold([10,12,15], 9) === 22' },
      ];
      return cases.map((c) => {
        const actual = f(c.input[0] as number[], c.input[1] as number);
        return {
          name: c.label,
          pass: actual === c.expected,
          detail: `Returned ${JSON.stringify(actual)} (expected ${c.expected})`,
        };
      });
    },
    explanation:
      'Fixing modulo parity (`% 2 === 0`) and strict inequality (`>`) eliminates subtle boundary bugs—one of the most common sources of software failure.',
  },
  {
    id: 'code_binary_search',
    title: 'Challenge 2 · Binary Search Algorithm',
    concept: 'Divide-and-Conquer O(log n) Efficiency',
    prompt:
      'Complete `binarySearch(sortedArr, target)` to return the index of `target` in `sortedArr`, or `-1` if missing. Currently the right-half update is missing.',
    fnName: 'binarySearch',
    starterCode: `function binarySearch(sortedArr, target) {
  let low = 0;
  let high = sortedArr.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (sortedArr[mid] === target) return mid;
    if (sortedArr[mid] < target) {
      // TODO: move low past mid!
      return -1;
    } else {
      high = mid - 1;
    }
  }
  return -1;
}`,
    solutionCode: `function binarySearch(sortedArr, target) {
  let low = 0;
  let high = sortedArr.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (sortedArr[mid] === target) return mid;
    if (sortedArr[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return -1;
}`,
    runTests: (fn) => {
      const f = fn as (arr: number[], t: number) => number;
      const arr = [3, 8, 14, 21, 34, 55, 89];
      const cases = [
        { t: 55, expected: 5, label: 'Find 55 in upper half -> index 5' },
        { t: 3, expected: 0, label: 'Find 3 at start -> index 0' },
        { t: 40, expected: -1, label: 'Missing value 40 -> -1' },
      ];
      return cases.map((c) => {
        const actual = f(arr, c.t);
        return {
          name: c.label,
          pass: actual === c.expected,
          detail: `Returned ${JSON.stringify(actual)} (expected ${c.expected})`,
        };
      });
    },
    explanation:
      'Setting `low = mid + 1` discards the left half whenever `sortedArr[mid] < target`. Halving each iteration reduces worst-case checks on 1,000,000 items to just 20 comparisons!',
  },
  {
    id: 'code_fair_audit',
    title: 'Challenge 3 · Algorithmic Fairness Audit',
    concept: 'Removing Biased Proxy Features in Automated Scoring',
    prompt:
      'Edit `fairScore(candidate)` so it scores strictly on relevant merit (`skill * 0.7 + reliability * 0.3`) and removes the discriminatory `zipCodeBonus` proxy bias.',
    fnName: 'fairScore',
    starterCode: `function fairScore(candidate) {
  // candidate has { skill, reliability, zipCodeBonus }
  // Remove zipCodeBonus so neighborhood does not bias merit score
  return Math.round(candidate.skill * 0.6 + candidate.reliability * 0.2 + candidate.zipCodeBonus * 0.2);
}`,
    solutionCode: `function fairScore(candidate) {
  return Math.round(candidate.skill * 0.7 + candidate.reliability * 0.3);
}`,
    runTests: (fn) => {
      const f = fn as (c: { skill: number; reliability: number; zipCodeBonus: number }) => number;
      const a = { skill: 90, reliability: 80, zipCodeBonus: 0 };
      const b = { skill: 90, reliability: 80, zipCodeBonus: 100 };
      const scoreA = f(a);
      const scoreB = f(b);
      return [
        {
          name: 'Identical skill/reliability must receive identical scores regardless of zipCodeBonus',
          pass: scoreA === scoreB,
          detail: `District A: ${scoreA}, District B: ${scoreB}`,
        },
        {
          name: 'Merit formula equals Math.round(90*0.7 + 80*0.3) = 87',
          pass: scoreA === 87,
          detail: `Computed ${scoreA} (expected 87)`,
        },
      ];
    },
    explanation:
      'Removing correlated socioeconomic proxies (`zipCodeBonus`) keeps automated decisions anchored strictly on transparent, job-relevant criteria—linking code directly to World 3: The Society.',
  },
];

// Simple labeled 2D points for Perceptron simulator (x: Curiosity/Logic, y: Empathy/Evidence)
const PERCEPTRON_SAMPLES = [
  { x: 0.2, y: 0.3, label: 0 },
  { x: 0.3, y: 0.7, label: 0 },
  { x: 0.4, y: 0.4, label: 0 },
  { x: 0.7, y: 0.6, label: 1 },
  { x: 0.85, y: 0.75, label: 1 },
  { x: 0.75, y: 0.4, label: 1 },
];

export const World6Machine: React.FC<World6MachineProps> = ({ onOpenPhilosopher }) => {
  const { setCrossWorldFlag, completeInteractiveLab, addBeliefNode, addReflection } = useGameStore();
  const [tab, setTab] = useState<'code' | 'neural' | 'ethics' | 'chapters'>('code');

  // Interactive Code Sandbox state
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [codeMap, setCodeMap] = useState<Record<string, string>>(() =>
    Object.fromEntries(CODING_CHALLENGES.map((c) => [c.id, c.starterCode]))
  );
  const [testResults, setTestResults] = useState<{ name: string; pass: boolean; detail: string }[] | null>(null);
  const [runtimeError, setRuntimeError] = useState<string | null>(null);
  const [solvedChallenges, setSolvedChallenges] = useState<string[]>([]);

  // Perceptron Tuner state
  const [w1, setW1] = useState(1.2);
  const [w2, setW2] = useState(0.5);
  const [bias, setBias] = useState(-0.9);

  // Ethics state
  const [ethicsChoice, setEthicsChoice] = useState<'human' | 'ai' | null>(null);

  const machineChapters = CHAPTERS.filter((c) => c.worldId === 'machine');
  const activeChallenge = CODING_CHALLENGES[challengeIdx];
  const currentCode = codeMap[activeChallenge.id] ?? activeChallenge.starterCode;

  const runChallengeCode = () => {
    setRuntimeError(null);
    try {
      const factory = new Function(`"use strict";\n${currentCode}\nreturn typeof ${activeChallenge.fnName} === 'function' ? ${activeChallenge.fnName} : null;`);
      const userFn = factory();
      if (typeof userFn !== 'function') {
        setRuntimeError(`Could not find function "${activeChallenge.fnName}". Keep its name intact.`);
        setTestResults(null);
        soundEngine.playCue('error');
        return;
      }
      const results = activeChallenge.runTests(userFn);
      setTestResults(results);
      const allPassed = results.every((r) => r.pass);
      soundEngine.playCue(allPassed ? 'unlock' : 'error');
      if (allPassed) {
        if (!solvedChallenges.includes(activeChallenge.id)) {
          const next = [...solvedChallenges, activeChallenge.id];
          setSolvedChallenges(next);
        }
        setCrossWorldFlag('machineAlgorithmSolved', true);
        completeInteractiveLab('machine_code_lab', 'ach_code');
      }
    } catch (err) {
      setRuntimeError(err instanceof Error ? err.message : 'Syntax or execution error');
      setTestResults(null);
      soundEngine.playCue('error');
    }
  };

  // Compute perceptron accuracy & boundary coordinates on SVG (0..1 mapped to 20..220)
  const perceptronEval = useMemo(() => {
    const preds = PERCEPTRON_SAMPLES.map((s) => {
      const score = w1 * s.x + w2 * s.y + bias;
      const pred = score >= 0 ? 1 : 0;
      return { ...s, pred, correct: pred === s.label };
    });
    const acc = Math.round((preds.filter((p) => p.correct).length / preds.length) * 100);
    // Line w1*x + w2*y + bias = 0 => y = -(w1*x + bias)/w2
    const safeW2 = Math.abs(w2) < 0.05 ? 0.05 : w2;
    const yAt0 = -(w1 * 0 + bias) / safeW2;
    const yAt1 = -(w1 * 1 + bias) / safeW2;
    return { preds, acc, yAt0, yAt1 };
  }, [w1, w2, bias]);

  const mapX = (x: number) => 20 + x * 200;
  const mapY = (y: number) => 220 - y * 200;

  return (
    <div className="space-y-6">
      <div className="space-y-2 border-b border-slate-800 pb-4">
        <p className="text-xs uppercase tracking-[0.18em] text-blue-300/80">
          World VI · Coding, Artificial Intelligence &amp; Technology
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-slate-100">
          The Machine
        </h1>
        <p className="text-sm text-slate-300 max-w-2xl">
          Debug real JavaScript algorithms in a live test runner, tune neural perceptron weights to see how AI separates data, and examine algorithmic accountability.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => { soundEngine.playCue('click'); setTab('code'); }}
          className={`min-h-[40px] px-4 rounded-lg text-xs font-medium cursor-pointer ${
            tab === 'code' ? 'bg-blue-600 text-white' : 'bg-[#0e111a] border border-slate-800 text-slate-300'
          }`}
        >
          Live Code Challenges ({solvedChallenges.length}/{CODING_CHALLENGES.length})
        </button>
        <button
          onClick={() => { soundEngine.playCue('click'); setTab('neural'); }}
          className={`min-h-[40px] px-4 rounded-lg text-xs font-medium cursor-pointer ${
            tab === 'neural' ? 'bg-blue-600 text-white' : 'bg-[#0e111a] border border-slate-800 text-slate-300'
          }`}
        >
          Neural Perceptron Lab
        </button>
        <button
          onClick={() => { soundEngine.playCue('click'); setTab('ethics'); }}
          className={`min-h-[40px] px-4 rounded-lg text-xs font-medium cursor-pointer ${
            tab === 'ethics' ? 'bg-blue-600 text-white' : 'bg-[#0e111a] border border-slate-800 text-slate-300'
          }`}
        >
          AI Authority Dilemma
        </button>
        <button
          onClick={() => { soundEngine.playCue('click'); setTab('chapters'); }}
          className={`min-h-[40px] px-4 rounded-lg text-xs font-medium cursor-pointer ${
            tab === 'chapters' ? 'bg-blue-600 text-white' : 'bg-[#0e111a] border border-slate-800 text-slate-300'
          }`}
        >
          Structured Lessons ({machineChapters.length})
        </button>
      </div>

      {tab === 'code' && (
        <div className="bg-[#0d1018] border border-slate-800 rounded-xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap gap-2">
            {CODING_CHALLENGES.map((ch, idx) => (
              <button
                key={ch.id}
                onClick={() => {
                  soundEngine.playCue('click');
                  setChallengeIdx(idx);
                  setTestResults(null);
                  setRuntimeError(null);
                }}
                className={`min-h-[38px] px-3 rounded-lg text-xs cursor-pointer ${
                  idx === challengeIdx
                    ? 'bg-blue-600 text-white'
                    : solvedChallenges.includes(ch.id)
                    ? 'bg-emerald-950/50 border border-emerald-500/40 text-emerald-200'
                    : 'bg-[#121623] border border-slate-800 text-slate-300'
                }`}
              >
                {ch.title.split('·')[0].trim()}{solvedChallenges.includes(ch.id) ? ' · Passed' : ''}
              </button>
            ))}
          </div>

          <div className="space-y-1.5">
            <div className="text-xs text-blue-300">{activeChallenge.concept}</div>
            <h2 className="font-display text-2xl font-semibold text-slate-100">{activeChallenge.title}</h2>
            <p className="text-sm text-slate-300">{activeChallenge.prompt}</p>
          </div>

          <textarea
            rows={11}
            spellCheck={false}
            value={currentCode}
            onChange={(e) => setCodeMap((prev) => ({ ...prev, [activeChallenge.id]: e.target.value }))}
            aria-label="JavaScript Code Editor"
            className="w-full p-4 rounded-lg bg-[#07090f] border border-slate-700 font-mono-tabular text-xs sm:text-sm text-sky-100 leading-relaxed focus:outline-none focus:border-blue-400"
          />

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={runChallengeCode}
              className="min-h-[44px] px-5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4" />
              <span>Run Live Unit Tests</span>
            </button>
            <button
              onClick={() => {
                soundEngine.playCue('click');
                setCodeMap((prev) => ({ ...prev, [activeChallenge.id]: activeChallenge.starterCode }));
                setTestResults(null);
                setRuntimeError(null);
              }}
              className="min-h-[44px] px-4 rounded-lg border border-slate-700 hover:border-slate-500 text-xs text-slate-300 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Starter</span>
            </button>
            <button
              onClick={() => {
                soundEngine.playCue('step');
                setCodeMap((prev) => ({ ...prev, [activeChallenge.id]: activeChallenge.solutionCode }));
              }}
              className="min-h-[44px] px-4 rounded-lg border border-slate-800 hover:border-slate-600 text-xs text-slate-400 cursor-pointer"
            >
              Load Reference Solution
            </button>
          </div>

          {runtimeError && (
            <div className="p-3.5 rounded-lg bg-rose-950/40 border border-rose-500/60 text-xs sm:text-sm text-rose-200 font-mono-tabular">
              Error: {runtimeError}
            </div>
          )}

          {testResults && (
            <div className="space-y-2">
              {testResults.map((t, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-lg border text-xs sm:text-sm flex items-start gap-2.5 ${
                    t.pass
                      ? 'bg-emerald-950/35 border-emerald-500/50 text-emerald-100'
                      : 'bg-rose-950/35 border-rose-500/50 text-rose-100'
                  }`}
                >
                  {t.pass ? <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" /> : <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />}
                  <div>
                    <div className="font-medium">{t.name}</div>
                    <div className="text-xs opacity-80 font-mono-tabular">{t.detail}</div>
                  </div>
                </div>
              ))}
              {testResults.every((t) => t.pass) && (
                <div className="p-4 rounded-lg bg-[#121623] border border-blue-500/40 text-xs sm:text-sm text-slate-200 space-y-1">
                  <div className="text-blue-300 font-semibold">All Tests Passed</div>
                  <p>{activeChallenge.explanation}</p>
                  <p className="text-violet-300 text-xs">
                    Interconnection Unlocked: Algorithmic audit insights now link into World 3: The Society &amp; World 7: The Creation.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {tab === 'neural' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 bg-[#0d1018] border border-slate-800 rounded-xl p-5">
          <div className="lg:col-span-6 flex items-center justify-center">
            <svg viewBox="0 0 240 240" className="w-full max-w-xs bg-[#07090f] rounded-lg border border-slate-800" role="img" aria-label="Perceptron Decision Boundary">
              <line x1="20" y1="220" x2="220" y2="220" stroke="#334155" />
              <line x1="20" y1="20" x2="20" y2="220" stroke="#334155" />
              <line
                x1={mapX(0)}
                y1={mapY(perceptronEval.yAt0)}
                x2={mapX(1)}
                y2={mapY(perceptronEval.yAt1)}
                stroke="#60A5FA"
                strokeWidth="2"
              />
              {perceptronEval.preds.map((pt, i) => (
                <circle
                  key={i}
                  cx={mapX(pt.x)}
                  cy={mapY(pt.y)}
                  r="7"
                  fill={pt.label === 1 ? '#8B5CF6' : '#38BDF8'}
                  stroke={pt.correct ? '#10B981' : '#F43F5E'}
                  strokeWidth="2.2"
                />
              ))}
            </svg>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div>
              <div className="text-xs text-blue-300 uppercase tracking-wider">Linear Neuron Model</div>
              <h2 className="font-display text-2xl font-semibold text-slate-100">
                Tune Weights to Classify Data (100% Target)
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Notice how a single artificial neuron computes <span className="font-mono-tabular text-blue-200">w1·x + w2·y + bias &gt;= 0</span>—mathematically mirroring the synaptic weights you strengthened in World 4: The Mind Lab.
              </p>
            </div>

            <div className="text-lg font-semibold tabular-nums text-slate-100">
              Classification Accuracy: <span className={perceptronEval.acc === 100 ? 'text-emerald-300' : 'text-amber-300'}>{perceptronEval.acc}%</span>
            </div>

            <div className="space-y-3 text-xs text-slate-300 tabular-nums">
              <label className="block space-y-1">
                <div className="flex justify-between"><span>Weight w1 (x-axis)</span><span>{w1.toFixed(2)}</span></div>
                <input type="range" min={-2} max={3} step={0.1} value={w1} onChange={(e) => setW1(Number(e.target.value))} className="w-full accent-blue-500" />
              </label>
              <label className="block space-y-1">
                <div className="flex justify-between"><span>Weight w2 (y-axis)</span><span>{w2.toFixed(2)}</span></div>
                <input type="range" min={-2} max={3} step={0.1} value={w2} onChange={(e) => setW2(Number(e.target.value))} className="w-full accent-blue-500" />
              </label>
              <label className="block space-y-1">
                <div className="flex justify-between"><span>Threshold Bias</span><span>{bias.toFixed(2)}</span></div>
                <input type="range" min={-2.5} max={1.5} step={0.05} value={bias} onChange={(e) => setBias(Number(e.target.value))} className="w-full accent-violet-500" />
              </label>
            </div>

            {perceptronEval.acc === 100 && (
              <button
                onClick={() => completeInteractiveLab('machine_perceptron', 'ach_code')}
                className="min-h-[40px] px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs text-white font-medium cursor-pointer"
              >
                Record 100% Classification Mastery
              </button>
            )}
          </div>
        </div>
      )}

      {tab === 'ethics' && (
        <div className="bg-[#0d1018] border border-slate-800 rounded-xl p-5 sm:p-6 space-y-4">
          <h2 className="font-display text-2xl font-semibold text-slate-100">
            AI Authority vs. Human Accountability
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Suppose a city’s predictive AI outperforms human committees in forecasting hospital shortages and court recidivism risk—yet cannot explain moral trade-offs or feel remorse when wrong. Where do you draw the line?
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <button
              onClick={() => {
                soundEngine.playCue('step');
                setEthicsChoice('ai');
                addBeliefNode({
                  topic: 'AI Governance Authority',
                  stance: 'Delegate binding operational decisions to higher-accuracy AI models',
                  axis: 'security',
                  polarity: 'positive',
                  worldId: 'machine',
                });
                addReflection('AI Governance Stance', 'Prioritized statistical outcome accuracy via algorithmic delegation with periodic audits.', 'machine', ['AI Ethics', 'Algorithmic Optimization']);
              }}
              className={`text-left p-4 rounded-xl border text-sm space-y-1 cursor-pointer ${
                ethicsChoice === 'ai' ? 'bg-blue-500/15 border-blue-400 text-slate-100' : 'bg-[#121623] border-slate-800 hover:border-slate-600 text-slate-300'
              }`}
            >
              <div className="font-semibold text-blue-300">Delegate Binding Authority to Higher Accuracy</div>
              <p className="text-xs text-slate-400">Prioritizes statistically measurable outcomes over human fallibility—yet raises the risk of unaccountable machine rule.</p>
            </button>

            <button
              onClick={() => {
                soundEngine.playCue('step');
                setEthicsChoice('human');
                addBeliefNode({
                  topic: 'AI Governance Authority',
                  stance: 'Keep machines strictly advisory; preserve accountable human moral judgment',
                  axis: 'freedom',
                  polarity: 'positive',
                  worldId: 'machine',
                });
                addReflection('AI Governance Stance', 'Protected human moral accountability and contestability over pure algorithmic efficiency.', 'machine', ['AI Ethics', 'Human Agency']);
              }}
              className={`text-left p-4 rounded-xl border text-sm space-y-1 cursor-pointer ${
                ethicsChoice === 'human' ? 'bg-violet-500/15 border-violet-400 text-slate-100' : 'bg-[#121623] border-slate-800 hover:border-slate-600 text-slate-300'
              }`}
            >
              <div className="font-semibold text-violet-300">Keep AI Strictly Advisory Under Human Judgment</div>
              <p className="text-xs text-slate-400">Preserves moral accountability and human dignity (Kant &amp; Arendt)—accepting that humans must carry responsibility even when erring.</p>
            </button>
          </div>
          {ethicsChoice && (
            <p className="text-xs text-emerald-300">
              Your stance has been recorded on your Belief Map and Thought Archive.
            </p>
          )}
        </div>
      )}

      {tab === 'chapters' && (
        <ChapterEngine chapters={machineChapters} onOpenPhilosopher={onOpenPhilosopher} />
      )}
    </div>
  );
};
