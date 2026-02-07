import type { Title, Row, MoodOption } from '../types'

// Placeholder poster/backdrop URLs (using picsum for variety)
const poster = (id: string, w = 300, h = 450) =>
  `https://picsum.photos/seed/${id}/${w}/${h}`
const backdrop = (id: string, w = 1280, h = 720) =>
  `https://picsum.photos/seed/b${id}/${w}/${h}`

export const staticTitles: Title[] = [
  {
    id: 'midnight-run',
    name: 'Midnight Run',
    type: 'movie',
    description: 'A bounty hunter must bring a former accountant from New York to Los Angeles while evading the FBI and the mob.',
    year: 2024,
    posterUrl: poster('midnight-run'),
    backdropUrl: backdrop('midnight-run'),
    moodPill: [
      { label: 'Dark', percent: 80 },
      { label: 'Emotional', percent: 60 },
      { label: 'Suspenseful', percent: 90 },
    ],
    genres: ['Thriller', 'Drama'],
    director: 'Elena Voss',
    duration: '2h 14m',
    whyTags: ['Similar tension', 'Same director'],
  },
  {
    id: 'aurora',
    name: 'Aurora',
    type: 'series',
    description: 'In a near-future colony on Mars, one woman\'s discovery threatens to unravel everything.',
    year: 2024,
    posterUrl: poster('aurora'),
    backdropUrl: backdrop('aurora'),
    moodPill: [
      { label: 'Awe', percent: 95 },
      { label: 'Isolation', percent: 70 },
      { label: 'Think', percent: 85 },
    ],
    genres: ['Sci-Fi', 'Drama'],
    director: 'James Chen',
    duration: '8 episodes',
    whyTags: ['Isolation in space', 'Mind-bending'],
  },
  {
    id: 'golden-hour',
    name: 'Golden Hour',
    type: 'movie',
    description: 'A photographer and a writer spend one day in Paris, chasing light and second chances.',
    year: 2023,
    posterUrl: poster('golden-hour'),
    backdropUrl: backdrop('golden-hour'),
    moodPill: [
      { label: 'Comfort', percent: 88 },
      { label: 'Romantic', percent: 75 },
      { label: 'Visually stunning', percent: 92 },
    ],
    genres: ['Romance', 'Drama'],
    duration: '1h 47m',
    whyTags: ['Dialogue-light', 'Same vibe'],
  },
  {
    id: 'the-silent-forest',
    name: 'The Silent Forest',
    type: 'movie',
    description: 'A detective with a troubled past returns to her hometown to solve a cold case that haunts her.',
    year: 2023,
    posterUrl: poster('silent-forest'),
    backdropUrl: backdrop('silent-forest'),
    moodPill: [
      { label: 'Dark', percent: 85 },
      { label: 'Thrill', percent: 78 },
      { label: 'Think', percent: 82 },
    ],
    genres: ['Thriller', 'Mystery'],
    director: 'Elena Voss',
    duration: '1h 52m',
  },
  {
    id: 'laugh-track',
    name: 'Laugh Track',
    type: 'series',
    description: 'A stand-up comedian navigates fame, family, and the absurdity of modern life.',
    year: 2024,
    posterUrl: poster('laugh-track'),
    backdropUrl: backdrop('laugh-track'),
    moodPill: [
      { label: 'Laugh', percent: 95 },
      { label: 'Comfort', percent: 70 },
      { label: 'Emotional', percent: 55 },
    ],
    genres: ['Comedy', 'Drama'],
    duration: '10 episodes',
  },
  {
    id: 'under-90-escape',
    name: 'Echoes',
    type: 'movie',
    description: 'A 78-minute thriller set in a single location. One night. One stranger. No way out.',
    year: 2023,
    posterUrl: poster('echoes'),
    backdropUrl: backdrop('echoes'),
    moodPill: [
      { label: 'Thrill', percent: 90 },
      { label: 'Dark', percent: 75 },
    ],
    genres: ['Thriller'],
    duration: '1h 18m',
  },
  {
    id: 'rewatchable-1',
    name: 'Neon Dreams',
    type: 'movie',
    description: 'A cult classic from 2019. Cyberpunk Los Angeles, a runaway AI, and the heist of the decade.',
    year: 2019,
    posterUrl: poster('neon-dreams'),
    backdropUrl: backdrop('neon-dreams'),
    moodPill: [
      { label: 'Awe', percent: 88 },
      { label: 'Think', percent: 72 },
    ],
    genres: ['Sci-Fi', 'Action'],
    duration: '2h 05m',
  },
  {
    id: 'hidden-gem-2020',
    name: 'The Last Letter',
    type: 'movie',
    description: 'You missed it in 2020. A wartime romance that critics called "devastating and perfect."',
    year: 2020,
    posterUrl: poster('last-letter'),
    backdropUrl: backdrop('last-letter'),
    moodPill: [
      { label: 'Emotional', percent: 95 },
      { label: 'Comfort', percent: 60 },
    ],
    genres: ['Drama', 'Romance'],
    duration: '1h 58m',
  },
  {
    id: 'visually-stunning',
    name: 'Horizon',
    type: 'movie',
    description: 'Minimal dialogue. Maximum spectacle. A journey across landscapes that feel like another planet.',
    year: 2024,
    posterUrl: poster('horizon'),
    backdropUrl: backdrop('horizon'),
    moodPill: [
      { label: 'Awe', percent: 98 },
      { label: 'Visually stunning', percent: 100 },
    ],
    genres: ['Documentary', 'Adventure'],
    duration: '1h 42m',
  },
  {
    id: 'comfort-pick',
    name: 'Sunday Kitchen',
    type: 'series',
    description: 'A cozy British drama about a family-run bakery. Warm, gentle, and endlessly rewatchable.',
    year: 2022,
    posterUrl: poster('sunday-kitchen'),
    backdropUrl: backdrop('sunday-kitchen'),
    moodPill: [
      { label: 'Comfort', percent: 98 },
      { label: 'Laugh', percent: 65 },
    ],
    genres: ['Drama', 'Comedy'],
    duration: '12 episodes',
  },
  {
    id: 'show-of-the-day',
    name: 'Chronicle',
    type: 'series',
    description: 'The show of the day. A decade-spanning saga of power, family, and the cost of ambition.',
    year: 2024,
    posterUrl: poster('chronicle'),
    backdropUrl: backdrop('chronicle'),
    moodPill: [
      { label: 'Think', percent: 88 },
      { label: 'Dark', percent: 70 },
      { label: 'Emotional', percent: 85 },
    ],
    genres: ['Drama', 'Thriller'],
    director: 'James Chen',
    duration: 'Season 2 now streaming',
  },
  {
    id: 'more-like-midnight',
    name: 'No Exit',
    type: 'movie',
    description: 'Trapped at a rest stop during a blizzard, a young woman discovers a kidnapped child in a car.',
    year: 2022,
    posterUrl: poster('no-exit'),
    backdropUrl: backdrop('no-exit'),
    moodPill: [
      { label: 'Thrill', percent: 92 },
      { label: 'Suspenseful', percent: 88 },
    ],
    genres: ['Thriller'],
    duration: '1h 36m',
    whyTags: ['Similar tension'],
  },
  {
    id: 'more-like-aurora',
    name: 'Void',
    type: 'series',
    description: 'Astronauts on a deep-space mission lose contact with Earth. Something is on the ship.',
    year: 2023,
    posterUrl: poster('void'),
    backdropUrl: backdrop('void'),
    moodPill: [
      { label: 'Isolation', percent: 95 },
      { label: 'Thrill', percent: 80 },
    ],
    genres: ['Sci-Fi', 'Horror'],
    duration: '6 episodes',
    whyTags: ['Isolation in space'],
  },
  // Horror
  {
    id: 'the-house-at-the-end',
    name: 'The House at the End of the Lane',
    type: 'movie',
    description: 'A family moves into a secluded house where the previous owners vanished. Something still lives in the walls.',
    year: 2024,
    posterUrl: poster('house-end'),
    backdropUrl: backdrop('house-end'),
    moodPill: [
      { label: 'Dark', percent: 95 },
      { label: 'Thrill', percent: 88 },
    ],
    genres: ['Horror', 'Thriller'],
    duration: '1h 42m',
  },
  {
    id: 'whisper-woods',
    name: 'Whisper Woods',
    type: 'movie',
    description: 'A documentary crew enters a forest that locals never leave. Found-footage horror from the director of Void.',
    year: 2023,
    posterUrl: poster('whisper-woods'),
    backdropUrl: backdrop('whisper-woods'),
    moodPill: [
      { label: 'Dark', percent: 90 },
      { label: 'Thrill', percent: 92 },
    ],
    genres: ['Horror', 'Mystery'],
    duration: '1h 28m',
  },
  {
    id: 'midnight-mass',
    name: 'Midnight Mass',
    type: 'series',
    description: 'A small island community experiences miraculous events—and unspeakable horrors—after a charismatic priest arrives.',
    year: 2023,
    posterUrl: poster('midnight-mass'),
    backdropUrl: backdrop('midnight-mass'),
    moodPill: [
      { label: 'Dark', percent: 85 },
      { label: 'Think', percent: 70 },
    ],
    genres: ['Horror', 'Drama'],
    duration: '7 episodes',
  },
  {
    id: 'the-cellar',
    name: 'The Cellar',
    type: 'movie',
    description: 'A woman searches for her daughter in a house that hides a bottomless cellar and something that counts.',
    year: 2022,
    posterUrl: poster('the-cellar'),
    backdropUrl: backdrop('the-cellar'),
    moodPill: [
      { label: 'Thrill', percent: 88 },
      { label: 'Dark', percent: 82 },
    ],
    genres: ['Horror'],
    duration: '1h 34m',
  },
  // More TV / Series
  {
    id: 'breaking-tides',
    name: 'Breaking Tides',
    type: 'series',
    description: 'A coastal town is rocked by a shipwreck that washes up a secret. Family drama meets slow-burn mystery.',
    year: 2024,
    posterUrl: poster('breaking-tides'),
    backdropUrl: backdrop('breaking-tides'),
    moodPill: [
      { label: 'Think', percent: 75 },
      { label: 'Emotional', percent: 80 },
    ],
    genres: ['Drama', 'Mystery'],
    duration: '10 episodes',
  },
  {
    id: 'office-legend',
    name: 'Office Legend',
    type: 'series',
    description: 'Mockumentary about the world\'s most boring paper company. A modern comedy classic.',
    year: 2022,
    posterUrl: poster('office-legend'),
    backdropUrl: backdrop('office-legend'),
    moodPill: [
      { label: 'Laugh', percent: 98 },
      { label: 'Comfort', percent: 85 },
    ],
    genres: ['Comedy'],
    duration: '6 seasons',
  },
  {
    id: 'crown-of-thorns',
    name: 'Crown of Thorns',
    type: 'series',
    description: 'Historical drama following a fictional European dynasty. Power, betrayal, and lavish production design.',
    year: 2023,
    posterUrl: poster('crown-of-thorns'),
    backdropUrl: backdrop('crown-of-thorns'),
    moodPill: [
      { label: 'Think', percent: 78 },
      { label: 'Awe', percent: 82 },
    ],
    genres: ['Drama', 'History'],
    duration: '8 episodes',
  },
  {
    id: 'street-legal',
    name: 'Street Legal',
    type: 'series',
    description: 'Legal drama set in a fast-paced law firm. High stakes and moral gray areas.',
    year: 2024,
    posterUrl: poster('street-legal'),
    backdropUrl: backdrop('street-legal'),
    moodPill: [
      { label: 'Think', percent: 80 },
      { label: 'Thrill', percent: 65 },
    ],
    genres: ['Drama', 'Thriller'],
    duration: '12 episodes',
  },
  // Action
  {
    id: 'last-stand-berlin',
    name: 'Last Stand Berlin',
    type: 'movie',
    description: 'One night. One building. A former spy must protect a witness from a squad of assassins.',
    year: 2024,
    posterUrl: poster('last-stand'),
    backdropUrl: backdrop('last-stand'),
    moodPill: [
      { label: 'Thrill', percent: 95 },
      { label: 'Awe', percent: 70 },
    ],
    genres: ['Action', 'Thriller'],
    duration: '1h 55m',
  },
]

