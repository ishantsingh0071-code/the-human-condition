import { QuestionItem } from '../types/game';

export const QUESTIONS: QuestionItem[] = [
  {
    id: 'q_master_1',
    category: 'Psychological',
    format: 'Scenario',
    stage: 1,
    worldId: 'mirror',
    prompt: 'If your beliefs were formed by your environment, how much of your identity is truly yours?',
    context: 'Nearly every accent, moral intuition, and habit you first absorbed arrived before you could critically audit it.',
    options: [
      { id: 'a', text: 'Very little is originally mine—we are mostly customized expressions of upbringing.', stanceTag: 'Environmental Conditioning', beliefAxis: 'empiricism', beliefPolarity: 'positive' },
      { id: 'b', text: 'Origin isn’t destiny: reflection lets us examine, keep, or reshape what shaped us.', stanceTag: 'Reflective Autonomy', beliefAxis: 'autonomy', beliefPolarity: 'positive' },
      { id: 'c', text: 'Identity is a co-authored dialogue between inherited clay and conscious choice.', stanceTag: 'Co-Authored Self', beliefAxis: 'autonomy', beliefPolarity: 'nuanced' }
    ],
    explanation: 'Psychology (Bandura, Vygotsky) confirms culture deeply scaffolds our minds; philosophy (Sartre, Beauvoir) notes reflective awareness creates space to endorse or revise inherited habits.',
    relevantConcepts: ['Social Conditioning', 'Situated Freedom', 'Metacognition'],
    competingPerspectives: ['Hard environmental determinism vs existential self-authorship.'],
    counterarguments: ['Even the standards you use to "audit" your upbringing were partly learned from other voices or books.'],
    realWorldExamples: ['Someone raised in a prejudiced town questioning their childhood assumptions after befriending diverse coworkers.'],
    relatedPhilosopherIds: ['sartre', 'beauvoir', 'locke'],
    furtherQuestions: ['How can you tell when a belief was genuinely examined versus merely absorbed?']
  },
  {
    id: 'q_master_2',
    category: 'Ethical',
    format: 'Moral Dilemma',
    stage: 2,
    worldId: 'mirror',
    prompt: 'Does understanding why someone behaves badly excuse their behaviour?',
    options: [
      { id: 'a', text: 'No—causal explanation reveals roots and helps prevention, yet accountability still protects others.', stanceTag: 'Accountability with Empathy', beliefAxis: 'autonomy', beliefPolarity: 'nuanced' },
      { id: 'b', text: 'Yes, partially—harsh punishment makes less sense when trauma or biology drove the act.', stanceTag: 'Restorative Determinism', beliefAxis: 'empiricism', beliefPolarity: 'positive' },
      { id: 'c', text: 'Understanding shouldn’t even reduce blame; everyone chooses freely in the moment.', stanceTag: 'Strict Responsibility', beliefAxis: 'autonomy', beliefPolarity: 'positive' }
    ],
    explanation: 'Psychologists distinguish explanation from exoneration: tracing chronic stress or modeling explains how harm emerged without declaring the harm acceptable.',
    relevantConcepts: ['Fundamental Attribution Error', 'Moral Agency', 'Restorative Justice'],
    competingPerspectives: ['Retributive accountability vs therapeutic/restorative reform.'],
    counterarguments: ['Pure punishment ignores root causes and repeats harm; pure excusing removes guardrails protecting victims.'],
    realWorldExamples: ['Rehabilitative juvenile justice pairing firm boundaries with trauma support.'],
    relatedPhilosopherIds: ['spinoza', 'kant', 'arendt'],
    furtherQuestions: ['What is the difference between accountability that repairs versus vengeance?']
  },
  {
    id: 'q_master_3',
    category: 'Social',
    format: 'Scenario',
    stage: 2,
    worldId: 'society',
    prompt: 'Can a majority be wrong even when everyone agrees?',
    options: [
      { id: 'a', text: 'Yes—history repeatedly saw unanimous social consensus uphold false science and severe injustice.', stanceTag: 'Anti-Conformity Realism', beliefAxis: 'freedom', beliefPolarity: 'positive' },
      { id: 'b', text: 'Usually consensus signals practical wisdom, though dissent must remain legally protected.', stanceTag: 'Bounded Consensus', beliefAxis: 'security', beliefPolarity: 'nuanced' },
      { id: 'c', text: 'Only independent empirical testing or moral principle—not headcount—establishes truth.', stanceTag: 'Epistemic Independence', beliefAxis: 'rationalism', beliefPolarity: 'positive' }
    ],
    recommendedOptionId: 'a',
    explanation: 'Both Asch’s conformity experiments and history (geocentrism, slavery, bloodletting) prove consensus can reflect shared blind spots or fear of dissent.',
    relevantConcepts: ['Groupthink', 'Asch Conformity', 'Tyranny of the Majority'],
    competingPerspectives: ['Wisdom of crowds works when judgments are independent; it fails catastrophically when people copy each other!'],
    counterarguments: ['Constant suspicion of expert consensus can also fuel baseless conspiracy theories—evidence quality matters more than merely rejecting majorities.'],
    realWorldExamples: ['Galileo facing consensus geocentrism; whistleblowers inside groupthink committees.'],
    relatedPhilosopherIds: ['mill', 'kierkegaard', 'ambedkar'],
    furtherQuestions: ['How do we tell genuine expert consensus apart from groupthink?']
  },
  {
    id: 'q_master_4',
    category: 'Psychological',
    format: 'Open Reflection',
    stage: 2,
    worldId: 'mirror',
    prompt: 'Are you pursuing your goals because you genuinely value them?',
    options: [
      { id: 'a', text: 'Many goals began as borrowed status scripts ("amour-propre") that deserve honest pruning.', stanceTag: 'Intrinsic Audit', beliefAxis: 'meaning', beliefPolarity: 'positive' },
      { id: 'b', text: 'Social approval and personal passion blend together—some overlap is healthy.', stanceTag: 'Balanced Motivation', beliefAxis: 'meaning', beliefPolarity: 'nuanced' },
      { id: 'c', text: 'External milestones keep me disciplined even when intrinsic motivation dips.', stanceTag: 'Structured Drive', beliefAxis: 'security', beliefPolarity: 'positive' }
    ],
    explanation: 'Self-Determination Theory distinguishes intrinsic meaning from extrinsic status pressure; Rousseau warned vanity ("amour-propre") traps us chasing applause.',
    relevantConcepts: ['Intrinsic vs Extrinsic Motivation', 'Amour-Propre', 'Mimetic Desire'],
    competingPerspectives: ['Existential authenticity vs pragmatic social integration.'],
    counterarguments: ['Zero concern for external feedback can drift into isolation; total dependence on applause breeds burnout.'],
    realWorldExamples: ['Realizing you chased a prestigious degree purely to quiet family comparison rather than out of curiosity.'],
    relatedPhilosopherIds: ['rousseau', 'nietzsche', 'tolstoy'],
    furtherQuestions: ['If nobody could ever know about your achievement, would you still want it?']
  },
  {
    id: 'q_master_5',
    category: 'Philosophical',
    format: 'Logical Paradox',
    stage: 3,
    worldId: 'library',
    prompt: 'Is being different from society necessarily independent thinking?',
    options: [
      { id: 'a', text: 'No—reflexively doing the opposite of the crowd still lets the crowd dictate your direction.', stanceTag: 'Reasoned Independence', beliefAxis: 'rationalism', beliefPolarity: 'positive' },
      { id: 'b', text: 'Being different creates friction that at least forces people to notice hidden norms.', stanceTag: 'Disruptive Dissent', beliefAxis: 'freedom', beliefPolarity: 'positive' }
    ],
    recommendedOptionId: 'a',
    explanation: 'True independent thinking evaluates claims on evidence and ethics—sometimes agreeing with society (e.g., washing hands, basic fairness) and sometimes dissenting.',
    relevantConcepts: ['Anti-Conformity vs Independence', 'Critical Thinking'],
    competingPerspectives: ['Nonconformity breaks herd inertia, yet contrarianism for shock value becomes a uniform of its own.'],
    counterarguments: ['Sometimes dissenters look "reflexively contrarian" simply because mainstream institutions ignored vital anomalies for decades.'],
    realWorldExamples: ['Rejecting proven vaccines solely because "everyone agrees on them" is contrarianism, not independent scientific reasoning.'],
    relatedPhilosopherIds: ['diogenes', 'socrates', 'popper'],
    furtherQuestions: ['When did you last agree with a majority *after* seriously testing the opposite view?']
  },
  {
    id: 'q_master_6',
    category: 'Scientific',
    format: 'Evidence Evaluation',
    stage: 3,
    worldId: 'void',
    prompt: 'Can knowledge exist without understanding?',
    options: [
      { id: 'a', text: 'Information and predictive accuracy can exist without understanding (e.g., a black-box neural net), yet genuine human knowledge requires grasping *why*.', stanceTag: 'Understanding Beyond Data', beliefAxis: 'rationalism', beliefPolarity: 'positive' },
      { id: 'b', text: 'Reliable predictive control IS practical knowledge, even before we grasp underlying causes.', stanceTag: 'Pragmatic Instrumentalist', beliefAxis: 'empiricism', beliefPolarity: 'positive' }
    ],
    explanation: 'Ancient sailors navigated reliably by stars centuries before astrophysics; modern ML models classify tumors without "understanding" biology. Epistemology distinguishes know-how, factual recall, and deep causal comprehension.',
    relevantConcepts: ['Epistemology', 'Black-Box AI', 'Causal vs Correlational Knowledge'],
    competingPerspectives: ['Plato’s Meno (true opinion vs reasoned account) vs pragmatic instrumentalism.'],
    counterarguments: ['Without understanding underlying mechanisms, systems fail catastrophically when conditions shift slightly outside training data!'],
    realWorldExamples: ['Memorizing formulas to pass a math test vs understanding why the proof holds.'],
    relatedPhilosopherIds: ['plato', 'aristotle', 'wittgenstein'],
    furtherQuestions: ['If an AI predicts accurately without explaining why, should we call that intelligence?']
  },
  {
    id: 'q_master_7',
    category: 'Existential',
    format: 'Moral Dilemma',
    stage: 4,
    worldId: 'creation',
    prompt: 'If success requires sacrificing your values, is it still success?',
    options: [
      { id: 'a', text: 'No—losing the integrity you wanted success to serve hollows out the victory.', stanceTag: 'Integrity First', beliefAxis: 'meaning', beliefPolarity: 'positive' },
      { id: 'b', text: 'Sometimes rigid ideals must bend under tragic real-world trade-offs to protect others.', stanceTag: 'Tragic Realism', beliefAxis: 'security', beliefPolarity: 'nuanced' }
    ],
    explanation: 'Socrates, Kant, and Tolstoy argued external victory bought by moral betrayal destroys the inner person; political realists like Machiavelli warn clean hands aren’t always available in crises.',
    relevantConcepts: ['Moral Integrity', 'Dirty Hands Dilemma', 'Intrinsic Ends'],
    competingPerspectives: ['Virtue ethics vs consequentialist crisis trade-offs.'],
    counterarguments: ['Calling every compromise "betrayal" ignores cases where bending minor pride saves real lives.'],
    realWorldExamples: ['Accepting deceptive marketing metrics to win promotion while hurting trusting customers.'],
    relatedPhilosopherIds: ['socrates', 'tolstoy', 'machiavelli'],
    furtherQuestions: ['Which personal values are non-negotiable anchors, and which are merely preferences?']
  },
  {
    id: 'q_master_8',
    category: 'Scientific',
    format: 'Logical Paradox',
    stage: 4,
    worldId: 'mindlab',
    prompt: 'Can humans ever understand their own minds completely?',
    options: [
      { id: 'a', text: 'We can map neural circuits deeply, yet an observer trying to swallow itself whole may always face structural blind spots.', stanceTag: 'Bounded Self-Knowledge', beliefAxis: 'empiricism', beliefPolarity: 'nuanced' },
      { id: 'b', text: 'Collaborative science, neuroscience, and computation face no hard wall in principle.', stanceTag: 'Scientific Optimism', beliefAxis: 'rationalism', beliefPolarity: 'positive' }
    ],
    explanation: 'Neuroscience reveals vast unconscious processing, confirmation bias, and reconstructive memory—meaning introspection alone misses most of our own machinery, while third-person brain scans still leave subjective qualia puzzling.',
    relevantConcepts: ['Unconscious Processing', 'Hard Problem of Consciousness', 'Gödelian Self-Reference'],
    competingPerspectives: ['Physicalist optimism vs mysterian / phenomenological limits.'],
    counterarguments: ['Even partial self-knowledge dramatically improves compassion, therapy, and decision hygiene!'],
    realWorldExamples: ['Split-brain patients inventing fluent stories to explain actions triggered by the non-verbal hemisphere.'],
    relatedPhilosopherIds: ['hume', 'kahneman' in [] ? 'hume' : 'kant', 'krishnamurti'],
    furtherQuestions: ['What changes in how we treat others once we admit we don’t fully know even ourselves?']
  },
  {
    id: 'q_master_9',
    category: 'Technological',
    format: 'Moral Dilemma',
    stage: 5,
    worldId: 'machine',
    prompt: 'If an artificial intelligence can make statistically better decisions, should it have authority over human decisions?',
    options: [
      { id: 'a', text: 'Use AI strictly as transparent decision *support*—never surrender moral responsibility, dignity, or appeal rights.', stanceTag: 'Human-in-Command', beliefAxis: 'freedom', beliefPolarity: 'positive' },
      { id: 'b', text: 'In narrow high-stakes domains (like medical triage or traffic safety), superior accuracy justifies bounded delegation.', stanceTag: 'Calibrated Delegation', beliefAxis: 'security', beliefPolarity: 'positive' }
    ],
    explanation: 'Accuracy on past metrics isn’t neutral wisdom: statistical systems amplify historical data bias, lack lived moral accountability, and risk Arendt’s "banality of evil" when humans say "the algorithm decided."',
    relevantConcepts: ['Algorithmic Accountability', 'Goodhart’s Law', 'Human Autonomy'],
    competingPerspectives: ['Utilitarian error-reduction vs Kantian dignity and democratic accountability.'],
    counterarguments: ['Refusing reliable diagnostic tools purely out of human ego can also cost lives—meaning rigorous transparency and human oversight together are crucial.'],
    realWorldExamples: ['Automated parole risk scores repeating historical policing disparities.'],
    relatedPhilosopherIds: ['arendt', 'foucault', 'kant'],
    furtherQuestions: ['Who is morally accountable when an autonomous recommendation harms someone?']
  },
  {
    id: 'q_master_10',
    category: 'Existential',
    format: 'Open Reflection',
    stage: 5,
    worldId: 'creation',
    prompt: 'If the universe has no predetermined purpose, does that prevent humans from creating meaningful lives?',
    options: [
      { id: 'a', text: 'No—unwritten stars leave us free to author love, justice, science, and art with full responsibility.', stanceTag: 'Created Meaning', beliefAxis: 'meaning', beliefPolarity: 'positive' },
      { id: 'b', text: 'Meaning isn’t invented from nothing either; it grows where conscious care meets real interconnection.', stanceTag: 'Relational Meaning', beliefAxis: 'meaning', beliefPolarity: 'nuanced' }
    ],
    explanation: 'Camus, Sartre, Beauvoir, and Victor Frankl show human meaning doesn’t require a pre-printed cosmic script—though traditions like Stoicism, Vedanta, and Daoism ask whether deeper relational harmony underlies our search.',
    relevantConcepts: ['Existential Meaning', 'Absurdism', 'Relational Interdependence'],
    competingPerspectives: ['Existential construction vs natural teleology / contemplative unity.'],
    counterarguments: ['If meaning is purely self-invented, why do selfish fantasies feel hollow compared to contributing beyond ourselves?'],
    realWorldExamples: ['Finding profound purpose in mentoring, scientific curiosity, friendship, or easing another person’s suffering.'],
    relatedPhilosopherIds: ['camus', 'sartre', 'tagore'],
    furtherQuestions: ['What question do you most want your own life to be an answer to?']
  },
  // Additional Mathematical / Logical / Scientific Stage Questions
  {
    id: 'q_math_prob_1',
    category: 'Mathematical',
    format: 'Logical Paradox',
    stage: 3,
    worldId: 'void',
    prompt: 'A screening test for a rare condition (1 in 1,000 people) is 99% accurate (1% false positive rate). You test positive. Roughly what is the probability you actually have the condition?',
    options: [
      { id: 'a', text: 'About 99%', stanceTag: 'Base Rate Neglect' },
      { id: 'b', text: 'Around 9% (about 1 in 11)', stanceTag: 'Bayesian Reasoning' },
      { id: 'c', text: 'Exactly 50%', stanceTag: 'Naive Split' }
    ],
    recommendedOptionId: 'b',
    explanation: 'Out of 1,000 people: ~1 true carrier tests positive, while ~10 healthy people (1% of 999) get false positives! So 1 out of ~11 positives is truly positive (~9%). Ignoring base rates is a classic cognitive error.',
    relevantConcepts: ['Bayes’ Theorem', 'Base Rate Fallacy', 'Availability Heuristic'],
    competingPerspectives: ['Intuitive System 1 latches onto "99% accurate" while neglecting rare prior prevalence.'],
    counterarguments: ['This is precisely why doctors run confirmatory second tests before alarming patients!'],
    realWorldExamples: ['Medical diagnostics, fraud detection algorithms, cybersecurity false alarms.'],
    relatedPhilosopherIds: ['popper', 'russell'],
    furtherQuestions: ['How many everyday panic headlines ignore denominator base rates?']
  },
  {
    id: 'q_logic_paradox_1',
    category: 'Logical',
    format: 'Logical Paradox',
    stage: 4,
    worldId: 'void',
    prompt: 'In a village, the barber shaves every villager—and ONLY those villagers—who do not shave themselves. Does the barber shave himself?',
    options: [
      { id: 'a', text: 'Yes, he shaves himself.' },
      { id: 'b', text: 'No, he does not.' },
      { id: 'c', text: 'Neither is consistent—the rule itself contains a self-referential contradiction.' }
    ],
    recommendedOptionId: 'c',
    explanation: 'If he shaves himself, by rule he must NOT shave himself; if he doesn’t, by rule he MUST! Bertrand Russell used this exact logic to uncover Russell’s Paradox in naive set theory, transforming modern logic and programming type systems.',
    relevantConcepts: ['Russell’s Paradox', 'Self-Reference', 'Consistent Formal Systems'],
    competingPerspectives: ['Leads directly into Type Theory and Gödel’s Incompleteness limits.'],
    counterarguments: ['The puzzle isn’t a trick wordplay—it shows unrestricted self-referential rules break formal logic.'],
    realWorldExamples: ['Preventing infinite self-referential loops in programming compilers and type theory.'],
    relatedPhilosopherIds: ['russell', 'wittgenstein'],
    furtherQuestions: ['What limits appear whenever a system tries to completely describe itself?']
  }
];
