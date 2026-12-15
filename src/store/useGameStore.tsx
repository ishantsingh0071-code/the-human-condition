import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  BeliefContradiction,
  BeliefNode,
  CrossWorldFlags,
  PlayerProgress,
  StageLevel,
  ThoughtEntry,
  WorldId,
} from '../types/game';
import { soundEngine } from '../audio/soundEngine';

const STORAGE_KEY = 'the_human_condition_save_v1';

const DEFAULT_PROGRESS: PlayerProgress = {
  hasSeenCinematic: false,
  stage: 1,
  insightPoints: 0,
  unlockedWorlds: ['mirror', 'library', 'society', 'mindlab', 'void', 'machine', 'creation'],
  completedChapters: [],
  studiedPhilosophers: [],
  completedDebates: [],
  answeredQuestions: {},
  discoveredConcepts: [],
  discoveredClues: [],
  inspectedSymbols: [],
  characterAffinity: {
    architect: 0,
    questioner: 0,
    observer: 0,
    rebel: 0,
    scientist: 0,
    philosopher: 0,
  },
  completedCharacters: [],
  thoughtArchive: [],
  unresolvedQuestions: [
    'What does it mean to be human?',
    'What is the relationship between human knowledge and human existence?',
  ],
  beliefNodes: [],
  contradictions: [],
  achievements: [],
  crossWorldFlags: {
    mirrorBiasSolved: false,
    libraryInterpretationUnlocked: false,
    mindlabNeuroClue: false,
    machineAlgorithmSolved: false,
    societyPolicyChoice: null,
  },
  completedInteractiveLabs: [],
  personalPhilosophyDraft: '',
  endingReachedId: null,
  settings: {
    soundEnabled: true,
    volume: 0.35,
    reducedMotion: false,
  },
};

function computeStage(insightPoints: number, completedChapters: number, labs: number): StageLevel {
  const score = insightPoints + completedChapters * 15 + labs * 15;
  if (score >= 220) return 5;
  if (score >= 145) return 4;
  if (score >= 85) return 3;
  if (score >= 35) return 2;
  return 1;
}

function detectContradictions(nodes: BeliefNode[], existing: BeliefContradiction[]): BeliefContradiction[] {
  const next = [...existing];
  const hasPair = (aId: string, bId: string) =>
    next.some((c) => (c.nodeAId === aId && c.nodeBId === bId) || (c.nodeAId === bId && c.nodeBId === aId));

  // Check Freedom vs Security tension
  const freedomPositive = nodes.find((n) => n.axis === 'freedom' && n.polarity === 'positive');
  const securityOverride = nodes.find((n) => n.axis === 'security' && n.polarity === 'positive');
  if (freedomPositive && securityOverride && !hasPair(freedomPositive.id, securityOverride.id)) {
    next.push({
      id: `contra_${freedomPositive.id}_${securityOverride.id}`,
      nodeAId: freedomPositive.id,
      nodeBId: securityOverride.id,
      prompt: `Earlier on "${freedomPositive.topic}", you prioritized freedom ("${freedomPositive.stance}"). Later on "${securityOverride.topic}", you prioritized security and order ("${securityOverride.stance}"). Has your perspective shifted, or do these reflect competing priorities you are balancing?`,
      resolved: false,
    });
  }

  // Check Rationalism vs Empiricism tension
  const rationalNode = nodes.find((n) => n.axis === 'rationalism' && n.polarity === 'positive');
  const empiricNode = nodes.find((n) => n.axis === 'empiricism' && n.polarity === 'positive');
  if (rationalNode && empiricNode && !hasPair(rationalNode.id, empiricNode.id)) {
    next.push({
      id: `contra_${rationalNode.id}_${empiricNode.id}`,
      nodeAId: rationalNode.id,
      nodeBId: empiricNode.id,
      prompt: `You affirmed strong rational autonomy in "${rationalNode.topic}", while emphasizing environmental/empirical limits in "${empiricNode.topic}". How do you reconcile inner reason with external conditioning?`,
      resolved: false,
    });
  }

  return next;
}

