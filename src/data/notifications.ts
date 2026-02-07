export type NotificationItem = {
  id: string
  type: 'new_episode' | 'new_release' | 'reminder' | 'promo' | 'mylist'
  title: string
  body: string
  link?: string
  read: boolean
  createdAt: string // ISO
}

export const sampleNotifications: NotificationItem[] = [
  {
    id: '1',
    type: 'new_episode',
    title: 'New episode available',
    body: 'Aurora — Season 1, Episode 5 is now streaming.',
    link: '/title/aurora',
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  },
  {
    id: '2',
    type: 'new_release',
    title: 'Season 2 is here',
    body: 'Chronicle Season 2 is now available. Continue where you left off.',
    link: '/title/show-of-the-day',
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
  },
  {
    id: '3',
    type: 'mylist',
    title: 'Added to My List',
    body: 'Midnight Run was added to your list.',
    link: '/title/midnight-run',
    read: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  },
  {
    id: '4',
    type: 'reminder',
    title: 'Continue watching',
    body: 'You have 3 titles in progress. Pick up where you left off.',
    link: '/',
    read: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
  },
  {
    id: '5',
    type: 'promo',
    title: 'New this week',
    body: 'Horizon, Void, and more — new titles added to CineVerse.',
    link: '/',
    read: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
  },
]
