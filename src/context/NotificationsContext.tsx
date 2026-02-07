import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'

export type NotificationItem = {
  id: string
  type: 'new_episode' | 'new_release' | 'reminder' | 'promo' | 'mylist' | 'admin_upload'
  title: string
  body: string
  link?: string
  read: boolean
  createdAt: string
}

const STORAGE_KEY = 'cineverse_notifications'
const READ_KEY = 'cineverse_notifications_read'

type NotificationsContextValue = {
  notifications: NotificationItem[]
  addNotification: (n: Omit<NotificationItem, 'id' | 'createdAt' | 'read'>) => void
  markRead: (id: string) => void
  refresh: () => void
}

const NotificationsContext = createContext<NotificationsContextValue | null>(null)

function loadFromStorage(): NotificationItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw) as NotificationItem[]
    return []
  } catch {
    return []
  }
}

function getSeedNotifications(): NotificationItem[] {
  return [
    { id: '1', type: 'new_episode', title: 'New episode available', body: 'Aurora — Season 1, Episode 5 is now streaming.', link: '/title/aurora', read: false, createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString() },
    { id: '2', type: 'new_release', title: 'Season 2 is here', body: 'Chronicle Season 2 is now available.', link: '/title/show-of-the-day', read: false, createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString() },
    { id: '3', type: 'mylist', title: 'Added to My List', body: 'Midnight Run was added to your list.', link: '/title/midnight-run', read: true, createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString() },
    { id: '4', type: 'reminder', title: 'Continue watching', body: 'You have 3 titles in progress.', link: '/', read: true, createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString() },
    { id: '5', type: 'promo', title: 'New this week', body: 'Horizon, Void, and more — new titles added to CineVerse.', link: '/', read: true, createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString() },
  ]
}

function loadReadIds(): Set<string> {
  try {
    const raw = localStorage.getItem(READ_KEY)
    return raw ? new Set(JSON.parse(raw) as string[]) : new Set()
  } catch {
    return new Set()
  }
}

function saveToStorage(list: NotificationItem[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
  } catch {}
}

function saveReadIds(ids: Set<string>) {
  try {
    localStorage.setItem(READ_KEY, JSON.stringify([...ids]))
  } catch {}
}

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const list = loadFromStorage()
    if (list.length === 0) {
      const seed = getSeedNotifications()
      saveToStorage(seed)
      return seed
    }
    return list
  })
  const [readIds, setReadIds] = useState<Set<string>>(loadReadIds)

  const refresh = useCallback(() => {
    const list = loadFromStorage()
    const ids = loadReadIds()
    setNotifications(list)
    setReadIds(ids)
  }, [])


  const addNotification = useCallback((n: Omit<NotificationItem, 'id' | 'createdAt' | 'read'>) => {
    const item: NotificationItem = {
      ...n,
      id: `notif-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      createdAt: new Date().toISOString(),
      read: false,
    }
    const list = loadFromStorage()
    list.unshift(item)
    if (list.length > 100) list.length = 100
    saveToStorage(list)
    setNotifications(list)
  }, [])

  const markRead = useCallback((id: string) => {
    setReadIds((prev) => {
      const next = new Set(prev)
      next.add(id)
      saveReadIds(next)
      return next
    })
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    )
  }, [])

  const notificationsWithRead = notifications.map((n) => ({
    ...n,
    read: readIds.has(n.id),
  }))

  return (
    <NotificationsContext.Provider
      value={{
        notifications: notificationsWithRead,
        addNotification,
        markRead,
        refresh,
      }}
    >
      {children}
    </NotificationsContext.Provider>
  )
}

export function useNotifications() {
  const ctx = useContext(NotificationsContext)
  if (!ctx) throw new Error('useNotifications must be used within NotificationsProvider')
  return ctx
}
