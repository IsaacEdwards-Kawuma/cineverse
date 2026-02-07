export type ContentType = 'movie' | 'series'

export type MoodPill = {
  label: string
  percent: number
}

export type Title = {
  id: string
  name: string
  type: ContentType
  description: string
  year: number
  posterUrl: string
  backdropUrl: string
  videoUrl?: string // stream URL – when set, playback uses this instead of default sample
  moodPill?: MoodPill[]
  genres: string[]
  director?: string
  duration?: string // e.g. "2h 14m" or "8 episodes"
  whyTags?: string[] // e.g. "Similar tension", "Same director"
  addedAt?: number // timestamp when added via admin (for "Recently uploaded" row)
}

export type Row = {
  id: string
  title: string
  titles: Title[]
}

export type MoodOption = {
  id: string
  label: string
  icon: string // emoji or short label
  description?: string
}

export type DeepDiveItem = {
  type: 'director' | 'collection' | 'behind-scenes' | 'analysis'
  label: string
  items: { name: string; id?: string }[]
}
