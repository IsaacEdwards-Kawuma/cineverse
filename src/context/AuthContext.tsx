import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react'

export type UserRole = 'user' | 'admin'

export type User = {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
}

const ADMIN_EMAIL = 'admin@cineverse.com'
const ADMIN_PASSWORD = 'admin123'

type AuthContextValue = {
  user: User | null
  isAuthenticated: boolean
  isAdmin: boolean
  login: (email: string, password: string) => Promise<User | null>
  signup: (email: string, password: string, name: string) => Promise<boolean>
  logout: () => void
}

const AUTH_KEY = 'cineverse_user'

const AuthContext = createContext<AuthContextValue | null>(null)

function loadUser(): User | null {
  try {
    const raw = localStorage.getItem(AUTH_KEY)
    if (!raw) return null
    const u = JSON.parse(raw) as User
    if (!u.role) u.role = 'user'
    return u
  } catch {
    return null
  }
}

function saveUser(user: User | null) {
  if (user) localStorage.setItem(AUTH_KEY, JSON.stringify(user))
  else localStorage.removeItem(AUTH_KEY)
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(loadUser)

  useEffect(() => {
    saveUser(user)
  }, [user])

  const login = useCallback(async (email: string, password: string): Promise<User | null> => {
    const trimmed = email.trim()
    if (!trimmed) return null
    // Superuser / admin account
    if (trimmed.toLowerCase() === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      const adminUser: User = {
        id: 'admin-1',
        email: ADMIN_EMAIL,
        name: 'Admin',
        role: 'admin',
      }
      setUser(adminUser)
      return adminUser
    }
    const regularUser: User = {
      id: `user-${Date.now()}`,
      email: trimmed,
      name: trimmed.split('@')[0],
      role: 'user',
    }
    setUser(regularUser)
    return regularUser
  }, [])

  const signup = useCallback(async (email: string, _password: string, name: string): Promise<boolean> => {
    if (!email.trim()) return false
    setUser({
      id: `user-${Date.now()}`,
      email: email.trim(),
      name: (name || email.split('@')[0]).trim(),
      role: 'user',
    })
    return true
  }, [])

  const logout = useCallback(() => {
    setUser(null)
  }, [])

  const value: AuthContextValue = {
    user,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
    login,
    signup,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