export const titles = staticTitles

function byIds(ids: string[], list: Title[], whyMap?: Record<string, string[]>): Title[] {
  const out: Title[] = []
  for (const id of ids) {
    const t = list.find((x) => x.id === id)
    if (t) out.push(whyMap?.[t.id] ? { ...t, whyTags: whyMap[t.id] } : t)
  }
  return out
}

export function buildRows(list: Title[]): Row[] {
  const continueIds = ['aurora', 'laugh-track', 'comfort-pick']
  const becauseIds = ['midnight-run', 'the-silent-forest', 'no-exit']
  const becauseWhy: Record<string, string[]> = {
    'midnight-run': ['Similar tension', 'Same director'],
    'the-silent-forest': ['Same director'],
    'no-exit': ['Similar tension'],
  }
  const under90Ids = ['under-90-escape', 'golden-hour', 'visually-stunning']
  const rewatchIds = ['rewatchable-1', 'comfort-pick', 'aurora']
  const hiddenIds = ['hidden-gem-2020', 'the-silent-forest']
  const visualIds = ['visually-stunning', 'golden-hour', 'rewatchable-1']
  const horror = list.filter((t) => t.genres.includes('Horror'))
  const series = list.filter((t) => t.type === 'series')
  const movies = list.filter((t) => t.type === 'movie').slice(0, 8)
  const action = list.filter((t) => t.genres.includes('Action'))
  const comedy = list.filter((t) => t.genres.includes('Comedy'))
  const recentlyUploaded = list
    .filter((t) => t.addedAt != null)
    .sort((a, b) => (b.addedAt ?? 0) - (a.addedAt ?? 0))
    .slice(0, 12)

  return [
    ...(recentlyUploaded.length > 0
      ? [{ id: 'recently-uploaded', title: 'Recently added', titles: recentlyUploaded }]
      : []),
    { id: 'continue', title: 'Continue Watching', titles: byIds(continueIds, list) },
    { id: 'because', title: 'Because You Watched Midnight Run', titles: byIds(becauseIds, list, becauseWhy) },
    { id: 'horror', title: 'Horror', titles: horror },
    { id: 'tv-shows', title: 'TV Shows & Series', titles: series },
    { id: 'movies', title: 'Movies', titles: movies },
    { id: 'under-90', title: 'Under 90-Minute Escapes', titles: byIds(under90Ids, list) },
    { id: 'rewatchables', title: 'The Great Rewatchables', titles: byIds(rewatchIds, list) },
    { id: 'action', title: 'Action', titles: action.length > 0 ? action : byIds(['rewatchable-1', 'midnight-run'], list) },
    { id: 'comedy', title: 'Comedy', titles: comedy.length > 0 ? comedy : byIds(['laugh-track', 'comfort-pick'], list) },
    { id: 'hidden-gems', title: 'Hidden Gems You Missed in 2020', titles: byIds(hiddenIds, list) },
    { id: 'visually-stunning', title: 'Visually Stunning & Dialogue-Light', titles: byIds(visualIds, list) },
  ]
}

