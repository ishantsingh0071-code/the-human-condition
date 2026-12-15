import { CharacterProfile } from '../types/game';

export const CHARACTERS: CharacterProfile[] = [
  {
    id: 'architect',
    name: 'Kaelen Vance',
    title: 'The Architect',
    epithet: 'Structure, Order & Rational Systems',
    accentColor: '#3B82F6',
    personality: 'Measured, precise, composed, yet haunted by the unintended fractures inside every flawless blueprint he draws.',
    backstory: 'Once designed the Crossroads as a living sanctuary to preserve human knowledge after witnessing communities fracture over misinformation and panic.',
    motivation: 'Believes clear frameworks, mathematical rigor, and fair institutions save humanity from chaos—yet fears his own order might become a cage.',
    beliefs: [
      'Without shared laws and logical structure, empathy collapses into tribal confusion.',
      'Patterns in mathematics, code, and governance reveal deep intelligibility.'
    ],
    strengths: ['Systems thinking', 'Calm crisis planning', 'Precision'],
    weaknesses: ['Over-trusts blueprints', 'Uncomfortable with ambiguity and grief'],
    secret: 'Built the seventh gate ("The Creation") without a fixed lock—because he secretly realized no blueprint can script the meaning of existence.',
    homeWorld: 'society',
    dialogues: {
      start: {
        id: 'start',
        epistemicTag: 'Fictional Storytelling',
        speakerText: 'Look at the geometry of this Crossroads. Seven corridors, balanced in proportion—yet every time someone enters The Mirror or The Society, the corridors shift subtly. Tell me, traveler: when order and freedom collide, which must bend first?',
        choices: [
          {
            label: 'Order exists to serve freedom—never the reverse.',
            nextId: 'liberty_reply',
            affinityDelta: 1,
            beliefStance: {
              topic: 'Order vs. Freedom',
              stance: 'Systems must protect individual freedom even when messy.',
              axis: 'freedom',
              polarity: 'positive'
            },
            unlocksClueId: 'clue_blueprint_flaw'
          },
          {
            label: 'Without reliable order and security, freedom becomes empty chaos.',
            nextId: 'order_reply',
            affinityDelta: 2,
            beliefStance: {
              topic: 'Order vs. Freedom',
              stance: 'Stable order and shared rules are prerequisites for real liberty.',
              axis: 'security',
              polarity: 'positive'
            },
            unlocksClueId: 'clue_blueprint_flaw'
          },
          {
            label: 'Why assume they are always opposites? Perhaps good design links both.',
            nextId: 'synthesis_reply',
            affinityDelta: 2,
            beliefStance: {
              topic: 'Order vs. Freedom',
              stance: 'Fair rules and human autonomy co-create trustworthy societies.',
              axis: 'freedom',
              polarity: 'nuanced'
            },
            unlocksClueId: 'clue_blueprint_flaw'
          }
        ]
      },
      liberty_reply: {
        id: 'liberty_reply',
        speakerText: 'The Rebel would applaud you. I once resisted that answer—until I saw blueprints so tight they suffocated the very citizens they promised to shield. Still, watch what happens inside The Society when rules vanish completely.',
        choices: [
          { label: 'What are you hiding about the Seventh Gate?', nextId: 'secret_reveal' },
          { label: 'I will keep testing your designs in The Society.', nextId: null }
        ]
      },
      order_reply: {
        id: 'order_reply',
        speakerText: 'Hobbes felt that cold realism too. Yet beware my own mistake: trusting a clean diagram more than the messy, frightened people living inside it.',
        choices: [
          { label: 'What happened to the Seventh Gate?', nextId: 'secret_reveal' },
          { label: 'Thank you. I will test both sides myself.', nextId: null }
        ]
      },
      synthesis_reply: {
        id: 'synthesis_reply',
        speakerText: 'Spoken like someone who notices architecture isn’t stone—it’s how people move between rooms. Maybe that’s why you’re here instead of me finishing the Seventh Gate alone.',
        choices: [
          { label: 'Why couldn’t you finish the Seventh Gate?', nextId: 'secret_reveal' },
          { label: 'Let us see where the corridors lead.', nextId: null }
        ]
      },
      secret_reveal: {
        id: 'secret_reveal',
        speakerText: 'I drafted all six worlds—psychology, philosophy, society, brain science, physics, code—thinking they’d snap together into one final mathematical answer to existence. Instead, the Seventh World stayed blank until a living questioner walks through all six.',
        choices: [{ label: 'Carry that clue forward.', nextId: null, unlocksClueId: 'clue_architect_secret' }]
      }
    }
  },
  {
    id: 'questioner',
    name: 'Lyra Sen',
    title: 'The Questioner',
    epithet: 'Challenges Assumptions & Inherited Beliefs',
    accentColor: '#8B5CF6',
    personality: 'Quick-witted, gently relentless, allergic to smug slogans, genuinely delighted when someone changes their mind with good reason.',
    backstory: 'Refused to accept pre-packaged dogma in her homeland and wandered into the Crossroads asking a question nobody could answer without contradicting themselves.',
    motivation: 'Wants players to realize asking a sharper question is far more powerful than memorizing a confident answer.',
    beliefs: [
      'Most bitter arguments persist because both sides smuggled in an unexamined assumption.',
      'Changing your mind when new evidence arrives is intellectual strength, not defeat.'
    ],
    strengths: ['Socratic precision', 'Spotting blind spots', 'Intellectual courage'],
    weaknesses: ['Can unsettle people craving comfort', 'Risks endless skepticism without commitment'],
    secret: 'She and The Architect used to work together—until she asked whether "universal order" was just his personal fear of uncertainty in disguise.',
    homeWorld: 'library',
    dialogues: {
      start: {
        id: 'start',
        epistemicTag: 'Fictional Storytelling',
        speakerText: 'Welcome back from your thoughts. Before you rush through a door, tell me honestly: if almost everything you currently believe was absorbed from your family, culture, or feeds—how much of your mind is actually yours?',
        choices: [
          {
            label: 'We are mostly shaped by environment, even when we feel original.',
            nextId: 'env_reply',
            affinityDelta: 1,
            beliefStance: {
              topic: 'Origin of Beliefs',
              stance: 'Culture and environment deeply condition what we assume is personal.',
              axis: 'empiricism',
              polarity: 'positive'
            },
            unlocksClueId: 'clue_borrowed_beliefs'
          },
          {
            label: 'Reason lets us step back, audit inherited beliefs, and choose our own.',
            nextId: 'agency_reply',
            affinityDelta: 2,
            beliefStance: {
              topic: 'Origin of Beliefs',
              stance: 'Critical reflection allows genuine intellectual autonomy.',
              axis: 'autonomy',
              polarity: 'positive'
            },
            unlocksClueId: 'clue_borrowed_beliefs'
          }
        ]
      },
      env_reply: {
        id: 'env_reply',
        speakerText: 'Honest—rarely comfortable! Yet notice the twist: the moment you *see* the invisible water you swim in, you gain a sliver of distance to examine it.',
        choices: [
          { label: 'Wait—did you and The Architect fall out over this?', nextId: 'secret_reveal' },
          { label: 'Keep questioning with me.', nextId: null }
        ]
      },
      agency_reply: {
        id: 'agency_reply',
        speakerText: 'A bold claim! Keep an eye on your Belief Map across these worlds—let’s see if your decisions in The Society match what you preach in The Library.',
        choices: [
          { label: 'Why do you and The Architect seem tense?', nextId: 'secret_reveal' },
          { label: 'Fair challenge. I accept.', nextId: null }
        ]
      },
      secret_reveal: {
        id: 'secret_reveal',
        speakerText: 'Kaelen wanted a monument that settles humanity’s questions once and for all. I knew that the day humans stop questioning is the day we shrink into machines. Keep your Thought Archive messy and honest!',
        choices: [{ label: 'Note this tension in memory.', nextId: null, unlocksClueId: 'clue_questioner_rift' }]
      }
    }
  },
  {
    id: 'observer',
    name: 'Mira Solis',
    title: 'The Observer',
    epithet: 'Human Behaviour, Memory & Perception',
    accentColor: '#A78BFA',
    personality: 'Quiet, compassionate, hyper-attentive to subtle facial cues, pauses, and the gap between what people do and the stories they tell afterward.',
    backstory: 'Former behavioral researcher who stepped behind the one-way glass of The Mirror city—only to realize observers carry biases too.',
    motivation: 'Helps people distinguish cold observed facts from painful self-deceiving interpretations.',
    beliefs: [
      'People rarely lie outright to themselves; they edit memories gently to protect fragile pride.',
      'Understanding why someone behaved destructively explains the pattern without excusing the harm.'
    ],
    strengths: ['Empathetic pattern reading', 'Nuance', 'Calm non-judgment'],
    weaknesses: ['Hesitates to act decisively while still analyzing', 'Can over-psychologize moral choices'],
    secret: 'Her own notebooks inside The Mirror contain an observation about *you*—not your traits, but how every mind seeks meaning inside ambiguous shadows.',
    homeWorld: 'mirror',
    dialogues: {
      start: {
        id: 'start',
        epistemicTag: 'Fictional Storytelling',
        speakerText: 'In The Mirror, two people can walk out of the exact same silent room—one convinced everyone secretly mocks him, the other convinced nobody even noticed him. Tell me: if you understand *why* someone acts cruelly, does that excuse what they did?',
        choices: [
          {
            label: 'Understanding causes explains behavior, yet moral accountability still stands.',
            nextId: 'distinguish_reply',
            affinityDelta: 2,
            beliefStance: {
              topic: 'Explanation vs. Excuse',
              stance: 'Causal psychology informs empathy without erasing moral responsibility.',
              axis: 'autonomy',
              polarity: 'nuanced'
            },
            unlocksClueId: 'clue_mirror_notebook'
          },
          {
            label: 'If environment shaped them completely, blame makes little sense.',
            nextId: 'determinism_reply',
            affinityDelta: 1,
            beliefStance: {
              topic: 'Explanation vs. Excuse',
              stance: 'Deep conditioning challenges simplistic individual blame.',
              axis: 'empiricism',
              polarity: 'positive'
            },
            unlocksClueId: 'clue_mirror_notebook'
          }
        ]
      },
      distinguish_reply: {
        id: 'distinguish_reply',
        speakerText: 'Yes. Compassion without boundaries turns blind; accountability without understanding turns cruel. Carry that lens into The Society too—people’s fears often masquerade as ideology.',
        choices: [{ label: 'Thank you, Mira.', nextId: null }]
      },
      determinism_reply: {
        id: 'determinism_reply',
        speakerText: 'Spinoza and Skinner would nod—yet notice how even victims ask for accountability so future harm stops. How do we protect people without hatred?',
        choices: [{ label: 'A question worth carrying into The Society.', nextId: null }]
      }
    }
  },
  {
    id: 'rebel',
    name: 'Niko Reyes',
    title: 'The Rebel',
    epithet: 'Questions Institutions & Hidden Power',
    accentColor: '#60A5FA',
    personality: 'Restless, candid, allergic to pretentious jargon, fiercely loyal to everyday people crushed by glossy systems.',
    backstory: 'Grew up in the lower districts of The Society watching automated algorithms deny opportunities while officials called the math "neutral."',
    motivation: 'Exposes who actually pays the cost whenever leaders talk about "efficiency" or "the greater good."',
    beliefs: [
      'Merely being different from the crowd isn’t independent thinking—sometimes rebels just join a smaller uniform.',
      'Every algorithm, law, and tradition quietly encodes someone’s priorities.'
    ],
    strengths: ['Moral courage', 'Ground-level realism', 'Spotlights hidden incentives'],
    weaknesses: ['Distrusts even benign institutions', 'Occasionally impatient with slow empirical science'],
    secret: 'Used to run interference inside The Machine’s network—and knows The Scientist’s neural data and The Society’s surveillance logs share the same code base.',
    homeWorld: 'machine',
    dialogues: {
      start: {
        id: 'start',
        epistemicTag: 'Fictional Storytelling',
        speakerText: 'Everyone loves calling themselves a "free thinker" right up until an institution pays their rent or an algorithm flatters them. Quick reality check: is doing the opposite of society automatically independent thinking?',
        choices: [
          {
            label: 'No—blind contrarianism is still letting the crowd steer you in reverse.',
            nextId: 'sharp_reply',
            affinityDelta: 2,
            beliefStance: {
              topic: 'Independent Thought',
              stance: 'Real independence weighs evidence rather than knee-jerk contrarianism.',
              axis: 'rationalism',
              polarity: 'positive'
            },
            unlocksClueId: 'clue_machine_society_link'
          },
          {
            label: 'Dissent breaks herd momentum, even when messy.',
            nextId: 'dissent_reply',
            affinityDelta: 1,
            beliefStance: {
              topic: 'Independent Thought',
              stance: 'Willingness to dissent protects minorities against groupthink.',
              axis: 'freedom',
              polarity: 'positive'
            },
            unlocksClueId: 'clue_machine_society_link'
          }
        ]
      },
      sharp_reply: {
        id: 'sharp_reply',
        speakerText: 'Spot on! If society goes left and you automatically sprint right without thinking, the crowd still owns your steering wheel. Hey—when you reach The Machine, check how its recommendation code ties back into The Society.',
        choices: [{ label: 'I will trace that link.', nextId: null }]
      },
      dissent_reply: {
        id: 'dissent_reply',
        speakerText: 'True—someone has to break the silence in an Asch conformity room! Just make sure your dissent stands on evidence, not pure ego.',
        choices: [{ label: 'Fair reminder.', nextId: null }]
      }
    }
  },
  {
    id: 'scientist',
    name: 'Dr. Aris Thorne',
    title: 'The Scientist',
    epithet: 'Evidence, Experimentation & Cosmic Humility',
    accentColor: '#38BDF8',
    personality: 'Crisp, intensely curious, allergic to hand-waving, lit up like a child whenever an experiment proves his own hypothesis delightfully wrong.',
    backstory: 'Mapped neural correlates of perception in The Mind Laboratory and orbital mechanics in The Void before hitting the wall where math meets subjective consciousness.',
    motivation: 'Draws an honest razor between established scientific facts, testable hypotheses, and open mysteries.',
    beliefs: [
      'A theory that cannot possibly fail a test explains nothing.',
      'Science tells us astonishingly accurately *how* neurons fire and stars fuse—yet *why* physical firing feels like red or sorrow remains wide open.'
    ],
    strengths: ['Experimental rigor', 'Intellectual honesty', 'Precision'],
    weaknesses: ['Can dismiss poetic or existential wisdom too swiftly', 'Impatient with ambiguity'],
    secret: 'Discovered an anomaly linking brain prediction-error circuits in The Mind Laboratory to quantum probability puzzles in The Void—proving the observer cannot be scrubbed out of knowledge.',
    homeWorld: 'mindlab',
    dialogues: {
      start: {
        id: 'start',
        epistemicTag: 'Fictional Storytelling',
        speakerText: 'Welcome to the boundary between measurement and mystery. We can trace an electrical spike across eighty billion neurons—and predict planetary orbits to the millisecond. Yet tell me: can humans ever understand their own minds completely?',
        choices: [
          {
            label: 'Every tool studying the mind IS the mind—so complete self-transparency may hit natural limits.',
            nextId: 'limit_reply',
            affinityDelta: 2,
            beliefStance: {
              topic: 'Limits of Self-Knowledge',
              stance: 'Observer limits mean science illuminates mind deeply without total closure.',
              axis: 'empiricism',
              polarity: 'nuanced'
            },
            unlocksClueId: 'clue_observer_paradox'
          },
          {
            label: 'Given enough neuroscience and computation, there’s no barrier in principle.',
            nextId: 'reduction_reply',
            affinityDelta: 1,
            beliefStance: {
              topic: 'Limits of Self-Knowledge',
              stance: 'Empirical science can progressively demystify even consciousness.',
              axis: 'rationalism',
              polarity: 'positive'
            },
            unlocksClueId: 'clue_observer_paradox'
          }
        ]
      },
      limit_reply: {
        id: 'limit_reply',
        speakerText: 'Gödel, Heisenberg, and consciousness researchers all nod from different corners! Knowing *where* our instruments stop is real wisdom, not defeat. Try the Brain Lab and bring what you learn to The Void.',
        choices: [{ label: 'I will link Mind Lab and The Void.', nextId: null }]
      },
      reduction_reply: {
        id: 'reduction_reply',
        speakerText: 'Optimistic scientific realism! Just watch carefully inside The Mind Laboratory: separate proven synaptic mechanisms from unresolved theories of subjective qualia.',
        choices: [{ label: 'Agreed—evidence first.', nextId: null }]
      }
    }
  },
  {
    id: 'philosopher',
    name: 'Elena Vance-Kurosawa',
    title: 'The Philosopher',
    epithet: 'Contradictions, Synthesis & Meaning',
    accentColor: '#C084FC',
    personality: 'Warm, incisive, unhurried, listens for the quiet tension hidden inside whatever answer you feel proudest of.',
    backstory: 'Archivist of The Library of Existence who noticed all six worlds carry fragments of a single forgotten dialogue.',
    motivation: 'Never hands out one neat answer; equips you to weave psychology, ethics, science, society, and creation into a personal philosophy you can defend honestly.',
    beliefs: [
      'A contradiction on your Belief Map isn’t a failure—it’s the exact birthplace of deeper thinking.',
      'Knowledge without wisdom is clever engineering; wisdom knows what is worth building.'
    ],
    strengths: ['Cross-disciplinary synthesis', 'Fair steelmanning', 'Patience'],
    weaknesses: ['Reluctant to rush into urgent binary choices'],
    secret: 'Knows the seven worlds are not seven random classrooms—they mirror the seven dimensions of a single human life trying to know itself.',
    homeWorld: 'creation',
    dialogues: {
      start: {
        id: 'start',
        epistemicTag: 'Fictional Storytelling',
        speakerText: 'Look across the Crossroads: Mirror, Library, Society, Mind Lab, Void, Machine, Creation. People ask whether knowledge without wisdom can exist—or whether an indifferent universe prevents meaningful lives. What do you sense binds all seven doors together?',
        choices: [
          {
            label: 'We study matter, society, and code—yet existence only gains meaning when an examined human connects them.',
            nextId: 'connect_reply',
            affinityDelta: 2,
            beliefStance: {
              topic: 'Meaning & Knowledge',
              stance: 'Meaning arises from actively synthesizing understanding with lived responsibility.',
              axis: 'meaning',
              polarity: 'positive'
            },
            unlocksClueId: 'clue_seven_as_one'
          },
          {
            label: 'Perhaps the seven worlds show there is no single tidy answer—only sharper questions.',
            nextId: 'open_reply',
            affinityDelta: 2,
            beliefStance: {
              topic: 'Meaning & Knowledge',
              stance: 'Embracing uncertainty keeps inquiry alive and honest.',
              axis: 'meaning',
              polarity: 'nuanced'
            },
            unlocksClueId: 'clue_seven_as_one'
          }
        ]
      },
      connect_reply: {
        id: 'connect_reply',
        speakerText: 'Yes. Psychology without ethics becomes manipulation; science without reflection forgets why it searches; philosophy without empirical reality floats in clouds. When you enter The Creation, bring clues from every world.',
        choices: [{ label: 'I will gather the threads.', nextId: null }]
      },
      open_reply: {
        id: 'open_reply',
        speakerText: 'Socrates, Nagarjuna, and Zhuangzi would smile at that. Keep asking better questions—and revisit The Creation once the other six rooms illuminate each other.',
        choices: [{ label: 'Onward into the worlds.', nextId: null }]
      }
    }
  }
];
