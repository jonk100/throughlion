/**
 * @file homeData.ts
 * Sample content data for the homepage.
 *
 * In production, this would be replaced by Astro content collections
 * queried from the src/content/ directory using the schemas in
 * src/data/content/schema/.
 */

import type { Article } from '../components/layout/FeaturedGrid.astro';
import type { Theme } from '../components/layout/ThemeExplorer.astro';
import type { TimelineEntry } from '../components/layout/TimelineRail.astro';

// ─── Articles ──────────────────────────────────────────────────

/** @type Featured and recent articles for the homepage grid */
export const homeArticles: Article[] = [
  {
    title: 'The Grain That Built Empires: Wheat, Labor, and Control in the Ancient World',
    href: '/articles/wheat-labor-ancient-world',
    excerpt: 'Across three millennia, the cultivation of wheat shaped not just diets but entire systems of political power. In Mesopotamia, Egypt, and Rome, those who controlled the granary controlled the state.',
    era: 'Ancient World',
    themes: ['Labor', 'Systems'],
    date: '3200 BCE – 400 CE',
    readTime: '14 min read',
  },
  {
    title: 'What Ordinary Romans Feared',
    href: '/articles/ordinary-roman-fear',
    excerpt: 'Not barbarians, not emperors — but fire, debt, and the uncertainty of bread.',
    era: 'Roman Empire',
    themes: ['Ordinary Life'],
    date: 'c. 100 CE',
    readTime: '9 min read',
  },
  {
    title: 'The Horse as Historical Actor',
    href: '/articles/horse-historical-actor',
    excerpt: 'How equine mobility restructured trade networks, warfare, and the meaning of distance across the ancient steppe.',
    era: 'Eurasian Steppe',
    themes: ['Animals', 'Technology'],
    date: '3500 – 1000 BCE',
    readTime: '11 min read',
  },
  {
    title: 'Plague, Disruption, and the Systems That Survived',
    href: '/articles/plague-systems-survived',
    excerpt: 'The Black Death did not simply kill people. It dissolved contracts, rewrote land relations, and fractured the feudal system from the inside.',
    era: 'Medieval Europe',
    themes: ['Systems', 'Collapse'],
    date: '1347 – 1353',
    readTime: '16 min read',
  },
  {
    title: 'The Weight of Water: Irrigation, Power, and State Formation',
    href: '/articles/water-irrigation-power',
    excerpt: 'In the ancient near east, whoever organized water controlled everything else.',
    era: 'Mesopotamia',
    themes: ['Infrastructure', 'Power'],
    date: '4000 – 2000 BCE',
    readTime: '12 min read',
  },
];

// ─── Themes ────────────────────────────────────────────────────

/** @type Primary thematic discovery axes */
export const homeThemes: Theme[] = [
  {
    id: 'ordinary-life',
    title: 'Ordinary Life',
    description: 'What did it actually feel like to live through history? Food, work, fear, routine, animals.',
    href: '/themes/ordinary-life',
    symbol: '◎',
    count: 84,
  },
  {
    id: 'systems',
    title: 'Systems & Pressure',
    description: 'How civilizations accumulate structural pressure until transformation — or collapse — becomes inevitable.',
    href: '/themes/systems',
    symbol: '⬡',
    count: 61,
  },
  {
    id: 'animals',
    title: 'Animals in Civilization',
    description: 'Horses, oxen, dogs, rats: co-participants in human history rather than peripheral detail.',
    href: '/themes/animals',
    symbol: '◈',
    count: 42,
  },
  {
    id: 'technology',
    title: 'Technology & Consciousness',
    description: 'How new tools restructured perception, communication, labor, and the social order.',
    href: '/themes/technology',
    symbol: '◭',
    count: 55,
  },
  {
    id: 'power',
    title: 'Power & Legitimacy',
    description: 'How rulers maintained authority — through belief, narrative, fear, and the management of expectation.',
    href: '/themes/power',
    symbol: '◇',
    count: 78,
  },
  {
    id: 'collapse',
    title: 'Collapse & Transformation',
    description: 'When systems reach their limits: gradual erosion, sudden rupture, and what endures.',
    href: '/themes/collapse',
    symbol: '◬',
    count: 39,
  },
];

// ─── Timeline Entries ──────────────────────────────────────────

/** @type Homepage timeline preview — key moments across eras */
export const homeTimeline: TimelineEntry[] = [
  {
    year: '3200 BCE',
    title: 'Writing Systems Emerge in Mesopotamia',
    description: 'The first known writing appears not as literature, but as grain accounting. Administration precedes poetry.',
    era: 'Ancient Near East',
    type: 'milestone',
    href: '/events/writing-emergence',
  },
  {
    year: '2500 BCE',
    title: 'Pyramid Construction at Peak',
    description: 'Tens of thousands of laborers — not slaves, but organized workers — live in a company town built by the state.',
    era: 'Ancient Egypt',
    type: 'event',
    href: '/events/pyramid-labor',
  },
  {
    year: '500 BCE',
    title: 'Classical Age',
    description: 'Athens, Persia, Confucius, the Buddha — a century of parallel philosophical revolutions across disconnected civilizations.',
    era: 'Axial Age',
    type: 'era',
  },
  {
    year: '79 CE',
    title: 'Vesuvius Preserves Pompeii',
    description: 'The eruption freezes a city mid-life: bakeries, brothels, electoral graffiti, a dog on a chain.',
    era: 'Roman Empire',
    type: 'milestone',
    href: '/events/pompeii',
  },
  {
    year: '1347',
    title: 'Black Death Arrives in Sicily',
    description: `'Within four years, 30–50% of Europe's population is dead. The social order begins to dissolve quietly before it fractures loudly.'`,
    era: 'Medieval Europe',
    type: 'milestone',
    href: '/events/black-death-arrival',
  },
  {
    year: '1440s',
    title: 'The Printing Press',
    description: `'Gutenberg's press does not just spread ideas — it restructures who can have ideas, who can verify them, and what authority means.'`,
    era: 'Early Modern',
    type: 'milestone',
    href: '/events/printing-press',
  },
];