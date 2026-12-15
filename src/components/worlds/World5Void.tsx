import React, { useEffect, useState } from 'react';
import { CHAPTERS } from '../../data/chapters';
import { ChapterEngine } from '../ChapterEngine';
import { useGameStore } from '../../store/useGameStore';
import { soundEngine } from '../../audio/soundEngine';

interface World5VoidProps {
  onOpenPhilosopher: (id: string) => void;
}

interface EscapeLock {
  id: string;
  stageLabel: string;
  title: string;
  prompt: string;
  hint: string;
  options: { label: string; isCorrect: boolean }[];
  stepByStep: string;
}

const ESCAPE_LOCKS: EscapeLock[] = [
  {
    id: 'lock_seq',
    stageLabel: 'Vault Lock I · Sequences & Induction',
    title: 'The Recursive Star Gate',
    prompt:
      'An astronomical beacon pulses at intervals: 2, 3, 5, 8, 13, 21... What is the next pulse interval, and what rule governs the sequence?',
    hint: 'Add two adjacent terms to inspect the growth pattern.',
    options: [
      { label: '34 (Each term equals the sum of the previous two terms)', isCorrect: true },
      { label: '29 (Add +8 repeatedly after 13)', isCorrect: false },
      { label: '42 (Double the previous term)', isCorrect: false },
    ],
    stepByStep:
      'Step 1: Check differences: 2+3=5, 3+5=8, 5+8=13, 8+13=21. Step 2: Apply the Fibonacci recurrence f(n) = f(n-1) + f(n-2) -> 13 + 21 = 34. Notice also that consecutive ratios approach the golden ratio phi (~1.618).',
  },
  {
    id: 'lock_bayes',
    stageLabel: 'Vault Lock II · Conditional Probability & Base Rates',
    title: 'The Diagnostic Sensor Paradox',
    prompt:
      'A deep-space anomaly occurs in only 1% of sectors. A scanner is 90% accurate (detects 90% of real anomalies, and falsely alarms on 10% of empty sectors). Your scanner beeps POSITIVE. Roughly how likely is a real anomaly?',
    hint: 'Imagine 1,000 sectors: 10 have anomalies (9 beep), 990 are empty (~99 false beeps).',
    options: [
      { label: '90% — because the scanner is 90% accurate', isCorrect: false },
      { label: 'About 8.3% — false alarms outnumber true positives when base rates are tiny', isCorrect: true },
      { label: '50% — either it is there or it is not', isCorrect: false },
    ],
    stepByStep:
      'Step 1: Out of 1,000 sectors, 10 have real anomalies -> 90% of 10 = 9 true positives. Step 2: Out of 990 empty sectors -> 10% false positive rate = 99 false alarms. Step 3: Total beeps = 9 + 99 = 108. True probability = 9 / 108 = 8.33%. Ignoring base rates is one of the commonest reasoning errors in medicine and science.',
  },
  {
    id: 'lock_gametheory',
    stageLabel: 'Vault Lock III · Game Theory & Nash Equilibrium',
    title: 'Two-Station Signaling Dilemma',
    prompt:
      'Two isolated probes must decide whether to Share Fuel or Hoard. Mutual Sharing gives (+3, +3). Mutual Hoarding gives (+1, +1). If one Hoards while the other Shares, the Hoarder gets +5 and the Sharer gets 0. In a one-shot interaction without future trust, why is Mutual Hoarding the Nash Equilibrium?',
    hint: 'Check what each probe gains by switching unilaterally from Sharing to Hoarding.',
    options: [
      { label: 'Because regardless of what the other does, Hoarding yields +5 vs +3 (if other shares) or +1 vs 0 (if other hoards).', isCorrect: true },
      { label: 'Because +1 is greater than +3 mathematically.', isCorrect: false },
      { label: 'Because cooperation is mathematically impossible even in repeated games.', isCorrect: false },
    ],
    stepByStep:
      'Step 1: If Partner Shares, Hoarding gives 5 > 3. Step 2: If Partner Hoards, Hoarding gives 1 > 0. Thus Hoarding strictly dominates in a single round—even though Mutual Sharing (+3, +3) leaves BOTH better off than (+1, +1)! In repeated interactions (World 3: Society), reciprocity and institutions shift incentives so cooperation wins.',
  },
];

