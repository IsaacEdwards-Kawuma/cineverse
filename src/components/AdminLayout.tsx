import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const navItems = [
  { to: '/admin', end: true, label: 'Dashboard' },
  { to: '/admin/catalog', end: false, label: 'Catalog' },
  { to: '/admin/analytics', end: false, label: 'Analytics' },
]

export function AdminLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-[#0f0f14] flex">
      {/* Sidebar */}
      <aside className="w-56 flex-shrink-0 border-r border-white/10 bg-black/40 flex flex-col">
        <div className="p-4 border-b border-white/10">
          <Link to="/admin" className="text-lg font-bold text-amber-400">
            CineVerse Admin
          </Link>
        </div>
        <nav className="p-2 flex-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-amber-500/20 text-amber-400'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-2 border-t border-white/10 space-y-1">
          <Link
            to="/"
            className="block rounded-lg px-3 py-2.5 text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white"
          >
            ← Back to site
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full text-left rounded-lg px-3 py-2.5 text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white"
          >
            Sign out
          </button>
        </div>
      </aside>
      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 flex-shrink-0 border-b border-white/10 flex items-center px-6 bg-black/30">
          <span className="text-white/60 text-sm">
            Logged in as <strong className="text-white">{user?.email}</strong> (admin)
          </span>
        </header>
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
