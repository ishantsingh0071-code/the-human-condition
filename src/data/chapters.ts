import { LessonChapter } from '../types/game';

export const CHAPTERS: LessonChapter[] = [
  // WORLD 1: THE MIRROR
  {
    id: 'mirror_ch1',
    worldId: 'mirror',
    chapterNumber: 1,
    title: 'Facts vs. Interpretations',
    subtitle: 'How confirmation bias and memory reconstruction color reality',
    difficultyStage: 1,
    epistemicTag: 'Established Scientific Fact',
    steps: {
      introduction:
        'Imagine two people walking past a coworker who does not say hello. One shrugs and thinks, "She looked distracted." The other spirals: "Everyone here secretly dislikes me." Why does the exact same neutral event trigger two totally different emotional worlds?',
      foundation:
        'Psychology distinguishes raw sensory observation ("a coworker walked past without speaking") from automatic interpretation ("she hates me"). Psychologists Daniel Kahneman and Amos Tversky mapped how fast intuitive thinking (System 1) jumps to conclusions using shortcuts called heuristics, while Elizabeth Loftus proved memory itself edits details to fit our expectations.',
      deepLearning:
        'Confirmation bias leads us to notice and remember clues that match an existing worry while ignoring contradictory evidence. Anchoring locks our estimate onto the first number or impression we hear. Availability heuristic makes dramatic or recent memories feel far more frequent than statistical reality. Even more strikingly, Loftus showed eyewitnesses subtly change memories simply based on how a question is phrased afterward.',
      realWorldConnection:
        'Think of reading an ambiguous text message like "Okay." When you are anxious, your brain projects cold anger onto four letters. In workplaces, courtrooms, and social media feeds, confusing interpretation with observed fact fuels needless conflict and polarization.',
      interactivePrompt: {
        scenario: 'A friend cancels plans last-minute with a short text: "Can’t make it tonight, sorry." What happens if you apply psychological evidence-checking before reacting?',
        options: [
          {
            label: 'Assume they are tired of our friendship and pull away silently.',
            outcome: 'Confirmation bias locks onto rejection, turning an ambiguous text into certainty without evidence.',
            insight: 'Mind-reading feels protective yet often manufactures avoidable loneliness.'
          },
          {
            label: 'List 3 neutral alternative causes (exhaustion, emergency, overwhelm) alongside observed facts.',
            outcome: 'Separating observation ("canceled once briefly") from story ("hates me") lowers needless threat arousal.',
            insight: 'System 2 slows down System 1’s snap threat alarm.'
          }
        ]
      },
      criticalThinking: {
        dilemma: 'If human perception and memory are constantly filtered by bias, can we ever trust our intuition?',
        perspectiveA: 'Intuition works wonderfully in stable, repetitive domains with fast feedback (like chess masters or firefighters)—Kahneman & Klein’s research.',
        perspectiveB: 'Under social ambiguity, rarity, or high emotion, intuition reliably misleads us unless checked against data and alternative explanations.'
      },
      knowledgeTest: {
        question: 'What did Elizabeth Loftus’ memory experiments establish about human recall?',
        options: [
          'Human memory records events like an unchangeable video camera.',
          'Memory is reconstructive and can be altered by post-event suggestions and expectations.',
          'Only children forget details.'
        ],
        correctIndex: 1,
        explanation: 'Every act of remembering reconstructs pieces rather than replaying a locked recording.'
      },
      reflectionPrompt: 'Recall a recent time you felt sure of someone’s motive from a tiny clue. What were the raw observable facts versus your added interpretation?',
      advancedDiscovery: {
        title: 'Cross-World Link: The Epictetus-CBT Bridge',
        content:
          'Modern cognitive therapy (Aaron Beck, Albert Ellis) drew directly from Stoic Epictetus ("people are disturbed not by things, but by their judgments"). Note the clinical guardrail: understanding cognitive distortions empowers everyday self-reflection, never amateur clinical diagnosing of others.',
        relatedPhilosopherIds: ['epictetus', 'hume'],
        unlocksCrossWorldHint: 'Distinguishing facts from interpretations helps you resist social conformity in World 3: The Society.'
      }
    }
  },
  {
    id: 'mirror_ch2',
    worldId: 'mirror',
    chapterNumber: 2,
    title: 'Conditioning, Conformity & Agency',
    subtitle: 'Pavlov, Skinner, Bandura, and why people follow crowds',
    difficultyStage: 2,
    epistemicTag: 'Established Scientific Fact',
    steps: {
      introduction:
        'We like to believe every choice comes from pure isolated willpower. Yet why do phone notification chimes pull our eyes automatically, and why do smart adults sometimes repeat obviously wrong answers just because a room agrees?',
      foundation:
        'Ivan Pavlov discovered classical conditioning (linking cues to reflexes); B.F. Skinner mapped operant conditioning (variable-ratio rewards keep behavior hooked far more powerfully than predictable rewards). Later, Albert Bandura proved humans also learn simply by observing role models—and self-efficacy shapes whether we persist.',
      deepLearning:
        'In Solomon Asch’s famous line-length experiments, ~75% of participants conformed at least once to an obviously wrong unanimous group! Yet adding just ONE dissenting ally dropped conformity sharply. Combined with variable reward loops in digital feeds, social influence quietly nudges attention and habits without overt force.',
      realWorldConnection:
        'Slot machines and infinite-scroll feeds both run on Skinner’s variable-ratio reinforcement schedule—you pull to see *maybe* something exciting this time. Meanwhile, in team meetings, nobody wants to look awkward by asking the first basic question.',
      interactivePrompt: {
        scenario: 'In a team meeting, everyone nods enthusiastically at a flawed plan with clear budget errors. What single action shifts groupthink most reliably according to social psychology?',
        options: [
          {
            label: 'Stay silent so nobody thinks you’re difficult.',
            outcome: 'Illusion of unanimity deepens, locking everyone into a worse outcome.',
            insight: 'Groupthink thrives on polite silence.'
          },
          {
            label: 'Ask one calm factual question ("Can we double-check row 4 numbers?") to break unanimous silence.',
            outcome: 'Research shows even one respectful voice breaks the Asch conformity spell and invites others to speak.',
            insight: 'Courageous clarity lowers the cost for everyone else.'
          }
        ]
      },
      criticalThinking: {
        dilemma: 'If reinforcement schedules and social conformity shape behavior so strongly, where does personal freedom live?',
        perspectiveA: 'Radical behaviorists emphasize redesigning healthier environments rather than blaming willpower alone.',
        perspectiveB: 'Humanistic and existential thinkers (Viktor Frankl, Carl Rogers) argue awareness lets us pause between stimulus and response to choose our stance.'
      },
      knowledgeTest: {
        question: 'Which reinforcement schedule produces the most persistent, habit-forming checking behavior?',
        options: [
          'Rewarding every single attempt predictably',
          'Variable-ratio reinforcement (unpredictable occasional rewards)',
          'Zero rewards ever'
        ],
        correctIndex: 1,
        explanation: 'Unpredictable rewards spike anticipatory dopamine and resist extinction.'
      },
      reflectionPrompt: 'Identify one habit loop in your daily environment triggered by a predictable cue or variable reward. How could you reshape the cue instead of fighting willpower?',
      advancedDiscovery: {
        title: 'From Conditioning to Chomsky’s Cognitive Critique',
        content:
          'B.F. Skinner’s conditioning brilliantly explains habit loops, yet Noam Chomsky proved stimulus-response conditioning alone cannot explain how toddlers invent brand-new grammatical sentences or poets invent original metaphors.',
        relatedPhilosopherIds: ['chomsky', 'skinner' in [] ? 'chomsky' : 'sartre'],
        unlocksCrossWorldHint: 'Understanding variable reinforcement prepares you for Aldous Huxley and attention-economy design in World 6: The Machine.'
      }
    }
  },

  // WORLD 2: THE LIBRARY OF EXISTENCE
  {
    id: 'library_ch1',
    worldId: 'library',
    chapterNumber: 1,
    title: 'How to Read Philosophy Without Reducing It to Slogans',
    subtitle: 'Tracing arguments, context, and competing traditions across 2,500 years',
    difficultyStage: 2,
    epistemicTag: 'Philosophical Argument',
    steps: {
      introduction:
        'A quote graphic on the internet often claims "Nietzsche said X" or "Buddha said Y" in ten glossy words. Yet reducing a philosopher to a postcard slogan hides *why* they argued it, what problem haunted their era, and who sharply disagreed with them.',
      foundation:
        'Every genuine philosophical work is a structured conversation: (1) What problem triggered it? (2) What premises does the thinker accept? (3) What conclusion follows? (4) What objection challenges it? Across Greece, India, China, Africa, and Europe, thinkers argued fiercely using logic, parables, and lived examples.',
      deepLearning:
        'Compare how Socrates (Athens), Gargi (ancient India), and Confucius (Lu) all arose in roughly the same "Axial Age" window questioning blind authority—yet developed distinct methods: Socratic cross-examination, Gargi’s recursive cosmological regress, and Confucian self-cultivation in community.',
      realWorldConnection:
        'When you read political debates or viral essays today, asking "What hidden premise is the speaker taking for granted?" immediately lifts you above shallow cheering or booing.',
      interactivePrompt: {
        scenario: 'You encounter a striking philosophical quote online: "Hell is other people." How do you investigate it accurately?',
        options: [
          {
            label: 'Assume Sartre hated friendship and wanted everyone to live alone.',
            outcome: 'Misreads the line completely! In the play No Exit, characters trap themselves by craving validation while refusing honest vulnerability.',
            insight: 'Context rescues meaning from caricature.'
          },
          {
            label: 'Check the full play No Exit and Sartre’s essays to see what problem he was dramatizing.',
            outcome: 'You discover Sartre actually prized authentic solidarity—warning against letting others’ gaze freeze us in bad faith.',
            insight: 'Reading primary arguments prevents internet-quote distortion.'
          }
        ]
      },
      criticalThinking: {
        dilemma: 'Should we judge historical thinkers by modern moral standards, or strictly by the norms of their own century?',
        perspectiveA: 'Contextualists warn anachronism flattens history; yet contemporaries like Diogenes, Mozi, and Ambedkar proved people in every era *did* challenge unjust norms.',
        perspectiveB: 'Honest study celebrates brilliant insights while naming blind spots (like Aristotle’s defense of slavery or Kant’s early racial prejudices) without erasing either.'
      },
      knowledgeTest: {
        question: 'Why does the game emphasize studying opposing perspectives alongside each philosopher?',
        options: [
          'To prove philosophy has no logic',
          'Because arguments only become clear when tested against their strongest counterarguments',
          'To memorize twice as many dates'
        ],
        correctIndex: 1,
        explanation: 'As J.S. Mill argued, a view untested against strong objections becomes dead dogma.'
      },
      reflectionPrompt: 'Which thinker in the Philosopher Database surprised you most by contradicting a popular stereotype about them?',
      advancedDiscovery: {
        title: 'Global Cross-Currents: Oral & Written Philosophy',
        content:
          'Sophie Oluwole demonstrated that dismissing oral African traditions while revering Socrates (who also wrote zero books!) is inconsistent. Similarly, Al-Ghazali anticipated Hume on causation 650 years earlier, and Nagarjuna’s relational logic resonates with modern relational physics.',
        relatedPhilosopherIds: ['oluwole', 'al_ghazali', 'nagarjuna'],
        unlocksCrossWorldHint: 'Library insights unlock deeper interpretations of symbolic stories in World 7: The Creation.'
      }
    }
  },

  // WORLD 3: THE SOCIETY
  {
    id: 'society_ch1',
    worldId: 'society',
    chapterNumber: 1,
    title: 'Freedom, Security & Fairness',
    subtitle: 'Designing institutions without simplistic political slogans',
    difficultyStage: 3,
    epistemicTag: 'Philosophical Argument',
    steps: {
      introduction:
        'Why do millions of strangers cooperate to build cities, bridges, and hospitals—yet also create crushing inequality, propaganda, and surveillance? Designing a society forces genuine trade-offs where no slogan solves everything for free.',
      foundation:
        'Hobbes prioritized sovereign security against chaos; Locke and Mill defended individual liberty and limits on state power; John Rawls proposed the Veil of Ignorance to ensure fair baselines for the worst-off; Marx, Ambedkar, and Gramsci examined how economic ownership, caste hierarchy, and cultural "common sense" shape real freedom.',
      deepLearning:
        'Notice why simplistic labels fail: pure unregulated markets can concentrate monopolies and starve public safety nets, while rigid centralized command can crush speech, innovation, and local feedback. Meanwhile, Orwell and Chomsky remind us media framing and surveillance quietly shape what citizens even perceive as possible.',
      realWorldConnection:
        'Every debate over city housing, privacy vs crime cameras, public healthcare, or algorithm regulation replays these exact tensions between liberty, equity, security, and civic trust.',
      interactivePrompt: {
        scenario: 'Your fictional city faces rising misinformation and neighborhood safety anxiety. An advisor proposes predictive AI cameras scanning every street corner and auto-flagging "risky" speech.',
        options: [
          {
            label: 'Approve total automated surveillance to maximize short-term crime deterrence.',
            outcome: 'Petty street incidents dip, yet Foucault’s Panopticon effect chills free protest and algorithmic bias flags poorer districts disproportionately.',
            insight: 'Every security gain carries a liberty and trust trade-off.'
          },
          {
            label: 'Pair targeted, court-oversighted safety with civic spaces, media literacy, and transparent audits.',
            outcome: 'Requires slower democratic effort, yet preserves privacy, trust, and minority rights.',
            insight: 'Accountable institutions balance safety with human dignity.'
          }
        ]
      },
      criticalThinking: {
        dilemma: 'Does true freedom mean merely "nobody physically stops you" (negative liberty) or also having education, health, and dignity to use your choices (positive capability)?',
        perspectiveA: 'Negative liberty warns paternalistic states can abuse "helping" you as an excuse to control you.',
        perspectiveB: 'Positive capability (Rawls, Ambedkar, Sen) notes a starving child without schooling isn’t meaningfully free just because no law forbids them from buying a mansion.'
      },
      knowledgeTest: {
        question: 'In John Rawls’ "Veil of Ignorance," how do participants decide fair social rules?',
        options: [
          'They maximize advantages for their own current wealth bracket',
          'They design rules without knowing what wealth, talent, health, or status they will hold in society',
          'They let the strongest ruler decide'
        ],
        correctIndex: 1,
        explanation: 'Removing self-serving bias forces rules that protect even the least advantaged.'
      },
      reflectionPrompt: 'In the Society Simulation, which trade-off felt hardest to balance—and did your policy choice match the values you expressed in earlier worlds?',
      advancedDiscovery: {
        title: 'Cross-World Link: Psychological Fear Fuels Authoritarian Bargains',
        content:
          'When citizens feel isolated and anxious (World 1: The Mirror), Hannah Arendt and Erich Fromm showed people become far more willing to surrender freedom to confident authoritarian promises. Your Society policy decisions directly echo inside World 7: The Creation.',
        relatedPhilosopherIds: ['rawls', 'arendt', 'ambedkar'],
        unlocksCrossWorldHint: 'Your Society policy choice shapes the closing synthesis in World 7: The Creation.'
      }
    }
  },

  // WORLD 4: THE MIND LABORATORY
  {
    id: 'mindlab_ch1',
    worldId: 'mindlab',
    chapterNumber: 1,
    title: 'Neurons, Plasticity & The Hard Problem',
    subtitle: 'Separating established brain science from the open mystery of consciousness',
    difficultyStage: 3,
    epistemicTag: 'Established Scientific Fact',
    steps: {
      introduction:
        'Inside your skull sit roughly 86 billion neurons connected by trillions of synapses. They burn about 20% of your body’s energy just to produce every memory, fear, joke, and heartbeat of awareness.',
      foundation:
        'Established neuroscience proves: (1) Neurons communicate via electrochemical action potentials and neurotransmitters across synapses; (2) Neuroplasticity means repeated firing physically strengthens synaptic connections ("neurons that fire together, wire together"—Donald Hebb); (3) Specialized networks coordinate attention, emotion (amygdala), memory consolidation (hippocampus), and executive reflection (prefrontal cortex).',
      deepLearning:
        'Crucially, science draws an honest boundary between "Easy Problems" (mapping which brain networks light up when you focus, sleep, or recognize faces) and the "Hard Problem of Consciousness" (philosopher David Chalmers): *Why* does physical electrochemical firing feel like the redness of red or the ache of nostalgia from the inside?',
      realWorldConnection:
        'Understanding neuroplasticity replaces fixed-mindset myths ("I’m just bad at math or calmness") with realistic practice: repeated attention physically reshapes synaptic pathways over weeks, while deep sleep consolidates memory.',
      interactivePrompt: {
        scenario: 'A student pulls an all-nighter cramming before an exam instead of sleeping 7 hours. What does established neuroscience predict?',
        options: [
          {
            label: 'More waking hours automatically store more stable memories.',
            outcome: 'Sleep deprivation impairs prefrontal focus and prevents hippocampal memory consolidation.',
            insight: 'Sleep is active neural architecture maintenance, not wasted downtime.'
          },
          {
            label: 'Spaced practice plus proper sleep strengthens synaptic consolidation far better.',
            outcome: 'Slow-wave and REM sleep replay and stabilize newly wired neural connections.',
            insight: 'Working with brain biology outperforms brute-force exhaustion.'
          }
        ]
      },
      criticalThinking: {
        dilemma: 'Is subjective consciousness wholly identical to brain computation, an emergent property, or something deeper still unexplained?',
        perspectiveA: 'Physicalists expect future computational neuroscience to dissolve the mystery just as chemistry explained life without "vital spirits."',
        perspectiveB: 'Phenomenologists and dual-aspect thinkers (Spinoza, Nagel, Chalmers) argue third-person objective scans leave out first-person subjective experience unless bridged by a new paradigm.'
      },
      knowledgeTest: {
        question: 'Which statement accurately distinguishes established neuroscience from an unresolved philosophical/scientific question?',
        options: [
          'Neuroplasticity is unproven myth, while qualia are completely solved.',
          'Synaptic plasticity and brain-region specialization are established facts; how physical spikes generate subjective experience remains unresolved.',
          'Humans only use 10% of their brain.'
        ],
        correctIndex: 1,
        explanation: 'The "10% brain" claim is a myth; plasticity is proven fact; subjective consciousness (the Hard Problem) remains genuinely open.'
      },
      reflectionPrompt: 'Knowing your brain physically rewires toward whatever you rehearse daily (worry, distraction, patience, or curiosity), what habit deserves deliberate neural practice?',
      advancedDiscovery: {
        title: 'Cross-World Link: Prediction Error in Brains & Science',
        content:
          'Modern predictive-processing neuroscience suggests the brain acts like a Bayesian hypothesis-tester—constantly predicting sensory inputs and updating only on surprise ("prediction error"). This directly links Mind Lab to probability and falsification in World 5: The Void!',
        relatedPhilosopherIds: ['ibn_sina', 'spinoza', 'descartes'],
        unlocksCrossWorldHint: 'Completing Mind Lab’s Neural Lab unlocks deeper insight for probability puzzles in World 5: The Void.'
      }
    }
  },

  // WORLD 5: THE VOID
  {
    id: 'void_ch1',
    worldId: 'void',
    chapterNumber: 1,
    title: 'Proof, Probability & Limits of Knowledge',
    subtitle: 'From mathematical certainty to falsifiable physics and cosmic humility',
    difficultyStage: 4,
    epistemicTag: 'Established Scientific Fact',
    steps: {
      introduction:
        'Look up at the night sky: stars obey mathematical gravity across billions of light-years, while subatomic particles obey quantum probability waves. Why does mathematics—a pure child of human thought—describe the physical universe with uncanny precision?',
      foundation:
        'Mathematics builds deductive certainty from explicit axioms (if Euclid’s or set axioms hold, proofs follow necessarily). Natural science works differently: it forms testable hypotheses, runs controlled experiments, measures uncertainty, and follows Karl Popper’s falsifiability standard—never pretending final infallibility.',
      deepLearning:
        'Even math and physics reveal astonishing internal limits! Gödel’s Incompleteness Theorems proved any rich consistent mathematical system contains true statements it cannot prove inside itself. Heisenberg’s Uncertainty Principle and entropy (Second Law of Thermodynamics) impose fundamental physical bounds on measurement and time’s arrow.',
      realWorldConnection:
        'Probability literacy protects you against misleading headlines: confusing correlation with causation, ignoring base rates in medical tests, or misreading randomness (thinking five coin-flips of heads make tails "due next"—the Gambler’s Fallacy).',
      interactivePrompt: {
        scenario: 'A fair coin lands Heads five times in a row. Intuition screams "Tails MUST be overdue now!" What does probability math actually say for flip #6?',
        options: [
          {
            label: 'Tails is now way more likely than 50% to balance things out.',
            outcome: 'That’s the Gambler’s Fallacy! Coins have no memory of past flips.',
            insight: 'Law of Large Numbers dilutes streaks over huge samples—it doesn’t force short-term compensation.'
          },
          {
            label: 'Each independent fair flip remains exactly 50/50.',
            outcome: 'Correct—distinguishing independent trials from conditional updates (like Monty Hall!) is core probabilistic thinking.',
            insight: 'Intuition often conflates independent events with changing-information events.'
          }
        ]
      },
      criticalThinking: {
        dilemma: 'Why does Karl Popper’s falsifiability struggle alongside Thomas Kuhn’s paradigm shifts?',
        perspectiveA: 'Popper demands bold risky tests so pseudoscience cannot hide behind vague excuses.',
        perspectiveB: 'Kuhn shows scientists rarely dump a fruitful paradigm over a single messy measurement—first they check instruments and anomalies until a better paradigm emerges.'
      },
      knowledgeTest: {
        question: 'What makes a scientific hypothesis genuinely "falsifiable" in Popper’s sense?',
        options: [
          'It has already been proven false.',
          'We can specify clear observable evidence that would refute it if it were wrong.',
          'It sounds mysterious and complicated.'
        ],
        correctIndex: 1,
        explanation: 'Risking possible refutation is what turns claims into real empirical science.'
      },
      reflectionPrompt: 'How does accepting scientific uncertainty (never 100% dogma, always open to better evidence) change how you view disagreement?',
      advancedDiscovery: {
        title: 'Relativity, Entropy & Meaning',
        content:
          'Thermodynamics shows isolated systems drift toward higher entropy (disorder)—yet living organisms and conscious minds temporarily create local islands of complex order by radiating heat outward. Knowledge itself is an anti-entropy struggle against confusion.',
        relatedPhilosopherIds: ['popper', 'kuhn', 'pythagoras'],
        unlocksCrossWorldHint: 'Mastering logic and probability prepares you for machine learning algorithms in World 6: The Machine.'
      }
    }
  },

  // WORLD 6: THE MACHINE
  {
    id: 'machine_ch1',
    worldId: 'machine',
    chapterNumber: 1,
    title: 'Algorithms, Neural Networks & Human Responsibility',
    subtitle: 'From lines of code to artificial intelligence and ethical design',
    difficultyStage: 4,
    epistemicTag: 'Established Scientific Fact',
    steps: {
      introduction:
        'Every recommendation feed, search ranking, and AI assistant runs on concrete instructions, data structures, and weighted mathematical functions written by humans. Demystifying code strips away magical awe—showing both what machines do brilliantly and where human ethics must hold the wheel.',
      foundation:
        'Programming rests on variables, conditionals, loops, functions, and data structures. Algorithms differ dramatically in efficiency: scanning a sorted phonebook one page at a time takes O(n) steps, while binary search splits it in half each guess—O(log n)—finding 1 person in 1,000,000 in just 20 steps!',
      deepLearning:
        'Modern machine learning doesn’t hand-code every rule; instead, neural networks adjust numerical weights across examples to minimize prediction error—strikingly inspired by synaptic weights in World 4! Yet algorithms optimize *strictly* whatever proxy metric humans pick (Goodhart’s Law): optimizing "watch-time clicks" can accidentally amplify outrage.',
      realWorldConnection:
        'When hiring software, loan models, or chatbots rely on biased historical data, they automate past human prejudice under a misleading mask of "objective math." Coding literacy lets citizens question opaque systems intelligently.',
      interactivePrompt: {
        scenario: 'You discover an automated hiring filter scores candidates higher mainly when their resumes match historical employees’ hobbies and zip codes.',
        options: [
          {
            label: 'Keep the model as-is because "math cannot be biased."',
            outcome: 'Garbage in, garbage out: statistical pattern-matching silently automates historical exclusion.',
            insight: 'Algorithms reflect data choices, never neutral cosmic justice.'
          },
          {
            label: 'Audit training features, remove proxy biases, and keep accountable human review.',
            outcome: 'Exposes hidden proxies and preserves fairness and appeal rights.',
            insight: 'Engineering requires ethical stewardship alongside speed.'
          }
        ]
      },
      criticalThinking: {
        dilemma: 'If future AI surpasses human accuracy in medical diagnosis or city logistics, where should human authority never be automated away?',
        perspectiveA: 'Maximize accuracy wherever measurable outcomes save lives, with human oversight auditing edge cases.',
        perspectiveB: 'Moral accountability, legal sentencing, dignity judgments, and setting societal values must always belong to accountable humans (Kant & Arendt).'
      },
      knowledgeTest: {
        question: 'Why is binary search (O(log n)) so much faster than linear scan (O(n)) on a sorted million-item list?',
        options: [
          'It guesses randomly until lucky',
          'It eliminates half of the remaining possibilities on every comparison',
          'It skips sorting requirements'
        ],
        correctIndex: 1,
        explanation: 'Halving the search space each step reduces 1,000,000 checks down to at most 20.'
      },
      reflectionPrompt: 'How does seeing inside algorithms and neural weights change how you interact with digital recommendations or AI tools?',
      advancedDiscovery: {
        title: 'Cross-World Link: The Machine Mirrors Its Maker',
        content:
          'Leibniz envisioned binary symbols aiding human reason; Heidegger warned technology tempts us to view people as mere resources; Niko Reyes showed how Machine code feeds Society surveillance. Now bring all six worlds together in World 7: The Creation.',
        relatedPhilosopherIds: ['leibniz', 'heidegger', 'foucault'],
        unlocksCrossWorldHint: 'Solving The Machine’s code lab unlocks the final synthesis in World 7: The Creation.'
      }
    }
  },

  // WORLD 7: THE CREATION
  {
    id: 'creation_ch1',
    worldId: 'creation',
    chapterNumber: 1,
    title: 'Weaving Knowledge Into a Life',
    subtitle: 'Integrating psychology, philosophy, society, neuroscience, science, and technology',
    difficultyStage: 5,
    epistemicTag: 'Unresolved Question',
    steps: {
      introduction:
        'You have stepped through mirrors of bias, halls of 94 thinkers, civic crossroads, living synapses, cosmic laws, and lines of code. Notice no single room held the entire answer to "What does it mean to be human?"—because a human being lives at the intersection of all six.',
      foundation:
        'Psychology explains how our minds distort and adapt; Philosophy interrogates what deserves to matter; Society reminds us nobody flourishes in isolation; Neuroscience anchors consciousness in living biology; Physics & Math reveal cosmic laws alongside limits of proof; Technology amplifies whatever values we encode.',
      deepLearning:
        'Notice the difference between *knowledge* and *wisdom*: knowledge collects true models and technical power; wisdom asks who is harmed, what assumption might be blind, and how to live honorably inside uncertainty without turning cruel or cynical.',
      realWorldConnection:
        'Every major choice ahead—career, relationships, civic participation, facing failure or grief—asks you to combine evidence (science), self-awareness (psychology), ethical courage (philosophy), and tool-craft (technology).',
      interactivePrompt: {
        scenario: 'When your Belief Map spots a genuine tension between two values you hold (for instance, valuing total freedom yet wanting strict community protection), what is the wisest response?',
        options: [
          {
            label: 'Hide the contradiction and pretend I never changed my mind.',
            outcome: 'Protecting ego freezes growth—just like Socrates’ interlocutors.',
            insight: 'Ego defense blocks deeper understanding.'
          },
          {
            label: 'Examine the tension openly, refine my principles, and own the trade-off honestly.',
            outcome: 'Intellectual honesty turns contradiction into sharper self-knowledge.',
            insight: 'Revising beliefs with better reasons is the hallmark of an examined mind.'
          }
        ]
      },
      criticalThinking: {
        dilemma: 'Can humanity construct a shared ethical future when people hold profoundly different philosophical and cultural roots?',
        perspectiveA: 'Wiredu, Rawls, and Tagore point toward overlapping consensus, dialogue across languages, and shared human vulnerability.',
        perspectiveB: 'Machiavelli and Nietzsche warn conflicting power drives never vanish completely—requiring constant vigilance and humility.'
      },
      knowledgeTest: {
        question: 'What is the ultimate aim of THE HUMAN CONDITION’s seven interconnected worlds?',
        options: [
          'To memorize one official philosophy quiz answer',
          'To practice questioning assumptions, weighing evidence, and building your own thoughtful philosophy',
          'To prove one thinker defeated all others'
        ],
        correctIndex: 1,
        explanation: 'The goal is never handing out pre-packaged answers—it is sharpening your ability to ask better questions.'
      },
      reflectionPrompt: 'Synthesize your journey across the seven worlds into a core personal philosophy statement—naming at least one question you still hold open.',
      advancedDiscovery: {
        title: 'The Unfinished Question',
        content:
          'Every ending in The Creation refuses to judge you as a "good" or "bad" person. Instead, your Thought Archive and Belief Map stay alive whenever you return to revise an answer, debate a new thinker, or test a new hypothesis.',
        relatedPhilosopherIds: ['camus', 'socrates', 'tagore'],
      }
    }
  }
];
