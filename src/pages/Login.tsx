import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const redirect = searchParams.get('redirect') ?? '/'

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!password.trim()) {
      setError('Please enter your password.')
      return
    }
    const user = await login(email, password)
    if (user) {
      if (user.role === 'admin') navigate('/admin', { replace: true })
      else navigate(redirect, { replace: true })
    } else {
      setError('Invalid email or password.')
    }
  }

  return (
    <div className="min-h-screen bg-[var(--streamflix-bg)] flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-md">
        <Link to="/" className="inline-block mb-8 text-2xl font-bold text-white">
          CineVerse
        </Link>
        <div className="rounded-xl border border-white/15 bg-white/5 p-8 shadow-xl">
          <h1 className="text-2xl font-bold text-white mb-6">Sign in</h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-1">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-white/25 bg-white/10 px-4 py-3 text-white placeholder-white/50 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                placeholder="you@example.com"
                required
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-white/80 mb-1">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-white/25 bg-white/10 px-4 py-3 text-white placeholder-white/50 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                placeholder="••••••••"
                required
              />
            </div>
            {error && <p className="text-sm text-red-400">{error}</p>}
            <button
              type="submit"
              className="w-full rounded-lg bg-red-600 py-3 font-semibold text-white transition hover:bg-red-500"
            >
              Sign in
            </button>
          </form>
          <p className="mt-6 text-center text-white/70 text-sm">
            New to CineVerse?{' '}
            <Link to={`/signup${redirect !== '/' ? `?redirect=${encodeURIComponent(redirect)}` : ''}`} className="text-red-400 hover:underline">
              Sign up now
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
