export type WorldId =
  | 'crossroads'
  | 'mirror'
  | 'library'
  | 'society'
  | 'mindlab'
  | 'void'
  | 'machine'
  | 'creation';

export type ScreenMode =
  | 'cinematic'
  | 'title'
  | 'crossroads'
  | 'world'
  | 'library'
  | 'debates'
  | 'archive'
  | 'beliefmap'
  | 'progression'
  | 'questions';

export type StageLevel = 1 | 2 | 3 | 4 | 5;

export type LearningDepth = 'beginner' | 'intermediate' | 'advanced';

export type EpistemicTag =
  | 'Established Scientific Fact'
  | 'Scientific Hypothesis'
  | 'Philosophical Argument'
  | 'Historical Interpretation'
  | 'Unresolved Question'
  | 'Fictional Storytelling';

export type PhilosopherTradition =
  | 'Ancient Greek'
  | 'Roman & Stoic'
  | 'Existentialism & Absurdism'
  | 'Literary & Philosophical'
  | 'Modern Western'
  | 'Political & Social'
  | 'Indian Philosophy'
  | 'East Asian Philosophy'
  | 'African & Other Traditions';

export interface PhilosopherProfile {
  id: string;
  name: string;
  tradition: PhilosopherTradition;
  period: string;
  eraYear: number; // approximate birth year for chronological timeline
  origin: string;
  summary: string;
  biography: string;
  childhoodAndContext: string;
  historicalEnvironment: string;
  influences: string[];
  intellectualDevelopment: string;
  mainBeliefs: string[];
  majorConcepts: { term: string; explanation: string }[];
  importantWorks: string[];
  keyArguments: string[];
  realExamples: string[];
  opposingPerspectives: string[];
  criticisms: string[];
  historicalInfluence: string;
  modernApplications: string[];
  commonMisunderstandings: string[];
  recommendedReading: string[];
  levels: {
    beginner: {
      simpleIdea: string;
      everydayExample: string;
      keyTerm: string;
      checkQuestion: string;
      checkOptions: string[];
      correctIndex: number;
      checkExplanation: string;
    };
    intermediate: {
      argumentStructure: string;
      realWorldApplication: string;
      comparisonNote: string;
      criticalPrompt: string;
    };
    advanced: {
      competingTheory: string;
      logicalTension: string;
      historicalCritique: string;
      problemPrompt: string;
    };
  };
  comparisonPositions: {
    meaningOfLife: string;
    humanNature: string;
    truthAndKnowledge: string;
    moralityAndPower: string;
    freedom: string;
    consciousnessAndReality: string;
  };
}

export interface PsychologistProfile {
  id: string;
  name: string;
  era: string;
  school: string;
  contributions: string[];
  theories: string;
  disagreements: string;
  limitations: string;
  epistemicNote: EpistemicTag;
}

export interface DialogueNode {
  id: string;
  speakerText: string;
  epistemicTag?: EpistemicTag;
  choices: {
    label: string;
    nextId: string | null;
    affinityDelta?: number;
    beliefStance?: {
      topic: string;
      stance: string;
      axis: 'freedom' | 'security' | 'rationalism' | 'empiricism' | 'meaning' | 'autonomy';
      polarity: 'positive' | 'negative' | 'nuanced';
    };
    unlocksClueId?: string;
    unlocksFlag?: string;
  }[];
}

export interface CharacterProfile {
  id: 'architect' | 'questioner' | 'observer' | 'rebel' | 'scientist' | 'philosopher';
  name: string;
  title: string;
  epithet: string;
  accentColor: string;
  personality: string;
  backstory: string;
  motivation: string;
  beliefs: string[];
  strengths: string[];
  weaknesses: string[];
  secret: string;
  homeWorld: WorldId;
  dialogues: Record<string, DialogueNode>;
}

export interface LessonChapter {
  id: string;
  worldId: WorldId;
  chapterNumber: number;
  title: string;
  subtitle: string;
  difficultyStage: StageLevel;
  epistemicTag: EpistemicTag;
  // 9-step required educational structure
  steps: {
    introduction: string;
    foundation: string;
    deepLearning: string;
    realWorldConnection: string;
    interactivePrompt: {
      scenario: string;
      options: { label: string; outcome: string; insight: string }[];
    };
    criticalThinking: {
      dilemma: string;
      perspectiveA: string;
      perspectiveB: string;
    };
    knowledgeTest: {
      question: string;
      options: string[];
      correctIndex: number;
      explanation: string;
    };
    reflectionPrompt: string;
    advancedDiscovery: {
      title: string;
      content: string;
      relatedPhilosopherIds: string[];
      unlocksCrossWorldHint?: string;
    };
  };
}