interface FalsifyCase {
  id: string;
  claim: string;
  falsifiable: boolean;
  explanation: string;
}

const FALSIFY_CASES: FalsifyCase[] = [
  {
    id: 'fc1',
    claim: '“Every metal bar expands in length when heated under constant pressure.”',
    falsifiable: true,
    explanation:
      'Falsifiable: Finding a single pure metal sample whose measured length shrinks or stays unchanged under controlled heating would refute the universal claim.',
  },
  {
    id: 'fc2',
    claim: '“An invisible, undetectable cosmic field alters outcomes—and whenever tests find nothing, the field deliberately hides from instruments.”',
    falsifiable: false,
    explanation:
      'Unfalsifiable: Built-in excuses guarantee no possible experiment could ever count against the claim—making it untestable by empirical science (Karl Popper).',
  },
  {
    id: 'fc3',
    claim: '“Light rays passing close to a massive star bend by roughly 1.75 arcseconds due to spacetime curvature.”',
    falsifiable: true,
    explanation:
      'Falsifiable: Arthur Eddington’s 1919 eclipse expedition risked refuting Einstein’s General Relativity if starlight had deflected differently.',
  },
];

export const World5Void: React.FC<World5VoidProps> = ({ onOpenPhilosopher }) => {
  const { progress, completeInteractiveLab, unlockClue } = useGameStore();
  const [tab, setTab] = useState<'escape' | 'monty' | 'physics' | 'chapters'>('escape');

  // Escape Room state
  const [lockIdx, setLockIdx] = useState(0);
  const [lockSelections, setLockSelections] = useState<Record<string, number>>({});
  const [solvedLocks, setSolvedLocks] = useState<string[]>([]);
  const [showHint, setShowHint] = useState(false);

  // Monty Hall simulator state
  const [prizeDoor, setPrizeDoor] = useState<number>(() => Math.floor(Math.random() * 3));
  const [pickedDoor, setPickedDoor] = useState<number | null>(null);
  const [revealedDoor, setRevealedDoor] = useState<number | null>(null);
  const [finalDoor, setFinalDoor] = useState<number | null>(null);
  const [montyStats, setMontyStats] = useState({
    stayWins: 0,
    stayTotal: 0,
    switchWins: 0,
    switchTotal: 0,
  });

  // Physics Orbit + Falsifiability state
  const [orbitVelocity, setOrbitVelocity] = useState(7.8); // km/s analog
  const [orbitAngle, setOrbitAngle] = useState(0);
  const [falsifyAnswers, setFalsifyAnswers] = useState<Record<string, boolean | null>>({});

  const voidChapters = CHAPTERS.filter((c) => c.worldId === 'void');

  useEffect(() => {
    if (tab !== 'physics' || progress.settings.reducedMotion) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      setOrbitAngle((a) => (a + dt * (orbitVelocity * 0.28)) % (Math.PI * 2));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [tab, orbitVelocity, progress.settings.reducedMotion]);

  const currentLock = ESCAPE_LOCKS[lockIdx];
  const currentChoice = lockSelections[currentLock.id];

  const handleLockOption = (optIdx: number) => {
    const chosen = currentLock.options[optIdx];
    setLockSelections((prev) => ({ ...prev, [currentLock.id]: optIdx }));
    soundEngine.playCue(chosen.isCorrect ? 'insight' : 'error');
    if (chosen.isCorrect && !solvedLocks.includes(currentLock.id)) {
      const next = [...solvedLocks, currentLock.id];
      setSolvedLocks(next);
      if (next.length === ESCAPE_LOCKS.length) {
        completeInteractiveLab('void_escape', 'ach_math');
        unlockClue('clue_void_incompleteness');
      }
    }
  };

  // Monty Hall manual trial
  const pickInitialDoor = (d: number) => {
    if (pickedDoor !== null) return;
    soundEngine.playCue('click');
    setPickedDoor(d);
    const candidates = [0, 1, 2].filter((x) => x !== d && x !== prizeDoor);
    const goat = candidates[Math.floor(Math.random() * candidates.length)];
    setRevealedDoor(goat);
  };

  const resolveMonty = (doSwitch: boolean) => {
    if (pickedDoor === null || revealedDoor === null || finalDoor !== null) return;
    const chosen = doSwitch
      ? ([0, 1, 2].find((x) => x !== pickedDoor && x !== revealedDoor) ?? pickedDoor)
      : pickedDoor;
    const won = chosen === prizeDoor;
    soundEngine.playCue(won ? 'insight' : 'error');
    setFinalDoor(chosen);
    setMontyStats((s) => ({
      stayWins: s.stayWins + (!doSwitch && won ? 1 : 0),
      stayTotal: s.stayTotal + (!doSwitch ? 1 : 0),
      switchWins: s.switchWins + (doSwitch && won ? 1 : 0),
      switchTotal: s.switchTotal + (doSwitch ? 1 : 0),
    }));
    completeInteractiveLab('void_monty', 'ach_math');
  };

  const resetMontyRound = () => {
    soundEngine.playCue('click');
    setPrizeDoor(Math.floor(Math.random() * 3));
    setPickedDoor(null);
    setRevealedDoor(null);
    setFinalDoor(null);
  };

  const runBatchMonty = (trials: number) => {
    soundEngine.playCue('step');
    let sw = 0;
    let st = 0;
    for (let i = 0; i < trials; i++) {
      const prize = Math.floor(Math.random() * 3);
      const pick = Math.floor(Math.random() * 3);
      if (pick === prize) st++;
      else sw++;
    }
    setMontyStats((s) => ({
      stayWins: s.stayWins + st,
      stayTotal: s.stayTotal + trials,
      switchWins: s.switchWins + sw,
      switchTotal: s.switchTotal + trials,
    }));
    completeInteractiveLab('void_monty', 'ach_math');
  };

  const stayPct = montyStats.stayTotal ? ((montyStats.stayWins / montyStats.stayTotal) * 100).toFixed(1) : '0.0';
  const switchPct = montyStats.switchTotal ? ((montyStats.switchWins / montyStats.switchTotal) * 100).toFixed(1) : '0.0';

  const orbitStatus =
    orbitVelocity < 6.2
      ? { label: 'Sub-Orbital Decay', desc: 'Insufficient tangential velocity: gravity pulls the probe inward toward atmospheric burn-up.', r: 42 }
      : orbitVelocity <= 9.6
      ? { label: 'Stable Bound Orbit', desc: 'Tangential inertia balances gravitational free-fall—a continuous curve around the planet.', r: 72 }
      : { label: 'Escape Velocity Exceeded', desc: 'Kinetic energy exceeds gravitational potential well: probe breaks free into deep cosmic space.', r: 104 };

  const probeX = 140 + Math.cos(orbitAngle) * orbitStatus.r;
  const probeY = 120 + Math.sin(orbitAngle) * (orbitStatus.r * 0.72);

  return (
    <div className="space-y-6">
      <div className="space-y-2 border-b border-slate-800 pb-4">
        <p className="text-xs uppercase tracking-[0.18em] text-indigo-300/80">
          World V · Physics, Mathematics &amp; The Universe
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-slate-100">
          The Void
        </h1>
        <p className="text-sm text-slate-300 max-w-2xl">
          Unlock mathematical vaults, test probability intuition with live Monty Hall trials, explore orbital mechanics, and separate falsifiable science from untestable claims.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => { soundEngine.playCue('click'); setTab('escape'); }}
          className={`min-h-[40px] px-4 rounded-lg text-xs font-medium cursor-pointer ${
            tab === 'escape' ? 'bg-indigo-600 text-white' : 'bg-[#0e111a] border border-slate-800 text-slate-300'
          }`}
        >
          Mathematical Escape Room ({solvedLocks.length}/{ESCAPE_LOCKS.length})
        </button>
        <button
          onClick={() => { soundEngine.playCue('click'); setTab('monty'); }}
          className={`min-h-[40px] px-4 rounded-lg text-xs font-medium cursor-pointer ${
            tab === 'monty' ? 'bg-indigo-600 text-white' : 'bg-[#0e111a] border border-slate-800 text-slate-300'
          }`}
        >
          Probability Simulator
        </button>
        <button
          onClick={() => { soundEngine.playCue('click'); setTab('physics'); }}
          className={`min-h-[40px] px-4 rounded-lg text-xs font-medium cursor-pointer ${
            tab === 'physics' ? 'bg-indigo-600 text-white' : 'bg-[#0e111a] border border-slate-800 text-slate-300'
          }`}
        >
          Orbit &amp; Falsifiability Lab
        </button>
        <button
          onClick={() => { soundEngine.playCue('click'); setTab('chapters'); }}
          className={`min-h-[40px] px-4 rounded-lg text-xs font-medium cursor-pointer ${
            tab === 'chapters' ? 'bg-indigo-600 text-white' : 'bg-[#0e111a] border border-slate-800 text-slate-300'
          }`}
        >
          Structured Lessons ({voidChapters.length})
        </button>
      </div>

      {tab === 'escape' && (
        <div className="bg-[#0d1018] border border-slate-800 rounded-xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              {ESCAPE_LOCKS.map((lk, idx) => (
                <button
                  key={lk.id}
                  onClick={() => {
                    soundEngine.playCue('click');
                    setLockIdx(idx);
                    setShowHint(false);
                  }}
                  className={`min-h-[38px] px-3 rounded-lg text-xs cursor-pointer ${
                    idx === lockIdx
                      ? 'bg-indigo-600 text-white'
                      : solvedLocks.includes(lk.id)
                      ? 'bg-emerald-950/50 border border-emerald-500/40 text-emerald-200'
                      : 'bg-[#121623] border border-slate-800 text-slate-300'
                  }`}
                >
                  Lock {idx + 1}{solvedLocks.includes(lk.id) ? ' · Unlocked' : ''}
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowHint((h) => !h)}
              className="text-xs text-indigo-300 hover:text-indigo-200 underline cursor-pointer"
            >
              {showHint ? 'Hide Hint' : 'Need a Hint?'}
            </button>
          </div>

          <div className="space-y-2">
            <div className="text-xs text-indigo-300">{currentLock.stageLabel}</div>
            <h2 className="font-display text-2xl font-semibold text-slate-100">{currentLock.title}</h2>
            <p className="text-sm text-slate-200 leading-relaxed">{currentLock.prompt}</p>
            {showHint && (
              <p className="text-xs text-amber-200 bg-[#121623] border border-amber-500/30 rounded-lg p-3">
                Hint: {currentLock.hint}
              </p>
            )}
          </div>

          <div className="space-y-2">
            {currentLock.options.map((opt, idx) => {
              const selected = currentChoice === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleLockOption(idx)}
                  className={`w-full min-h-[46px] text-left p-3.5 rounded-lg border text-sm transition-colors cursor-pointer ${
                    currentChoice === undefined
                      ? 'bg-[#121623] border-slate-800 hover:border-indigo-400 text-slate-200'
                      : opt.isCorrect
                      ? 'bg-emerald-950/40 border-emerald-500 text-emerald-100'
                      : selected
                      ? 'bg-rose-950/40 border-rose-500 text-rose-100'
                      : 'bg-[#121623] border-slate-800 text-slate-400'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {currentChoice !== undefined && (
            <div className="p-4 rounded-lg bg-[#121623] border border-indigo-500/40 space-y-2 text-sm">
              <div className="text-xs font-semibold text-indigo-300 uppercase tracking-wider">
                Step-by-Step Solution
              </div>
              <p className="text-slate-200 leading-relaxed">{currentLock.stepByStep}</p>
            </div>
          )}
        </div>
      )}

      {tab === 'monty' && (
        <div className="bg-[#0d1018] border border-slate-800 rounded-xl p-5 sm:p-6 space-y-5">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-semibold text-slate-100">
              The Monty Hall Conditional Probability Lab
            </h2>
            <p className="text-sm text-slate-300">
              Three vault doors hide 1 Star Key and 2 Empty Stones. Pick one door—then the Observatory opens an empty door you didn’t pick. Should you Stay or Switch?
            </p>
          </div>

          {progress.crossWorldFlags.mindlabNeuroClue && (
            <div className="p-3.5 rounded-lg bg-sky-500/10 border border-sky-500/40 text-xs sm:text-sm text-sky-200">
              <strong>Cross-World Discovery from Mind Lab:</strong> Predictive-processing brains update beliefs via new evidence! When the host purposefully opens an empty door, all 2/3 probability mass carried by the unchosen pair concentrates onto the remaining closed door.
            </div>
          )}

          {/* 3 Interactive Doors */}
          <div className="grid grid-cols-3 gap-3 max-w-lg">
            {[0, 1, 2].map((d) => {
              const isPicked = pickedDoor === d;
              const isGoatRevealed = revealedDoor === d;
              const isFinal = finalDoor === d;
              const isPrize = prizeDoor === d;
              return (
                <button
                  key={d}
                  onClick={() => pickInitialDoor(d)}
                  disabled={pickedDoor !== null}
                  className={`min-h-[112px] p-4 rounded-xl border text-center flex flex-col items-center justify-center gap-2 transition-colors cursor-pointer ${
                    finalDoor !== null && isPrize
                      ? 'bg-emerald-950/50 border-emerald-400 text-emerald-100'
                      : isGoatRevealed
                      ? 'bg-slate-900/60 border-slate-700 text-slate-500'
                      : isFinal || isPicked
                      ? 'bg-indigo-500/20 border-indigo-400 text-white'
                      : 'bg-[#121623] border-slate-700 hover:border-indigo-400 text-slate-200'
                  }`}
                >
                  <span className="font-display text-lg font-semibold">Door {d + 1}</span>
                  <span className="text-xs">
                    {finalDoor !== null
                      ? isPrize
                        ? 'Star Key'
                        : 'Empty Stone'
                      : isGoatRevealed
                      ? 'Opened: Empty'
                      : isPicked
                      ? 'Selected'
                      : 'Choose'}
                  </span>
                </button>
              );
            })}
          </div>

          {pickedDoor !== null && finalDoor === null && (
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => resolveMonty(false)}
                className="min-h-[44px] px-5 rounded-lg border border-slate-600 hover:border-slate-400 text-sm text-slate-100 cursor-pointer"
              >
                Stay with Door {pickedDoor + 1}
              </button>
              <button
                onClick={() => resolveMonty(true)}
                className="min-h-[44px] px-5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm text-white font-medium cursor-pointer"
              >
                Switch to Remaining Door
              </button>
            </div>
          )}

          {finalDoor !== null && (
            <div className="flex flex-wrap items-center gap-4">
              <span className={`text-sm font-medium ${finalDoor === prizeDoor ? 'text-emerald-300' : 'text-rose-300'}`}>
                {finalDoor === prizeDoor ? 'You found the Star Key!' : 'Empty stone this round.'}
              </span>
              <button
                onClick={resetMontyRound}
                className="min-h-[40px] px-4 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs text-white cursor-pointer"
              >
                Play Another Round
              </button>
            </div>
          )}

          {/* Automated batch simulator */}
          <div className="pt-4 border-t border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-slate-400">
                Run Automated Empirical Trials (Watch Law of Large Numbers converge):
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => runBatchMonty(100)}
                  className="min-h-[38px] px-3 rounded-lg bg-[#121623] border border-slate-700 hover:border-indigo-400 text-xs text-slate-200 cursor-pointer"
                >
                  Simulate +100
                </button>
                <button
                  onClick={() => runBatchMonty(1000)}
                  className="min-h-[38px] px-3 rounded-lg bg-[#121623] border border-slate-700 hover:border-indigo-400 text-xs text-slate-200 cursor-pointer"
                >
                  Simulate +1,000
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm tabular-nums">
              <div className="p-4 rounded-lg bg-[#121623] border border-slate-800 space-y-1">
                <div className="text-xs text-slate-400">Strategy: STAY</div>
                <div className="text-2xl font-semibold text-slate-200">{stayPct}%</div>
                <div className="text-xs text-slate-500">{montyStats.stayWins} / {montyStats.stayTotal} wins (Theoretical: 33.3%)</div>
              </div>
              <div className="p-4 rounded-lg bg-[#121623] border border-indigo-500/40 space-y-1">
                <div className="text-xs text-indigo-300">Strategy: SWITCH</div>
                <div className="text-2xl font-semibold text-indigo-200">{switchPct}%</div>
                <div className="text-xs text-slate-400">{montyStats.switchWins} / {montyStats.switchTotal} wins (Theoretical: 66.7%)</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'physics' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Orbital Mechanics SVG Simulator */}
          <div className="lg:col-span-6 p-5 rounded-xl bg-[#0d1018] border border-slate-800 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-slate-100">
              Orbital Velocity &amp; Gravity Simulator
            </h2>
            <svg viewBox="0 0 280 240" className="w-full h-56 bg-[#07090f] rounded-lg border border-slate-800" role="img" aria-label="Orbital Mechanics Simulator">
              <ellipse cx="140" cy="120" rx={orbitStatus.r} ry={orbitStatus.r * 0.72} fill="none" stroke="#334155" strokeDasharray="3 4" />
              <circle cx="140" cy="120" r="22" fill="#1E293B" stroke="#6366F1" strokeWidth="1.5" />
              <circle cx={probeX} cy={probeY} r="5.5" fill="#93C5FD" />
            </svg>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-300 tabular-nums">
                <span>Tangential Speed: {orbitVelocity.toFixed(1)} km/s</span>
                <span className="text-indigo-300">{orbitStatus.label}</span>
              </div>
              <input
                type="range"
                min={4.5}
                max={11.5}
                step={0.1}
                value={orbitVelocity}
                onChange={(e) => setOrbitVelocity(Number(e.target.value))}
                className="w-full accent-indigo-500"
              />
              <p className="text-xs text-slate-300 leading-relaxed">{orbitStatus.desc}</p>
            </div>
          </div>

          {/* Karl Popper Falsifiability Classifier */}
          <div className="lg:col-span-6 p-5 rounded-xl bg-[#0d1018] border border-slate-800 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-slate-100">
              Falsifiability Epistemology Lab
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Evaluate whether each statement risks refutation by observable evidence (Karl Popper’s criterion for empirical science):
            </p>
            <div className="space-y-3">
              {FALSIFY_CASES.map((fc) => {
                const ans = falsifyAnswers[fc.id];
                return (
                  <div key={fc.id} className="p-3.5 rounded-lg bg-[#121623] border border-slate-800 space-y-2.5">
                    <p className="text-sm text-slate-100">{fc.claim}</p>
                    <div className="flex gap-2">
                      {[true, false].map((val) => {
                        const chosen = ans === val;
                        const right = val === fc.falsifiable;
                        return (
                          <button
                            key={String(val)}
                            onClick={() => {
                              setFalsifyAnswers((prev) => ({ ...prev, [fc.id]: val }));
                              soundEngine.playCue(right ? 'insight' : 'error');
                              completeInteractiveLab('void_falsify', 'ach_math');
                            }}
                            className={`flex-1 min-h-[38px] rounded border text-xs cursor-pointer ${
                              ans === undefined || ans === null
                                ? 'border-slate-700 text-slate-300 hover:border-indigo-400'
                                : right
                                ? 'bg-emerald-950/40 border-emerald-500 text-emerald-100'
                                : chosen
                                ? 'bg-rose-950/40 border-rose-500 text-rose-100'
                                : 'border-slate-800 text-slate-500'
                            }`}
                          >
                            {val ? 'Falsifiable (Testable)' : 'Unfalsifiable'}
                          </button>
                        );
                      })}
                    </div>
                    {ans !== undefined && ans !== null && (
                      <p className="text-xs text-slate-300 leading-relaxed">{fc.explanation}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {tab === 'chapters' && (
        <ChapterEngine chapters={voidChapters} onOpenPhilosopher={onOpenPhilosopher} />
      )}
    </div>
  );
};
