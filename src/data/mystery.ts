import { Achievement, SymbolicObject, WorldId } from '../types/game';

export interface WorldMeta {
  id: WorldId;
  numberLabel: string;
  name: string;
  subtitle: string;
  domain: string;
  accentHex: string;
  environmentDesc: string;
  soundIdentity: string;
  centralQuestion: string;
  guideCharacterId: 'observer' | 'philosopher' | 'architect' | 'scientist' | 'rebel' | 'questioner';
}

export const WORLDS: WorldMeta[] = [
  {
    id: 'mirror',
    numberLabel: 'World I',
    name: 'The Mirror',
    subtitle: 'Human Psychology & Behaviour',
    domain: 'Identity, Bias, Memory & Conditioning',
    accentHex: '#A78BFA',
    environmentDesc: 'A quiet labyrinthine city of silvered corridors, observation chambers, and rooms that rearrange as you uncover hidden cognitive biases.',
    soundIdentity: 'Subtle crystalline drones & resonant echoes',
    centralQuestion: 'How much of what I feel and remember is raw fact—and how much is interpretation?',
    guideCharacterId: 'observer'
  },
  {
    id: 'library',
    numberLabel: 'World II',
    name: 'The Library of Existence',
    subtitle: 'Philosophy & History of Thought',
    domain: '94 Thinkers, Timelines, Comparisons & Debates',
    accentHex: '#818CF8',
    environmentDesc: 'An infinite vaulted archive of ancient scrolls, reading rooms, debate amphitheaters, and living timelines spanning global traditions.',
    soundIdentity: 'Warm reflective ambient harmonics',
    centralQuestion: 'Across centuries and cultures, how have humans argued over truth, justice, and a life well lived?',
    guideCharacterId: 'questioner'
  },
  {
    id: 'society',
    numberLabel: 'World III',
    name: 'The Society',
    subtitle: 'Civilization, Power & Human Nature',
    domain: 'Economics, Justice, Media, Authority & Freedom',
    accentHex: '#3B82F6',
    environmentDesc: 'A tiered metropolis of civic forums, market exchanges, surveillance spires, and neighborhoods shaped directly by your policy choices.',
    soundIdentity: 'Deep rhythmic urban resonance',
    centralQuestion: 'Why do humans build—and obey or resist—institutions of wealth, law, and power?',
    guideCharacterId: 'architect'
  },
  {
    id: 'mindlab',
    numberLabel: 'World IV',
    name: 'The Mind Laboratory',
    subtitle: 'Neuroscience, Cognition & Consciousness',
    domain: 'Brain Networks, Plasticity, Attention & Qualia',
    accentHex: '#38BDF8',
    environmentDesc: 'A serene research observatory mapping living neural pathways, synaptic plasticity, attention limits, and the mystery of subjective awareness.',
    soundIdentity: 'Precision scientific harmonic pulses',
    centralQuestion: 'How does physical electrical activity across neurons relate to the lived feeling of being conscious?',
    guideCharacterId: 'scientist'
  },
  {
    id: 'void',
    numberLabel: 'World V',
    name: 'The Void',
    subtitle: 'Physics, Mathematics & The Universe',
    domain: 'Proofs, Probability, Relativity & Epistemology',
    accentHex: '#6366F1',
    environmentDesc: 'An austere cosmic observatory suspended among stars, geometric escape vaults, orbital simulations, and the frontiers of falsifiable science.',
    soundIdentity: 'Spacious cosmic chords & deep resonance',
    centralQuestion: 'What can rigorous math and empirical science reveal—and where do the limits of human knowledge lie?',
    guideCharacterId: 'scientist'
  },
  {
    id: 'machine',
    numberLabel: 'World VI',
    name: 'The Machine',
    subtitle: 'Coding, Artificial Intelligence & Tech',
    domain: 'Real Code, Algorithms, Neural Nets & AI Ethics',
    accentHex: '#60A5FA',
    environmentDesc: 'A luminous digital architecture of live code consoles, perceptron weights, network nodes, and ethical control rooms.',
    soundIdentity: 'Crisp mechanical ticks & electronic arpeggios',
    centralQuestion: 'When humanity builds intelligent tools, where should algorithmic optimization stop and human agency rule?',
    guideCharacterId: 'rebel'
  },
  {
    id: 'creation',
    numberLabel: 'World VII',
    name: 'The Creation',
    subtitle: 'Meaning, Purpose & Human Existence',
    domain: 'Cross-World Synthesis & Personal Philosophy',
    accentHex: '#C084FC',
    environmentDesc: 'A luminous synthesis chamber where reflections, ruins, stars, books, and machines converge around your own unfinished philosophy.',
    soundIdentity: 'All six world harmonic layers woven together',
    centralQuestion: 'What is the relationship between human knowledge and human existence?',
    guideCharacterId: 'philosopher'
  }
];

