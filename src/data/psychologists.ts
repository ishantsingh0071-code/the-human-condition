import { PsychologistProfile } from '../types/game';

export const PSYCHOLOGISTS: PsychologistProfile[] = [
  {
    id: 'wundt',
    name: 'Wilhelm Wundt',
    era: '1832–1920',
    school: 'Structuralism & Experimental Psychology',
    contributions: [
      'Founded the first formal psychological laboratory in Leipzig (1879).',
      'Distinguished psychology as an empirical science separate from philosophy.',
      'Studied immediate conscious experience through controlled introspection.'
    ],
    theories: 'Proposed that complex conscious experiences can be analyzed into basic sensory elements and feelings, measured under experimental laboratory conditions.',
    disagreements: 'William James argued that consciousness is a continuous stream rather than static building blocks; behaviorists later rejected introspection altogether.',
    limitations: 'Trained introspection proved subjective and hard to replicate across laboratories, leading later researchers to rely on observable behavior and neural measures.',
    epistemicNote: 'Historical Interpretation'
  },
  {
    id: 'james',
    name: 'William James',
    era: '1842–1910',
    school: 'Functionalism & Pragmatism',
    contributions: [
      'Authored The Principles of Psychology (1890), framing mind as an adaptive process.',
      'Coined the concept of the "stream of consciousness."',
      'Co-developed the James-Lange theory of emotion.'
    ],
    theories: 'Focused on why mental processes evolved and how habits, attention, and emotions help organisms adapt to their environment.',
    disagreements: 'Opposed Wundt’s structural atomism and disagreed with strict deterministic models by defending pragmatic human agency.',
    limitations: 'Many of his formulations were philosophical and descriptive rather than tightly tested through controlled experimental designs.',
    epistemicNote: 'Philosophical Argument'
  },
  {
    id: 'freud',
    name: 'Sigmund Freud',
    era: '1856–1939',
    school: 'Psychoanalysis',
    contributions: [
      'Popularized the role of unconscious mental processes and psychological defense mechanisms.',
      'Developed talk-based clinical exploration of inner conflict, childhood history, and repression.',
      'Proposed the structural model of Id, Ego, and Superego.'
    ],
    theories: 'Argued that much of human behavior is driven by unconscious desires, early developmental conflicts, and defense mechanisms like projection and rationalization.',
    disagreements: 'Carl Jung rejected Freud’s exclusive emphasis on sexual drive; Alfred Adler emphasized social belonging and inferiority; Karl Popper criticized psychoanalysis as unfalsifiable.',
    limitations: 'Many classical psychoanalytic claims lack empirical falsifiability and clinical evidence; modern cognitive science accepts unconscious processing but not Freud’s specific psychosexual stages.',
    epistemicNote: 'Historical Interpretation'
  },
  {
    id: 'jung',
    name: 'Carl Jung',
    era: '1875–1961',
    school: 'Analytical Psychology',
    contributions: [
      'Introduced concepts of introversion/extraversion, the Shadow, and individuation.',
      'Proposed the collective unconscious and recurring symbolic archetypes across cultures.',
      'Influenced personality psychology and cultural narrative analysis.'
    ],
    theories: 'Viewed psychological growth ("individuation") as integrating conscious identity with repressed or unacknowledged parts of the psyche ("the Shadow").',
    disagreements: 'Split with Freud over libido theory and the nature of the unconscious; empirical psychologists questioned whether inherited archetypes are scientifically testable.',
    limitations: 'Archetype theory is difficult to operationalize and test rigorously in cognitive neuroscience, functioning better as interpretive metaphor than empirical law.',
    epistemicNote: 'Philosophical Argument'
  },
  {
    id: 'adler',
    name: 'Alfred Adler',
    era: '1870–1937',
    school: 'Individual Psychology',
    contributions: [
      'Introduced the "inferiority complex" and striving for competence and belonging.',
      'Emphasized social interest (Gemeinschaftsgefühl) and future goals over past determinism.',
      'Pioneered community mental health and educational counseling.'
    ],
    theories: 'Proposed that humans are motivated by overcoming perceived inadequacy and finding meaningful connection within society.',
    disagreements: 'Rejected Freud’s biological drive determinism and emphasis on sexual conflict.',
    limitations: 'Empirical support for specific birth-order predictions has been weak or inconsistent in large modern replication studies.',
    epistemicNote: 'Scientific Hypothesis'
  },
  {
    id: 'pavlov',
    name: 'Ivan Pavlov',
    era: '1849–1936',
    school: 'Classical Conditioning',
    contributions: [
      'Discovered classical (associative) conditioning while studying canine digestion.',
      'Demonstrated how neutral stimuli become conditioned triggers for automatic responses.',
      'Laid foundational methodology for behavioral neuroscience and learning theory.'
    ],
    theories: 'Showed that organisms learn predictive associations between environmental cues and biologically significant events.',
    disagreements: 'Cognitive psychologists later showed conditioning involves expectation and prediction error, not purely blind reflex.',
    limitations: 'Classical conditioning alone cannot explain abstract reasoning, language syntax, or intentional planning.',
    epistemicNote: 'Established Scientific Fact'
  },
  {
    id: 'skinner',
    name: 'B.F. Skinner',
    era: '1904–1990',
    school: 'Radical Behaviorism',
    contributions: [
      'Formulated operant conditioning: behavior shaped by reinforcement and punishment.',
      'Mapped schedules of reinforcement (variable ratio, fixed interval) still relevant to habit design and digital platforms.',
      'Demonstrated how environments systematically alter behavior frequencies.'
    ],
    theories: 'Argued psychology should study observable behavior-environment contingencies rather than unobservable internal mental states.',
    disagreements: 'Noam Chomsky’s 1959 critique of Skinner’s Verbal Behavior argued stimulus-response reinforcement cannot account for creative human language.',
    limitations: 'Underestimated innate cognitive structures, internal representation, and intrinsic motivation.',
    epistemicNote: 'Established Scientific Fact'
  },
  {
    id: 'piaget',
    name: 'Jean Piaget',
    era: '1896–1980',
    school: 'Cognitive Development',
    contributions: [
      'Showed children think qualitatively differently from adults rather than simply knowing less.',
      'Proposed four stages of cognitive development (sensorimotor to formal operational).',
      'Introduced schemas, assimilation, and accommodation.'
    ],
    theories: 'Children actively construct models of the world through exploration and revising mental schemas when surprised.',
    disagreements: 'Lev Vygotsky emphasized social/cultural scaffolding more heavily than solitary stage maturation.',
    limitations: 'Modern developmental psychology shows infants possess core physical and numerical intuitions earlier than Piaget’s rigid age brackets suggested.',
    epistemicNote: 'Scientific Hypothesis'
  },
  {
    id: 'vygotsky',
    name: 'Lev Vygotsky',
    era: '1896–1934',
    school: 'Sociocultural Cognitive Theory',
    contributions: [
      'Introduced the Zone of Proximal Development (ZPD) and guided scaffolding.',
      'Demonstrated how language and culture shape internal thought.',
      'Bridged social interaction with individual cognitive growth.'
    ],
    theories: 'Higher cognitive functions originate in social dialogue and cultural tools before becoming internalized as private thought.',
    disagreements: 'Contrasted with Piaget’s view that internal maturation precedes and constrains social learning.',
    limitations: 'Premature death at age 37 left several experimental paradigms unfinished and open to varied later interpretations.',
    epistemicNote: 'Scientific Hypothesis'
  },
  {
    id: 'maslow',
    name: 'Abraham Maslow',
    era: '1908–1970',
    school: 'Humanistic Psychology',
    contributions: [
      'Proposed the Hierarchy of Needs from physiological survival to self-actualization.',
      'Shifted psychology’s focus from pathology alone toward human flourishing and potential.'
    ],
    theories: 'Suggested basic survival and safety needs often demand attention before higher creative or existential pursuits flourish.',
    disagreements: 'Cross-cultural researchers noted people frequently pursue meaning, art, or solidarity even amid severe material hardship.',
    limitations: 'The strict pyramid hierarchy lacks universal empirical ordering and relied heavily on Maslow’s subjective selection of "self-actualized" figures.',
    epistemicNote: 'Philosophical Argument'
  },
  {
    id: 'rogers',
    name: 'Carl Rogers',
    era: '1902–1987',
    school: 'Person-Centered Psychology',
    contributions: [
      'Developed client-centered therapy emphasizing empathy, congruence, and unconditional positive regard.',
      'Studied the tension between the "real self" and the "ideal self."'
    ],
    theories: 'People grow authentically when not forced to distort their genuine feelings to earn conditional approval.',
    disagreements: 'Behaviorists argued warmth alone is insufficient without targeted behavioral skill acquisition.',
    limitations: 'Non-directive support may be less effective on its own for specific severe phobias or compulsive disorders compared to structured behavioral methods.',
    epistemicNote: 'Scientific Hypothesis'
  },
  {
    id: 'frankl',
    name: 'Viktor Frankl',
    era: '1905–1997',
    school: 'Logotherapy & Existential Psychology',
    contributions: [
      'Authored Man’s Search for Meaning (1946), drawing on survival in Nazi concentration camps.',
      'Proposed that the "will to meaning" is a central human drive alongside pleasure and power.'
    ],
    theories: 'Humans retain an inner freedom to choose their attitude toward unavoidable suffering and discover meaning through work, love, or courage.',
    disagreements: 'Contrasted with Freud’s pleasure principle and Adler’s power drive; deterministic materialists question how radical attitudinal freedom operates under extreme trauma.',
    limitations: 'Care must be taken not to misread Frankl as blaming sufferers if they struggle to find meaning during acute crisis or depression.',
    epistemicNote: 'Philosophical Argument'
  },
  {
    id: 'bandura',
    name: 'Albert Bandura',
    era: '1925–2021',
    school: 'Social Cognitive Theory',
    contributions: [
      'Demonstrated observational learning ("Bobo doll" studies) without direct reinforcement.',
      'Formulated self-efficacy—how beliefs about one’s capabilities influence persistence and action.'
    ],
    theories: 'Behavior, internal cognition, and social environment interact continuously through reciprocal determinism.',
    disagreements: 'Challenged strict Skinnerian behaviorism by proving humans learn by watching models and imagining consequences.',
    limitations: 'Lab aggression experiments measure short-term imitation under controlled cues and cannot directly predict long-term real-world violence alone.',
    epistemicNote: 'Established Scientific Fact'
  },
  {
    id: 'kahneman',
    name: 'Daniel Kahneman',
    era: '1934–2024',
    school: 'Cognitive Psychology & Behavioral Economics',
    contributions: [
      'With Amos Tversky, mapped systematic cognitive biases: anchoring, availability heuristic, framing effects, and loss aversion.',
      'Popularized the dual-process framework of fast intuitive judgment (System 1) and slower deliberative reasoning (System 2).'
    ],
    theories: 'Human judgment relies on fast mental shortcuts ("heuristics") that work well in everyday life but produce predictable errors under uncertainty.',
    disagreements: 'Gerd Gigerenzer argued many heuristics are "ecologically rational" and outperform complex calculations in real environments.',
    limitations: 'Several social-priming studies associated with System 1 research failed replication, though core cognitive biases like anchoring and framing remain well-replicated.',
    epistemicNote: 'Established Scientific Fact'
  },
  {
    id: 'loftus',
    name: 'Elizabeth Loftus',
    era: '1944–present',
    school: 'Cognitive Memory Research',
    contributions: [
      'Demonstrated the "misinformation effect": post-event wording can alter eyewitness memory.',
      'Showed memory is reconstructive rather than a literal video recording.'
    ],
    theories: 'Every time we recall an event, we reconstruct and potentially update it with new assumptions, suggestions, or emotions.',
    disagreements: 'Sparked heated debates in legal and clinical contexts over how to distinguish genuine recovered memories from suggested false memories.',
    limitations: 'Laboratory misinformation studies cannot ethically replicate severe real-life trauma in full, so caution is needed when generalizing.',
    epistemicNote: 'Established Scientific Fact'
  },
  {
    id: 'erikson',
    name: 'Erik Erikson',
    era: '1902–1994',
    school: 'Psychosocial Development',
    contributions: [
      'Extended development across the entire human lifespan in eight psychosocial stages.',
      'Coined the concept of an "identity crisis" during adolescence and young adulthood.'
    ],
    theories: 'At each life stage—from trust vs. mistrust to integrity vs. despair—humans navigate a central social tension that shapes identity.',
    disagreements: 'Critics noted his stage sequence reflected mid-20th-century Western life trajectories more than universal cultural paths.',
    limitations: 'Difficult to measure rigid stage boundaries quantitatively; identity development often loops across adulthood.',
    epistemicNote: 'Scientific Hypothesis'
  }
];
