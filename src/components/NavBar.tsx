import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function NavBar() {
  const { isAuthenticated, isAdmin } = useAuth()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-gradient-to-b from-black/80 to-transparent transition-colors">
      <Link to="/" className="text-2xl font-bold tracking-tight text-white">
        CineVerse
      </Link>
      <ul className="flex items-center gap-6">
        <li>
          <Link to="/" className="text-sm font-medium text-white/90 hover:text-white transition-colors">
            Home
          </Link>
        </li>
        {isAuthenticated && (
          <li>
            <Link to="/mylist" className="text-sm font-medium text-white/90 hover:text-white transition-colors">
              My List
            </Link>
          </li>
        )}
        <li>
          <Link to="/search" className="text-sm font-medium text-white/90 hover:text-white transition-colors">
            Search
          </Link>
        </li>
        <li>
          <Link to="/notifications" className="text-sm font-medium text-white/90 hover:text-white transition-colors">
            Notifications
          </Link>
        </li>
        {isAdmin && (
          <li>
            <Link to="/admin" className="text-sm font-medium text-amber-400 hover:text-amber-300 transition-colors">
              Dashboard
            </Link>
          </li>
        )}
        {isAuthenticated ? (
          <li>
            <Link to="/profile" className="text-sm font-medium text-white/90 hover:text-white transition-colors">
              Profile
            </Link>
          </li>
        ) : (
          <li>
            <Link to="/login" className="text-sm font-medium text-red-400 hover:text-red-300 transition-colors">
              Log In
            </Link>
          </li>
        )}
      </ul>
    </nav>
  )
}
