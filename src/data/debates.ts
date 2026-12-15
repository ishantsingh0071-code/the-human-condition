import { DebateTopic } from '../types/game';

export const DEBATE_TOPICS: DebateTopic[] = [
  {
    id: 'debate_nietzsche_camus',
    title: 'Meaning & Absurdity',
    topicQuestion: 'When inherited cosmic certainties collapse, should humanity create higher heroic values or embrace lucid solidarity within absurdity?',
    thinkerAId: 'nietzsche',
    thinkerBId: 'camus',
    disclaimer: 'Educational Reconstruction: Synthesizes documented arguments from published works; these two thinkers never met in person.',
    rounds: {
      speakerAArgument: 'If traditional absolutes no longer command honest belief, clinging to passive pity only breeds exhaustion. Humanity must overcome herd morality and forge life-affirming values through bold self-overcoming.',
      speakerBResponse: 'Yet glorifying self-overcoming above ordinary limits risks excusing cruelty in the name of greatness. Faced with a silent universe, dignity lies in lucid revolt, refusal to become an executioner, and shared solidarity now.',
      hiddenAssumptionQuestion: 'Which unspoken assumption separates Nietzsche’s diagnosis from Camus’?',
      assumptionOptions: [
        'Nietzsche assumes noble excellence outranks equal solidarity, whereas Camus makes solidarity and moral limits foundational.',
        'Nietzsche believes science has already solved ethics.',
        'Camus believes cosmic providence guarantees justice after death.'
      ],
      correctAssumptionIndex: 0,
      fallacyCheck: {
        statement: '"Either you invent absolute superhuman values from scratch, or your life is worthless despair."',
        options: [
          'Ad Hominem (personal attack)',
          'False Dilemma (ignoring meaningful middle paths like lucid engagement and care)',
          'Appeal to Authority'
        ],
        correctIndex: 1,
        explanation: 'A False Dilemma forces two extreme options while overlooking everyday solidarity, curiosity, and chosen care.'
      }
    },
    synthesisPrompt: 'After weighing both sides, can creative self-overcoming coexist with Camus’ limit against harming others? Defend or revise your view.'
  },
  {
    id: 'debate_hobbes_rousseau',
    title: 'Human Nature & Political Order',
    topicQuestion: 'Do strong state laws rescue humans from innate conflict, or do unequal institutions corrupt natural human empathy?',
    thinkerAId: 'hobbes',
    thinkerBId: 'rousseau',
    disclaimer: 'Educational Reconstruction: Compares Leviathan (1651) with Discourse on Inequality & Social Contract (1755–1762).',
    rounds: {
      speakerAArgument: 'Remove impartial laws and security, and equal vulnerability breeds preemptive fear. Even decent neighbors arm themselves when uncertain of others’ intentions—making strong sovereign order essential.',
      speakerBResponse: 'You mistake bruised, status-obsessed city dwellers for natural human beings! Property monopolies and vanity bred the very distrust your Leviathan claims to cure—only shared democratic self-rule restores dignity.',
      hiddenAssumptionQuestion: 'What core assumption drives Hobbes’ pessimistic State of Nature?',
      assumptionOptions: [
        'That scarce trust under equal vulnerability inevitably triggers preemptive hostility without a referee.',
        'That humans lack language completely.',
        'That wealth inequality makes people calmer.'
      ],
      correctAssumptionIndex: 0,
      fallacyCheck: {
        statement: '"Hobbes lived during a civil war, so his arguments about human distrust don’t deserve logical evaluation."',
        options: [
          'Genetic / Circumstantial Ad Hominem (dismissing an argument solely by its historical origin)',
          'Circular Reasoning',
          'Slippery Slope'
        ],
        correctIndex: 0,
        explanation: 'Historical context explains *why* Hobbes noticed conflict, yet his game-theoretic security argument must still be evaluated on its logic and evidence.'
      }
    },
    synthesisPrompt: 'How should modern institutions protect public safety without trusting unchecked rulers?'
  },
  {
    id: 'debate_plato_aristotle',
    title: 'Forms, Observation & Knowledge',
    topicQuestion: 'Does genuine truth reside in unchanging abstract Forms beyond the senses, or inside the observable patterns of the physical world?',
    thinkerAId: 'plato',
    thinkerBId: 'aristotle',
    disclaimer: 'Educational Reconstruction: Reflects documented metaphysical disagreements between Plato’s Academy and Aristotle’s Lyceum.',
    rounds: {
      speakerAArgument: 'Physical triangles erode, flowers wilt, and appearances deceive. Only timeless intelligible Forms explain why mathematics and justice stay valid across centuries.',
      speakerBResponse: 'Multiplying a duplicate heaven of separated Forms explains nothing about how this oak tree grows from an acorn! Universal structure exists *within* concrete reality, grasped by careful observation and reason.',
      hiddenAssumptionQuestion: 'What assumption underpins Plato’s separation of Forms from physical objects?',
      assumptionOptions: [
        'That universal concepts (like Equality or Justice) require an independent unchanging realm to be objectively real.',
        'That geometry is useless for astronomy.',
        'That sensory eyesight never helps humans.'
      ],
      correctAssumptionIndex: 0,
      fallacyCheck: {
        statement: '"Every single oak leaf differs slightly—therefore the concept of an oak tree is completely arbitrary fiction."',
        options: [
          'Hasty Generalization / False Dichotomy (confusing natural variation with lack of real shared structure)',
          'Straw Man',
          'Post Hoc'
        ],
        correctIndex: 0,
        explanation: 'Aristotle showed real biological categories can share structural patterns without needing identical perfection.'
      }
    },
    synthesisPrompt: 'Where do abstract models (like pure math) and messy empirical data depend on each other in modern science?'
  },
  {
    id: 'debate_descartes_hume',
    title: 'Certainty vs. Empirical Experience',
    topicQuestion: 'Can pure rational reflection uncover indubitable truths, or is human knowledge built strictly from sensory habit and probability?',
    thinkerAId: 'descartes',
    thinkerBId: 'hume',
    disclaimer: 'Educational Reconstruction: Contrasts Cartesian rationalism (1641) with Humean empiricism (1739–1748).',
    rounds: {
      speakerAArgument: 'Senses fool us in dreams and mirages; yet doubting itself proves a thinking subject exists, grounding clear, distinct rational principles.',
      speakerBResponse: 'Look honestly inside your mind when you pause thinking—you never catch a solid "thinking substance," only rapid flashes of sensation and memory! Even cause-and-effect is custom, not logical certainty.',
      hiddenAssumptionQuestion: 'What does Hume expose about inductive reasoning ("the sun rose yesterday, so it must rise tomorrow")?',
      assumptionOptions: [
        'It relies on assuming the future resembles the past—which cannot be proven without begging the question.',
        'It proves astronomy is false.',
        'It proves dreaming is impossible.'
      ],
      correctAssumptionIndex: 0,
      fallacyCheck: {
        statement: '"Science relies on induction, and induction always worked before—so induction is deductively guaranteed forever."',
        options: [
          'Circular Reasoning (Begging the Question)',
          'Equivocation',
          'Appeal to Ignorance'
        ],
        correctIndex: 0,
        explanation: 'Using past success of induction to deductively prove induction assumes the very uniformity principle under debate!'
      }
    },
    synthesisPrompt: 'How can science stay confident enough to build bridges and medicine while staying humble about certainty?'
  },
  {
    id: 'debate_confucius_machiavelli',
    title: 'Ethics & Political Leadership',
    topicQuestion: 'Does enduring political stability flow from moral example and trust, or from unsentimental realism about fear and incentives?',
    thinkerAId: 'confucius',
    thinkerBId: 'machiavelli',
    disclaimer: 'Educational Reconstruction: Compares Analects ethical governance with The Prince & Discourses political realism.',
    rounds: {
      speakerAArgument: 'Rule solely by fear and decrees, and people dodge punishment shamelessly. Lead with moral integrity, fair reciprocity, and trustworthy example, and civic harmony endures.',
      speakerBResponse: 'Admirable in calm classrooms—fatal amid ruthless rivals! A ruler who acts solely as though everyone else is virtuous invites disaster. Effective statescraft combines moral aspiration in peaceful republics with clear-eyed deterrence.',
      hiddenAssumptionQuestion: 'What assumption drives Machiavelli’s split between private virtue and political prudence?',
      assumptionOptions: [
        'That enough political actors exploit unchecked trust that pure moral example alone cannot secure survival.',
        'That citizens hate prosperity.',
        'That honesty never matters in republics.'
      ],
      correctAssumptionIndex: 0,
      fallacyCheck: {
        statement: '"Because Machiavelli noted leaders sometimes use deception, honesty and trust have zero strategic value in politics."',
        options: [
          'Straw Man / Overgeneralization (ignoring Machiavelli’s own praise of republican civic trust)',
          'Red Herring',
          'Tu Quoque'
        ],
        correctIndex: 0,
        explanation: 'Machiavelli himself argued in Discourses that corrupting civic trust ruins republics long-term.'
      }
    },
    synthesisPrompt: 'How do modern constitutional checks bridge Confucius’ trust in character with Machiavelli’s realism about ambition?'
  },
  {
    id: 'debate_chomsky_foucault',
    title: 'Innate Human Nature vs. Historical Power',
    topicQuestion: 'Are human justice and creativity rooted in universal innate capacities, or are even our ideals of "reason" and "justice" shaped by historical power?',
    thinkerAId: 'chomsky',
    thinkerBId: 'foucault',
    disclaimer: 'Educational Reconstruction: Inspired by the landmark 1971 Eindhoven television debate between Noam Chomsky and Michel Foucault.',
    rounds: {
      speakerAArgument: 'Just as children possess innate cognitive architecture to build infinite language from sparse clues, humans possess innate capacities for creative freedom and fair resistance against illegitimate power.',
      speakerBResponse: 'Be careful calling any present standard "universal human nature"! Throughout history, clinics, prisons, and philosophies quietly dressed local power-interests in the costume of "timeless human nature."',
      hiddenAssumptionQuestion: 'What ethical risk did Chomsky warn arises if we abandon any universal concept of human justice?',
      assumptionOptions: [
        'Without a shared baseline of human dignity, resisting tyranny risks becoming merely one power struggle against another.',
        'Grammar books would vanish.',
        'Prisons would close tomorrow.'
      ],
      correctAssumptionIndex: 0,
      fallacyCheck: {
        statement: '"Because past societies abused the word \'human nature\' to justify oppression, no shared human cognitive capacities can exist."',
        options: [
          'Association Fallacy / Non Sequitur (historical misuse of a concept doesn’t refute biological or ethical reality)',
          'Appeal to Pity',
          'Slippery Slope'
        ],
        correctIndex: 0,
        explanation: 'Exposing fake "natural" hierarchies (like colonialism) leaves room to study genuine universal human capacities.'
      }
    },
    synthesisPrompt: 'Can we stay alert to Foucault’s warning about hidden power biases while defending Chomsky’s commitment to universal human rights?'
  }
];