export const rows: Row[] = buildRows(staticTitles)

export const showOfTheDay: Title = staticTitles.find((t) => t.id === 'show-of-the-day') ?? staticTitles[0]

export const moodOptions: MoodOption[] = [
  { id: 'awe', label: 'Awe', icon: '✨', description: 'Spectacular, mind-expanding' },
  { id: 'laugh', label: 'Laugh', icon: '😂', description: 'Comedy and lightness' },
  { id: 'think', label: 'Think', icon: '🧠', description: 'Complex, thought-provoking' },
  { id: 'thrill', label: 'Thrill', icon: '🔥', description: 'Edge-of-your-seat' },
  { id: 'comfort', label: 'Comfort', icon: '🛋️', description: 'Cozy, familiar, safe' },
]

export function getTitleByIdFrom(list: Title[], id: string): Title | undefined {
  return list.find((t) => t.id === id)
}

export function getTitleById(id: string): Title | undefined {
  return staticTitles.find((t) => t.id === id)
}

export function getMoreLikeThisFrom(list: Title[], titleId: string, limit = 6): Title[] {
  const current = getTitleByIdFrom(list, titleId)
  if (!current) return []
  return list
    .filter((t) => t.id !== titleId && t.genres.some((g) => current.genres.includes(g)))
    .slice(0, limit)
}

