import { Link } from 'react-router-dom'
import { NavBar } from '../components/NavBar'
import { useAuth } from '../context/AuthContext'
import { useMyList } from '../context/MyListContext'
import { useCatalog } from '../context/CatalogContext'

export function Profile() {
  const { user, logout } = useAuth()
  const { listIds } = useMyList()
  const { getTitleById } = useCatalog()
  const listCount = listIds.filter((id) => getTitleById(id)).length

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-[var(--streamflix-bg)]">
      <NavBar />
      <main className="pt-24 px-6 md:px-12 pb-16">
        <div className="max-w-4xl">
          <h1 className="text-2xl font-bold text-white mb-8">Account</h1>
          <div className="rounded-xl border border-white/15 bg-white/5 p-6 mb-8">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-full bg-red-600/80 flex items-center justify-center text-2xl font-bold text-white">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-xl font-semibold text-white">{user.name}</p>
                <p className="text-white/70">{user.email}</p>
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <Link
                to="/mylist"
                className="rounded-lg bg-white/15 px-4 py-2 text-sm font-medium text-white hover:bg-white/25 transition"
              >
                My List ({listCount})
              </Link>
              <button
                type="button"
                onClick={logout}
                className="rounded-lg border border-white/30 px-4 py-2 text-sm font-medium text-white hover:bg-white/10 transition"
              >
                Sign out
              </button>
            </div>
          </div>
          <p className="text-white/60 text-sm">
            Adaptive profiles and Mood Map coming soon. Your viewing history and preferences will personalize the homepage.
          </p>
        </div>
      </main>
    </div>
  )
}
