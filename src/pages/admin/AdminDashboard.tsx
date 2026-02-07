import { Link } from 'react-router-dom'
import { useCatalog } from '../../context/CatalogContext'

export function AdminDashboard() {
  const { titles, getRows } = useCatalog()

  const movies = titles.filter((t) => t.type === 'movie')
  const series = titles.filter((t) => t.type === 'series')
  const genreCount: Record<string, number> = {}
  titles.forEach((t) => {
    t.genres.forEach((g) => {
      genreCount[g] = (genreCount[g] ?? 0) + 1
    })
  })
  const topGenres = Object.entries(genreCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
  const rows = getRows()

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Dashboard</h1>
      <p className="text-white/70 mb-8">
        Overview of your catalog and content. Use <Link to="/admin/catalog" className="text-amber-400 hover:underline">Catalog</Link> to add or edit titles, and <Link to="/admin/analytics" className="text-amber-400 hover:underline">Analytics</Link> for statistics.
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <div className="rounded-xl border border-white/15 bg-white/5 p-5">
          <p className="text-white/60 text-sm font-medium">Total titles</p>
          <p className="text-3xl font-bold text-white mt-1">{titles.length}</p>
        </div>
        <div className="rounded-xl border border-white/15 bg-white/5 p-5">
          <p className="text-white/60 text-sm font-medium">Movies</p>
          <p className="text-3xl font-bold text-white mt-1">{movies.length}</p>
        </div>
        <div className="rounded-xl border border-white/15 bg-white/5 p-5">
          <p className="text-white/60 text-sm font-medium">TV & Series</p>
          <p className="text-3xl font-bold text-white mt-1">{series.length}</p>
        </div>
        <div className="rounded-xl border border-white/15 bg-white/5 p-5">
          <p className="text-white/60 text-sm font-medium">Content rows (home)</p>
          <p className="text-3xl font-bold text-white mt-1">{rows.length}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-white/15 bg-white/5 p-5">
          <h2 className="text-lg font-semibold text-white mb-4">Top genres</h2>
          <ul className="space-y-2">
            {topGenres.map(([genre, count]) => (
              <li key={genre} className="flex justify-between text-white/90">
                <span>{genre}</span>
                <span className="font-medium">{count} titles</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-white/15 bg-white/5 p-5">
          <h2 className="text-lg font-semibold text-white mb-4">Quick actions</h2>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/admin/catalog"
              className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-500"
            >
              Manage catalog
            </Link>
            <Link
              to="/admin/analytics"
              className="rounded-lg border border-white/25 px-4 py-2 text-sm font-medium text-white hover:bg-white/10"
            >
              View analytics
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