interface GameStoreValue {
  progress: PlayerProgress;
  markCinematicSeen: () => void;
  addInsight: (points: number) => void;
  completeChapter: (chapterId: string, concepts: string[]) => void;
  markPhilosopherStudied: (philosopherId: string) => void;
  completeDebate: (debateId: string, thesis: string, concepts: string[]) => void;
  recordQuestionAnswer: (
    questionId: string,
    title: string,
    answerText: string,
    worldId: WorldId,
    concepts: string[],
    belief?: Omit<BeliefNode, 'id' | 'timestamp'>
  ) => void;
  addReflection: (title: string, text: string, worldId: WorldId, concepts?: string[]) => void;
  addUnresolvedQuestion: (q: string) => void;
  removeUnresolvedQuestion: (q: string) => void;
  addBeliefNode: (node: Omit<BeliefNode, 'id' | 'timestamp'>) => void;
  resolveContradiction: (contradictionId: string, explanation: string) => void;
  inspectSymbol: (symbolId: string, clueId: string) => void;
  unlockClue: (clueId: string) => void;
  unlockAchievement: (achievementId: string) => void;
  updateCharacterInteraction: (characterId: string, affinityDelta: number, completed?: boolean) => void;
  setCrossWorldFlag: <K extends keyof CrossWorldFlags>(key: K, value: CrossWorldFlags[K]) => void;
  completeInteractiveLab: (labId: string, achievementId?: string) => void;
  setPersonalPhilosophy: (draft: string, endingId?: string) => void;
  updateSettings: (partial: Partial<PlayerProgress['settings']>) => void;
  resetAllProgress: () => void;
}

const GameStoreContext = createContext<GameStoreValue | null>(null);