export function getMoreLikeThis(titleId: string, limit = 6): Title[] {
  return getMoreLikeThisFrom(staticTitles, titleId, limit)
}

export const deepDiveByTitle: Record<string, { type: string; label: string; items: { name: string }[] }[]> = {
  'midnight-run': [
    { type: 'director', label: "Director's Other Works", items: [{ name: 'The Silent Forest' }, { name: 'Echoes' }] },
    { type: 'collection', label: 'Thematic Collections', items: [{ name: 'Isolation in Space' }, { name: 'One Night, One Location' }] },
    { type: 'behind-scenes', label: 'Behind the Scenes', items: [{ name: 'Making the Chase' }, { name: 'Score & Sound' }] },
    { type: 'analysis', label: 'Cultural Analysis', items: [{ name: 'Lessons from the Screenplay' }, { name: 'Vox: Why It Works' }] },
  ],
  aurora: [
    { type: 'director', label: "Director's Other Works", items: [{ name: 'Chronicle' }, { name: 'Void' }] },
    { type: 'collection', label: 'Thematic Collections', items: [{ name: 'Isolation in Space' }, { name: 'Mars on Screen' }] },
    { type: 'behind-scenes', label: 'Behind the Scenes', items: [{ name: 'Building the Colony' }, { name: 'Science Check' }] },
  ],
}

export function getDeepDive(titleId: string) {
  return deepDiveByTitle[titleId] ?? deepDiveByTitle['midnight-run']
}
