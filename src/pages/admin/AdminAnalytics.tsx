import { useCatalog } from '../../context/CatalogContext'
import type { Title } from '../../types'

// Mock view counts for demo (in a real app these would come from a backend)
function useMockViews(titles: Title[]) {
  const seed = (id: string) => {
    let h = 0
    for (let i = 0; i < id.length; i++) h = ((h << 5) - h + id.charCodeAt(i)) | 0
    return Math.abs(h)
  }
  return titles.map((t) => ({
    ...t,
    views: (seed(t.id) % 80) + 10,
    trend: (seed(t.id + 'x') % 3) - 1,
  }))
}

export function AdminAnalytics() {
  const { titles } = useCatalog()
  const withViews = useMockViews(titles)

  const totalViews = withViews.reduce((s, t) => s + t.views, 0)
  const byType = {
    movie: withViews.filter((t) => t.type === 'movie').reduce((s, t) => s + t.views, 0),
    series: withViews.filter((t) => t.type === 'series').reduce((s, t) => s + t.views, 0),
  }
  const genreViews: Record<string, number> = {}
  withViews.forEach((row) => {
    row.genres?.forEach((g) => {
      genreViews[g] = (genreViews[g] ?? 0) + row.views
    })
  })
  const topByViews = [...withViews].sort((a, b) => b.views - a.views).slice(0, 10)

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-2">Analytics & Statistics</h1>
      <p className="text-white/60 text-sm mb-8">
        Catalog analysis and mock engagement metrics. In production, these would come from your backend.
      </p>

      <div className="grid gap-4 sm:grid-cols-3 mb-8">
        <div className="rounded-xl border border-white/15 bg-white/5 p-5">
          <p className="text-white/60 text-sm font-medium">Total views (mock)</p>
          <p className="text-3xl font-bold text-white mt-1">{totalViews.toLocaleString()}</p>
        </div>
        <div className="rounded-xl border border-white/15 bg-white/5 p-5">
          <p className="text-white/60 text-sm font-medium">Movies views</p>
          <p className="text-3xl font-bold text-white mt-1">{byType.movie.toLocaleString()}</p>
        </div>
        <div className="rounded-xl border border-white/15 bg-white/5 p-5">
          <p className="text-white/60 text-sm font-medium">Series views</p>
          <p className="text-3xl font-bold text-white mt-1">{byType.series.toLocaleString()}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 mb-8">
        <div className="rounded-xl border border-white/15 bg-white/5 p-5">
          <h2 className="text-lg font-semibold text-white mb-4">Views by genre</h2>
          <ul className="space-y-2">
            {Object.entries(genreViews)
              .sort((a, b) => b[1] - a[1])
              .map(([genre, views]) => (
                <li key={genre} className="flex justify-between text-white/90">
                  <span>{genre}</span>
                  <span className="font-medium">{views.toLocaleString()} views</span>
                </li>
              ))}
          </ul>
        </div>
        <div className="rounded-xl border border-white/15 bg-white/5 p-5">
          <h2 className="text-lg font-semibold text-white mb-4">Top 10 titles (by mock views)</h2>
          <ol className="space-y-2 list-decimal list-inside text-white/90">
            {topByViews.map((t) => (
              <li key={t.id} className="flex justify-between">
                <span>{t.name}</span>
                <span className="font-medium">{t.views} views</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="rounded-xl border border-white/15 bg-white/5 p-5">
        <h2 className="text-lg font-semibold text-white mb-4">Catalog summary</h2>
        <p className="text-white/70 text-sm">
          You have <strong className="text-white">{titles.length}</strong> titles in the database. 
          Edit and add content from the <strong className="text-amber-400">Catalog</strong> section. 
          All changes are stored locally and apply to the main site for all users.
        </p>
      </div>
    </div>
  )
}