export const GameStoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<PlayerProgress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
        return {
          ...DEFAULT_PROGRESS,
          ...parsed,
          crossWorldFlags: { ...DEFAULT_PROGRESS.crossWorldFlags, ...(parsed.crossWorldFlags || {}) },
          settings: { ...DEFAULT_PROGRESS.settings, ...(parsed.settings || {}) },
        };
      }
    } catch {
      // fallback safely
    }
    return DEFAULT_PROGRESS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota failure
    }
  }, [progress]);

  useEffect(() => {
    soundEngine.setSettings(progress.settings.soundEnabled, progress.settings.volume);
    if (progress.settings.reducedMotion) {
      document.documentElement.classList.add('reduced-motion');
    } else {
      document.documentElement.classList.remove('reduced-motion');
    }
  }, [progress.settings]);

  const withStageUpdate = (next: PlayerProgress): PlayerProgress => ({
    ...next,
    stage: computeStage(next.insightPoints, next.completedChapters.length, next.completedInteractiveLabs.length),
  });

  const markCinematicSeen = () => {
    setProgress((prev) => ({ ...prev, hasSeenCinematic: true }));
  };

  const addInsight = (points: number) => {
    setProgress((prev) => withStageUpdate({ ...prev, insightPoints: prev.insightPoints + points }));
  };

  const completeChapter = (chapterId: string, concepts: string[]) => {
    soundEngine.playCue('unlock');
    setProgress((prev) => {
      const already = prev.completedChapters.includes(chapterId);
      const nextChapters = already ? prev.completedChapters : [...prev.completedChapters, chapterId];
      const nextConcepts = Array.from(new Set([...prev.discoveredConcepts, ...concepts]));
      return withStageUpdate({
        ...prev,
        completedChapters: nextChapters,
        discoveredConcepts: nextConcepts,
        insightPoints: prev.insightPoints + (already ? 0 : 25),
      });
    });
  };

  const markPhilosopherStudied = (philosopherId: string) => {
    setProgress((prev) => {
      const already = prev.studiedPhilosophers.includes(philosopherId);
      const studiedPhilosophers = already ? prev.studiedPhilosophers : [...prev.studiedPhilosophers, philosopherId];
      const achievements = prev.achievements.includes('ach_philosopher')
        ? prev.achievements
        : [...prev.achievements, 'ach_philosopher'];
      return withStageUpdate({
        ...prev,
        studiedPhilosophers,
        achievements,
        insightPoints: prev.insightPoints + (already ? 0 : 10),
      });
    });
  };

  const completeDebate = (debateId: string, thesis: string, concepts: string[]) => {
    soundEngine.playCue('insight');
    setProgress((prev) => {
      const already = prev.completedDebates.includes(debateId);
      const completedDebates = already ? prev.completedDebates : [...prev.completedDebates, debateId];
      const achievements = prev.achievements.includes('ach_debate')
        ? prev.achievements
        : [...prev.achievements, 'ach_debate'];
      const entry: ThoughtEntry = {
        id: `debate_${debateId}_${Date.now()}`,
        timestamp: Date.now(),
        type: 'debate',
        worldId: 'library',
        title: `Debate Synthesis: ${debateId.replace('debate_', '').replace(/_/g, ' vs ')}`,
        userAnswer: thesis,
        concepts,
      };
      return withStageUpdate({
        ...prev,
        completedDebates,
        achievements,
        discoveredConcepts: Array.from(new Set([...prev.discoveredConcepts, ...concepts])),
        thoughtArchive: [entry, ...prev.thoughtArchive],
        insightPoints: prev.insightPoints + (already ? 5 : 25),
      });
    });
  };

  const recordQuestionAnswer = (
    questionId: string,
    title: string,
    answerText: string,
    worldId: WorldId,
    concepts: string[],
    belief?: Omit<BeliefNode, 'id' | 'timestamp'>
  ) => {
    soundEngine.playCue('insight');
    setProgress((prev) => {
      const prevAns = prev.answeredQuestions[questionId];
      const revised = Boolean(prevAns && prevAns.answer !== answerText);
      const entry: ThoughtEntry = {
        id: `q_${questionId}_${Date.now()}`,
        timestamp: Date.now(),
        type: 'question',
        worldId,
        title,
        userAnswer: answerText,
        concepts,
        revisedFrom: revised ? prevAns.answer : undefined,
      };

      let nextBeliefs = prev.beliefNodes;
      let nextContras = prev.contradictions;
      if (belief) {
        const newNode: BeliefNode = {
          ...belief,
          id: `bn_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          timestamp: Date.now(),
        };
        nextBeliefs = [...prev.beliefNodes.filter((b) => b.topic !== belief.topic), newNode];
        nextContras = detectContradictions(nextBeliefs, prev.contradictions);
        if (nextContras.length > prev.contradictions.length) {
          soundEngine.playCue('contradiction');
        }
      }

      return withStageUpdate({
        ...prev,
        answeredQuestions: {
          ...prev.answeredQuestions,
          [questionId]: { answer: answerText, revised, timestamp: Date.now() },
        },
        discoveredConcepts: Array.from(new Set([...prev.discoveredConcepts, ...concepts])),
        thoughtArchive: [entry, ...prev.thoughtArchive],
        beliefNodes: nextBeliefs,
        contradictions: nextContras,
        insightPoints: prev.insightPoints + (prevAns ? 2 : 12),
      });
    });
  };

  const addReflection = (title: string, text: string, worldId: WorldId, concepts: string[] = []) => {
    if (!text.trim()) return;
    soundEngine.playCue('step');
    setProgress((prev) => {
      const entry: ThoughtEntry = {
        id: `ref_${Date.now()}`,
        timestamp: Date.now(),
        type: 'reflection',
        worldId,
        title,
        userAnswer: text.trim(),
        concepts,
      };
      const achievements = prev.achievements.includes('ach_argument')
        ? prev.achievements
        : [...prev.achievements, 'ach_argument'];
      return withStageUpdate({
        ...prev,
        thoughtArchive: [entry, ...prev.thoughtArchive],
        achievements,
        insightPoints: prev.insightPoints + 10,
      });
    });
  };

  const addUnresolvedQuestion = (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    soundEngine.playCue('click');
    setProgress((prev) => ({
      ...prev,
      unresolvedQuestions: prev.unresolvedQuestions.includes(trimmed)
        ? prev.unresolvedQuestions
        : [trimmed, ...prev.unresolvedQuestions],
    }));
  };

  const removeUnresolvedQuestion = (q: string) => {
    soundEngine.playCue('click');
    setProgress((prev) => ({
      ...prev,
      unresolvedQuestions: prev.unresolvedQuestions.filter((item) => item !== q),
    }));
  };

  const addBeliefNode = (node: Omit<BeliefNode, 'id' | 'timestamp'>) => {
    setProgress((prev) => {
      const newNode: BeliefNode = {
        ...node,
        id: `bn_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        timestamp: Date.now(),
      };
      const nextBeliefs = [...prev.beliefNodes.filter((b) => b.topic !== node.topic), newNode];
      const nextContras = detectContradictions(nextBeliefs, prev.contradictions);
      if (nextContras.length > prev.contradictions.length) {
        soundEngine.playCue('contradiction');
      }
      return {
        ...prev,
        beliefNodes: nextBeliefs,
        contradictions: nextContras,
      };
    });
  };

  const resolveContradiction = (contradictionId: string, explanation: string) => {
    soundEngine.playCue('insight');
    setProgress((prev) => {
      const entry: ThoughtEntry = {
        id: `contra_res_${Date.now()}`,
        timestamp: Date.now(),
        type: 'contradiction_resolved',
        worldId: 'crossroads',
        title: 'Reconciled Belief Tension',
        userAnswer: explanation,
        concepts: ['Critical Reflection', 'Dialectical Synthesis'],
      };
      return withStageUpdate({
        ...prev,
        contradictions: prev.contradictions.map((c) =>
          c.id === contradictionId ? { ...c, resolved: true, playerExplanation: explanation } : c
        ),
        thoughtArchive: [entry, ...prev.thoughtArchive],
        insightPoints: prev.insightPoints + 15,
      });
    });
  };

  const inspectSymbol = (symbolId: string, clueId: string) => {
    soundEngine.playCue('step');
    setProgress((prev) => {
      const already = prev.inspectedSymbols.includes(symbolId);
      return withStageUpdate({
        ...prev,
        inspectedSymbols: already ? prev.inspectedSymbols : [...prev.inspectedSymbols, symbolId],
        discoveredClues: prev.discoveredClues.includes(clueId)
          ? prev.discoveredClues
          : [...prev.discoveredClues, clueId],
        insightPoints: prev.insightPoints + (already ? 0 : 8),
      });
    });
  };

  const unlockClue = (clueId: string) => {
    setProgress((prev) => {
      if (prev.discoveredClues.includes(clueId)) return prev;
      soundEngine.playCue('unlock');
      return withStageUpdate({
        ...prev,
        discoveredClues: [...prev.discoveredClues, clueId],
        insightPoints: prev.insightPoints + 10,
      });
    });
  };

  const unlockAchievement = (achievementId: string) => {
    setProgress((prev) => {
      if (prev.achievements.includes(achievementId)) return prev;
      soundEngine.playCue('unlock');
      return {
        ...prev,
        achievements: [...prev.achievements, achievementId],
      };
    });
  };

  const updateCharacterInteraction = (characterId: string, affinityDelta: number, completed?: boolean) => {
    setProgress((prev) => ({
      ...prev,
      characterAffinity: {
        ...prev.characterAffinity,
        [characterId]: (prev.characterAffinity[characterId] || 0) + affinityDelta,
      },
      completedCharacters:
        completed && !prev.completedCharacters.includes(characterId)
          ? [...prev.completedCharacters, characterId]
          : prev.completedCharacters,
    }));
  };

  const setCrossWorldFlag = <K extends keyof CrossWorldFlags>(key: K, value: CrossWorldFlags[K]) => {
    setProgress((prev) => {
      const nextFlags = { ...prev.crossWorldFlags, [key]: value };
      const achievements = prev.achievements.includes('ach_crossworld')
        ? prev.achievements
        : [...prev.achievements, 'ach_crossworld'];
      return {
        ...prev,
        crossWorldFlags: nextFlags,
        achievements,
      };
    });
  };

  const completeInteractiveLab = (labId: string, achievementId?: string) => {
    soundEngine.playCue('unlock');
    setProgress((prev) => {
      const already = prev.completedInteractiveLabs.includes(labId);
      const nextLabs = already ? prev.completedInteractiveLabs : [...prev.completedInteractiveLabs, labId];
      const nextAch =
        achievementId && !prev.achievements.includes(achievementId)
          ? [...prev.achievements, achievementId]
          : prev.achievements;
      return withStageUpdate({
        ...prev,
        completedInteractiveLabs: nextLabs,
        achievements: nextAch,
        insightPoints: prev.insightPoints + (already ? 0 : 20),
      });
    });
  };

  const setPersonalPhilosophy = (draft: string, endingId?: string) => {
    soundEngine.playCue('unlock');
    setProgress((prev) => {
      const achievements = prev.achievements.includes('ach_creation')
        ? prev.achievements
        : [...prev.achievements, 'ach_creation'];
      const entry: ThoughtEntry = {
        id: `philo_syn_${Date.now()}`,
        timestamp: Date.now(),
        type: 'reflection',
        worldId: 'creation',
        title: 'Personal Philosophy Synthesis',
        userAnswer: draft,
        concepts: ['Synthesis', 'Personal Philosophy'],
      };
      return withStageUpdate({
        ...prev,
        personalPhilosophyDraft: draft,
        endingReachedId: endingId ?? prev.endingReachedId,
        achievements,
        thoughtArchive: [entry, ...prev.thoughtArchive],
        insightPoints: prev.insightPoints + 30,
      });
    });
  };

  const updateSettings = (partial: Partial<PlayerProgress['settings']>) => {
    setProgress((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...partial },
    }));
  };

  const resetAllProgress = () => {
    localStorage.removeItem(STORAGE_KEY);
    setProgress(DEFAULT_PROGRESS);
    soundEngine.playWorldAmbience('crossroads');
  };

  return (
    <GameStoreContext.Provider
      value={{
        progress,
        markCinematicSeen,
        addInsight,
        completeChapter,
        markPhilosopherStudied,
        completeDebate,
        recordQuestionAnswer,
        addReflection,
        addUnresolvedQuestion,
        removeUnresolvedQuestion,
        addBeliefNode,
        resolveContradiction,
        inspectSymbol,
        unlockClue,
        unlockAchievement,
        updateCharacterInteraction,
        setCrossWorldFlag,
        completeInteractiveLab,
        setPersonalPhilosophy,
        updateSettings,
        resetAllProgress,
      }}
    >
      {children}
    </GameStoreContext.Provider>
  );
};

export function useGameStore(): GameStoreValue {
  const ctx = useContext(GameStoreContext);
  if (!ctx) throw new Error('useGameStore must be used inside GameStoreProvider');
  return ctx;
}
