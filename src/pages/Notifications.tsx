import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { NavBar } from '../components/NavBar'
import { useNotifications } from '../context/NotificationsContext'

function formatTime(iso: string) {
  const d = new Date(iso)
  const now = new Date()
  const diff = now.getTime() - d.getTime()
  const mins = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)
  if (mins < 60) return `${mins}m ago`
  if (hours < 24) return `${hours}h ago`
  if (days < 7) return `${days}d ago`
  return d.toLocaleDateString()
}

export function Notifications() {
  const { notifications, markRead, refresh } = useNotifications()

  useEffect(() => {
    refresh()
  }, [refresh])

  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <div className="min-h-screen bg-[var(--streamflix-bg)]">
      <NavBar />
      <main className="pt-24 px-6 md:px-12 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-white">Notifications</h1>
          {unreadCount > 0 && (
            <span className="rounded-full bg-red-600 px-3 py-1 text-sm font-medium text-white">
              {unreadCount} new
            </span>
          )}
        </div>
        <ul className="space-y-2">
          {notifications.length === 0 ? (
            <li className="text-white/60">No notifications yet.</li>
          ) : (
            notifications.map((n) => (
              <li key={n.id}>
                <Link
                  to={n.link ?? '#'}
                  onClick={() => markRead(n.id)}
                  className={`block rounded-xl border p-4 transition ${
                    n.read
                      ? 'border-white/10 bg-white/5 text-white/80'
                      : 'border-white/20 bg-white/10 text-white'
                  }`}
                >
                  <div className="flex justify-between gap-4">
                    <div>
                      <p className="font-semibold">{n.title}</p>
                      <p className="text-sm mt-0.5 opacity-90">{n.body}</p>
                    </div>
                    <span className="text-xs text-white/50 shrink-0">{formatTime(n.createdAt)}</span>
                  </div>
                </Link>
              </li>
            ))
          )}
        </ul>
      </main>
    </div>
  )
}
