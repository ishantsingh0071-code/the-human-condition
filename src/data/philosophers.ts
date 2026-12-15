import { PhilosopherProfile, PhilosopherTradition } from '../types/game';
import { GREEK_ROMAN_EXISTENTIAL_SEEDS, hydratePhilosopher } from './philosophersGreekRomanExistential';
import { MODERN_POLITICAL_SEEDS } from './philosophersModernPolitical';
import { EASTERN_AFRICAN_SEEDS } from './philosophersEasternAfrican';

export const PHILOSOPHERS: PhilosopherProfile[] = [
  ...GREEK_ROMAN_EXISTENTIAL_SEEDS,
  ...MODERN_POLITICAL_SEEDS,
  ...EASTERN_AFRICAN_SEEDS,
].map(hydratePhilosopher);

export const PHILOSOPHER_TRADITIONS: PhilosopherTradition[] = [
  'Ancient Greek',
  'Roman & Stoic',
  'Existentialism & Absurdism',
  'Literary & Philosophical',
  'Modern Western',
  'Political & Social',
  'Indian Philosophy',
  'East Asian Philosophy',
  'African & Other Traditions',
];

export interface ComparisonPair {
  id: string;
  title: string;
  subtitle: string;
  philosopherAId: string;
  philosopherBId: string;
  similarities: string[];
  disagreements: string[];
}

export const FLAGSHIP_COMPARISONS: ComparisonPair[] = [
  {
    id: 'nietzsche-vs-camus',
    title: 'Nietzsche vs. Camus',
    subtitle: 'Meaning, absurdity, and self-overcoming',
    philosopherAId: 'nietzsche',
    philosopherBId: 'camus',
    similarities: [
      'Both confront the collapse of inherited cosmic guarantees without retreating into denial.',
      'Both reject passive nihilism and urge affirming life honestly in the present.'
    ],
    disagreements: [
      'Nietzsche looks toward self-overcoming and the aristocratic creation of higher values; Camus rejects cosmic heroism and defends lucid solidarity and limits ("The Rebel").',
      'Nietzsche treats power and rank as central drives; Camus sets human decency and refusing to murder above grand historical destinies.'
    ]
  },
  {
    id: 'plato-vs-aristotle',
    title: 'Plato vs. Aristotle',
    subtitle: 'Forms, knowledge, and reality',
    philosopherAId: 'plato',
    philosopherBId: 'aristotle',
    similarities: [
      'Both believe reality has intelligible order discoverable by human reason.',
      'Both treat human flourishing and civic justice as deeply linked to cultivating character.'
    ],
    disagreements: [
      'Plato places timeless Forms in an intelligible realm above shifting sensory objects; Aristotle embeds form directly inside physical matter.',
      'Plato relies on mathematical deduction and dialectical ascent; Aristotle begins with systematic empirical observation and biological classification.'
    ]
  },
  {
    id: 'hobbes-vs-rousseau',
    title: 'Hobbes vs. Rousseau',
    subtitle: 'Human nature and social organization',
    philosopherAId: 'hobbes',
    philosopherBId: 'rousseau',
    similarities: [
      'Both analyze political legitimacy through a "State of Nature" and Social Contract.',
      'Both reject the claim that kings rule by innate divine bloodright.'
    ],
    disagreements: [
      'Hobbes sees humans without sovereign enforcement slipping into fearful mutual conflict; Rousseau sees humans as naturally empathetic until property and status vanity corrupt society.',
      'Hobbes empowers an absolute Sovereign for security; Rousseau insists legitimate sovereignty always belongs democratically to the people.'
    ]
  },
  {
    id: 'descartes-vs-hume',
    title: 'Descartes vs. Hume',
    subtitle: 'Knowledge, certainty, and experience',
    philosopherAId: 'descartes',
    philosopherBId: 'hume',
    similarities: [
      'Both rigorously examine what can actually be justified rather than accepting tradition passively.',
      'Both shaped modern cognitive science’s inquiries into perception and selfhood.'
    ],
    disagreements: [
      'Descartes begins from rational doubt to uncover an indubitable thinking "I" and innate clear ideas; Hume looks inward and finds only a shifting bundle of sensory impressions.',
      'Descartes trusts pure deductive certainty; Hume proves empirical induction and causation rest on psychological custom rather than logical necessity.'
    ]
  },
  {
    id: 'confucius-vs-machiavelli',
    title: 'Confucius vs. Machiavelli',
    subtitle: 'Ethics, leadership, and political power',
    philosopherAId: 'confucius',
    philosopherBId: 'machiavelli',
    similarities: [
      'Both wrote during periods of political fragmentation seeking stability and capable leadership.',
      'Both study real historical statesmanship carefully.'
    ],
    disagreements: [
      'Confucius insists lasting order radiates from the leader’s moral integrity and mutual trust; Machiavelli warns a leader who acts strictly virtuous among ruthless rivals risks ruin.',
      'Confucius anchors politics in ethical self-cultivation (Ren & Li); Machiavelli separates political survival (virtù) from conventional private morality.'
    ]
  },
  {
    id: 'buddha-vs-schopenhauer',
    title: 'Buddha vs. Schopenhauer',
    subtitle: 'Desire, suffering, and the human condition',
    philosopherAId: 'buddha',
    philosopherBId: 'schopenhauer',
    similarities: [
      'Both identify restless craving ("tanha" / "Will") as the deep engine of human suffering.',
      'Both see rigid ego-boundaries as illusory and uphold compassion as fundamental.'
    ],
    disagreements: [
      'Schopenhauer leans toward tragic pessimism about blind cosmic Will, offering temporary relief through art and resignation; the Buddha teaches a structured Eightfold Path culminating in awakened freedom and active benevolence.',
      'Schopenhauer preserves a Kantian metaphysical Will beneath appearances; the Buddha refuses speculative metaphysics in favor of observable interdependence.'
    ]
  }
];

export function getPhilosopherById(id: string): PhilosopherProfile | undefined {
  return PHILOSOPHERS.find((p) => p.id === id);
}
