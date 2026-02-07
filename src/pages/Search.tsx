import { useState, useMemo } from 'react'
import { NavBar } from '../components/NavBar'
import { TitleCard } from '../components/TitleCard'
import { useCatalog } from '../context/CatalogContext'
import type { Title } from '../types'

export function Search() {
  const [query, setQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState<'all' | 'movie' | 'series'>('all')
  const [genreFilter, setGenreFilter] = useState<string>('')
  const { titles } = useCatalog()

  const genres = useMemo(() => {
    const set = new Set<string>()
    titles.forEach((t) => t.genres.forEach((g) => set.add(g)))
    return Array.from(set).sort()
  }, [titles])

  const results = useMemo(() => {
    let list: Title[] = titles
    const q = query.trim().toLowerCase()
    if (q) {
      list = list.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.genres.some((g) => g.toLowerCase().includes(q)) ||
          t.description.toLowerCase().includes(q)
      )
    }
    if (typeFilter !== 'all') {
      list = list.filter((t) => t.type === typeFilter)
    }
    if (genreFilter) {
      list = list.filter((t) => t.genres.includes(genreFilter))
    }
    return list
  }, [query, typeFilter, genreFilter])

  return (
    <div className="min-h-screen bg-[var(--streamflix-bg)]">
      <NavBar />
      <main className="pt-24 px-6 md:px-12 pb-16">
        <h1 className="text-2xl font-bold text-white mb-6">Search</h1>
        <div className="flex flex-col gap-4 mb-8">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for movies and series..."
            className="w-full max-w-xl rounded-lg border border-white/25 bg-white/10 px-4 py-3 text-white placeholder-white/50 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
            autoFocus
          />
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-3 items-center">
              <span className="text-sm font-medium text-white/90">Type:</span>
              {(['all', 'movie', 'series'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTypeFilter(t)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                    typeFilter === t
                      ? 'bg-red-600 text-white ring-2 ring-white ring-offset-2 ring-offset-[var(--streamflix-bg)] shadow-lg'
                      : 'bg-white/20 text-white/90 hover:bg-white/30 border border-white/30'
                  }`}
                >
                  {t === 'all' ? 'All' : t === 'movie' ? 'Movies' : 'TV & Series'}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-sm font-medium text-white/90 w-full sm:w-auto">Genre:</span>
              <button
                type="button"
                onClick={() => setGenreFilter('')}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  !genreFilter
                    ? 'bg-amber-500 text-black ring-2 ring-white ring-offset-2 ring-offset-[var(--streamflix-bg)]'
                    : 'bg-white/15 text-white/80 hover:bg-white/25 border border-white/20'
                }`}
              >
                All genres
              </button>
              {genres.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGenreFilter(g)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                    genreFilter === g
                      ? 'bg-emerald-600 text-white ring-2 ring-white ring-offset-2 ring-offset-[var(--streamflix-bg)]'
                      : 'bg-white/15 text-white/80 hover:bg-white/25 border border-white/20'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        </div>
        {results.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {results.map((title) => (
              <TitleCard key={title.id} title={title} />
            ))}
          </div>
        ) : (
          <p className="text-white/60">No titles match your search. Try a different query or filters.</p>
        )}
      </main>
    </div>
  )
}