export type QuestionCategory =
  | 'Psychological'
  | 'Philosophical'
  | 'Scientific'
  | 'Mathematical'
  | 'Ethical'
  | 'Social'
  | 'Logical'
  | 'Technological'
  | 'Existential'
  | 'Personal Reflection';

export interface QuestionItem {
  id: string;
  category: QuestionCategory;
  format:
    | 'Multiple Choice'
    | 'Scenario'
    | 'Moral Dilemma'
    | 'Logical Paradox'
    | 'Evidence Evaluation'
    | 'Open Reflection';
  stage: StageLevel;
  worldId: WorldId;
  prompt: string;
  context?: string;
  options?: {
    id: string;
    text: string;
    stanceTag?: string;
    beliefAxis?: 'freedom' | 'security' | 'rationalism' | 'empiricism' | 'meaning' | 'autonomy';
    beliefPolarity?: 'positive' | 'negative' | 'nuanced';
  }[];
  recommendedOptionId?: string; // only for logical/factual/math questions, undefined for open philosophical ones
  explanation: string;
  relevantConcepts: string[];
  competingPerspectives: string[];
  counterarguments: string[];
  realWorldExamples: string[];
  relatedPhilosopherIds: string[];
  furtherQuestions: string[];
}

export interface DebateTopic {
  id: string;
  title: string;
  topicQuestion: string;
  thinkerAId: string;
  thinkerBId: string;
  disclaimer: string;
  rounds: {
    speakerAArgument: string;
    speakerBResponse: string;
    hiddenAssumptionQuestion: string;
    assumptionOptions: string[];
    correctAssumptionIndex: number;
    fallacyCheck: {
      statement: string;
      options: string[];
      correctIndex: number;
      explanation: string;
    };
  };
  synthesisPrompt: string;
}

export interface SymbolicObject {
  id: string;
  symbol: 'Mirror' | 'Clock' | 'Door' | 'Book' | 'Broken Statue' | 'Machine' | 'Star' | 'Labyrinth' | 'Key' | 'Window';
  represents: string;
  worldId: WorldId;
  title: string;
  observationText: string;
  deeperQuestion: string;
  clueUnlockedId: string;
}

export interface ThoughtEntry {
  id: string;
  timestamp: number;
  type: 'question' | 'reflection' | 'decision' | 'debate' | 'contradiction_resolved';
  worldId: WorldId;
  title: string;
  userAnswer: string;
  concepts: string[];
  revisedFrom?: string;
}

export interface BeliefNode {
  id: string;
  topic: string;
  stance: string;
  axis: 'freedom' | 'security' | 'rationalism' | 'empiricism' | 'meaning' | 'autonomy';
  polarity: 'positive' | 'negative' | 'nuanced';
  worldId: WorldId;
  timestamp: number;
}

export interface BeliefContradiction {
  id: string;
  nodeAId: string;
  nodeBId: string;
  prompt: string;
  playerExplanation?: string;
  resolved: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  category: string;
}

export interface CrossWorldFlags {
  mirrorBiasSolved: boolean; // Influences Society citizen dialogue
  libraryInterpretationUnlocked: boolean; // Unlocks deeper Creation story reading
  mindlabNeuroClue: boolean; // Helps solve Void perception/probability puzzle
  machineAlgorithmSolved: boolean; // Unlocks Society surveillance audit & Creation machine link
  societyPolicyChoice: 'liberty' | 'security' | 'equity' | null; // Shapes Creation final reflection
}

export interface PlayerProgress {
  hasSeenCinematic: boolean;
  stage: StageLevel;
  insightPoints: number;
  unlockedWorlds: WorldId[];
  completedChapters: string[];
  studiedPhilosophers: string[];
  completedDebates: string[];
  answeredQuestions: Record<string, { answer: string; revised?: boolean; timestamp: number }>;
  discoveredConcepts: string[];
  discoveredClues: string[];
  inspectedSymbols: string[];
  characterAffinity: Record<string, number>;
  completedCharacters: string[];
  thoughtArchive: ThoughtEntry[];
  unresolvedQuestions: string[];
  beliefNodes: BeliefNode[];
  contradictions: BeliefContradiction[];
  achievements: string[];
  crossWorldFlags: CrossWorldFlags;
  completedInteractiveLabs: string[];
  personalPhilosophyDraft: string;
  endingReachedId: string | null;
  settings: {
    soundEnabled: boolean;
    volume: number;
    reducedMotion: boolean;
  };
}