export const SYMBOLIC_OBJECTS: SymbolicObject[] = [
  {
    id: 'sym_mirror',
    symbol: 'Mirror',
    represents: 'Identity',
    worldId: 'mirror',
    title: 'Silvered Mirror of Interpretation',
    observationText: 'Your reflection ripples slightly out of sync with your motion—reminding you that self-perception is always filtered through memory, emotion, and expectation.',
    deeperQuestion: 'If you strip away everyone else’s opinion of you, who remains?',
    clueUnlockedId: 'clue_symbol_mirror'
  },
  {
    id: 'sym_clock',
    symbol: 'Clock',
    represents: 'Time',
    worldId: 'crossroads',
    title: 'Pendulum Without Numbers',
    observationText: 'Seneca warned we guard coins tightly while pouring finite hours away carelessly. Notice how attention expands or shrinks lived time.',
    deeperQuestion: 'Are you spending your hours intentionally, or merely reacting to urgent noise?',
    clueUnlockedId: 'clue_symbol_clock'
  },
  {
    id: 'sym_door',
    symbol: 'Door',
    represents: 'Choices',
    worldId: 'crossroads',
    title: 'Threshold of Unwritten Doors',
    observationText: 'Every door in the Crossroads opens before you press it—echoing Kafka’s parable "Before the Law," where fear of permission locks people outside their own lives.',
    deeperQuestion: 'Which door in your life is actually open, yet untouched out of hesitation?',
    clueUnlockedId: 'clue_symbol_door'
  },
  {
    id: 'sym_book',
    symbol: 'Book',
    represents: 'Knowledge',
    worldId: 'library',
    title: 'Annotated Margin Manuscript',
    observationText: 'Every page carries arguments written in pencil by earlier readers who disagreed—showing knowledge is an ongoing conversation, never a dead stone tablet.',
    deeperQuestion: 'Can memorized facts ever equal living understanding?',
    clueUnlockedId: 'clue_symbol_book'
  },
  {
    id: 'sym_statue',
    symbol: 'Broken Statue',
    represents: 'Forgotten Beliefs',
    worldId: 'society',
    title: 'Fractured Pedestal of Certainty',
    observationText: 'Once-untouchable empires and dogmas crumble into dust when they mistake cultural habit for eternal law.',
    deeperQuestion: 'Which "unquestionable common sense" of our own era might future generations view as blind prejudice?',
    clueUnlockedId: 'clue_symbol_statue'
  },
  {
    id: 'sym_machine',
    symbol: 'Machine',
    represents: 'Human Creation',
    worldId: 'machine',
    title: 'Brass & Silicon Loom',
    observationText: 'From stone levers to neural networks, human tools reflect our priorities back at us—magnifying both brilliance and hidden bias.',
    deeperQuestion: 'Does a tool merely serve its maker, or quietly reshape how its maker thinks?',
    clueUnlockedId: 'clue_symbol_machine'
  },
  {
    id: 'sym_star',
    symbol: 'Star',
    represents: 'The Unknown',
    worldId: 'void',
    title: 'Parallax Star Chart',
    observationText: 'Every discovery widens the shoreline of the unknown. Science illuminates mechanisms while leaving cosmic wonder intact.',
    deeperQuestion: 'Does cosmic vastness make human life insignificant—or astonishingly rare?',
    clueUnlockedId: 'clue_symbol_star'
  },
  {
    id: 'sym_labyrinth',
    symbol: 'Labyrinth',
    represents: 'Complexity of Existence',
    worldId: 'mindlab',
    title: 'Braided Neural Labyrinth',
    observationText: 'Eighty-six billion neurons tangle in recursive loops—warning us never to reduce messy human experience to simplistic one-line slogans.',
    deeperQuestion: 'How do you make clear choices when reality refuses to stay simple?',
    clueUnlockedId: 'clue_symbol_labyrinth'
  },
  {
    id: 'sym_key',
    symbol: 'Key',
    represents: 'Understanding',
    worldId: 'creation',
    title: 'Skeleton Key of Synthesis',
    observationText: 'No single discipline holds the whole lock: psychology needs philosophy, science needs ethics, technology needs human wisdom.',
    deeperQuestion: 'What happens when one branch of knowledge tries to rule alone?',
    clueUnlockedId: 'clue_symbol_key'
  },
  {
    id: 'sym_window',
    symbol: 'Window',
    represents: 'Perspective',
    worldId: 'crossroads',
    title: 'Seven-Pane Observatory Window',
    observationText: 'Each pane tints the courtyard differently—recalling Zhuangzi, Rumi’s elephant parable, and Mahavira’s Anekantavada.',
    deeperQuestion: 'What do you notice when you step beside someone else’s windowpane?',
    clueUnlockedId: 'clue_symbol_window'
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'ach_philosopher', title: 'Student of Thought', description: 'Studied a philosopher’s full framework and completed a knowledge check.', category: 'Library' },
  { id: 'ach_debate', title: 'Steelman Advocate', description: 'Completed a philosophical reconstruction in the Debate Arena.', category: 'Debates' },
  { id: 'ach_bias', title: 'Clearer Glass', description: 'Solved a psychological bias investigation in The Mirror.', category: 'Psychology' },
  { id: 'ach_math', title: 'Pattern Seeker', description: 'Solved a mathematical or probability puzzle in The Void.', category: 'Mathematics & Science' },
  { id: 'ach_code', title: 'Architect of Logic', description: 'Completed a real coding challenge in The Machine.', category: 'Technology' },
  { id: 'ach_neuro', title: 'Synaptic Explorer', description: 'Completed a neuroscience simulation in The Mind Laboratory.', category: 'Neuroscience' },
  { id: 'ach_society', title: 'Civic Architect', description: 'Navigated competing trade-offs in The Society.', category: 'Society' },
  { id: 'ach_crossworld', title: 'Weaver of Worlds', description: 'Triggered an interconnection discovery linking two separate worlds.', category: 'Cross-World' },
  { id: 'ach_argument', title: 'Examined Mind', description: 'Constructed or revised a thoughtful reflection in the Thought Archive.', category: 'Reflection' },
  { id: 'ach_creation', title: 'Author of Meaning', description: 'Forged a personal synthesis in World 7: The Creation.', category: 'Synthesis' }
];

export interface MysteryEnding {
  id: string;
  title: string;
  subtitle: string;
  conditionNote: string;
  narrative: string;
  closingQuestions: string[];
}

export const MYSTERY_ENDINGS: MysteryEnding[] = [
  {
    id: 'ending_synthesis',
    title: 'The Living Dialogue',
    subtitle: 'Synthesis Across All Seven Worlds',
    conditionNote: 'Reached by connecting deep clues across multiple worlds and building a nuanced synthesis.',
    narrative:
      'You realize why Kaelen could never lock the Seventh Gate with a single formula—and why Lyra’s questions kept the corridors alive. The seven worlds were never isolated subjects: perception (The Mirror) feeds thought (The Library), which builds institutions (The Society) inside embodied brains (The Mind Lab) embedded in cosmic laws (The Void) amplified by tools (The Machine), all converging on lived choice (The Creation). Knowledge is not a trophy that ends existence’s mystery—it is the lantern we carry so we can ask braver, kinder questions together.',
    closingQuestions: [
      'Which assumption of your own now feels worth revisiting every year?',
      'Where will your next curiosity lead once you leave this threshold?'
    ]
  },
  {
    id: 'ending_empiricist',
    title: 'The Patient Navigator',
    subtitle: 'Grounded in Evidence, Humility & Adaptation',
    conditionNote: 'Shaped by strong scientific, psychological, and empirical choices.',
    narrative:
      'You leave The Creation neither claiming cosmic omniscience nor retreating into cynicism. You have seen how easily memory edits itself, how falsifiable experiments test comforting myths, and how algorithms mirror human choices. Even without final metaphysical certainty, disciplined curiosity lets humanity heal, build, and revise error honestly.',
    closingQuestions: [
      'What cherished belief of yours has never yet faced an honest test?',
      'How do we honor awe and compassion while staying rigorous with evidence?'
    ]
  },
  {
    id: 'ending_existential',
    title: 'The Unscripted Author',
    subtitle: 'Lucid Freedom & Shared Solidarity',
    conditionNote: 'Shaped by prioritizing autonomy, meaning-creation, and ethical resistance.',
    narrative:
      'Standing where broken statues meet humming code and distant starlight, you accept that the universe hands out no pre-printed manual. Far from emptiness, that silence leaves room for genuine courage, creativity, and care. You are both shaped by biology and society—and responsible for what you build next with what shaped you.',
    closingQuestions: [
      'If nobody else were watching or applauding, what would you still choose to build?',
      'How do we guard our own freedom while expanding freedom for others?'
    ]
  }
];
