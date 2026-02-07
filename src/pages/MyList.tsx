import { Link } from 'react-router-dom'
import { NavBar } from '../components/NavBar'
import { TitleCard } from '../components/TitleCard'
import { useMyList } from '../context/MyListContext'
import { useCatalog } from '../context/CatalogContext'
import type { Title } from '../types'

export function MyList() {
  const { listIds } = useMyList()
  const { getTitleById } = useCatalog()
  const listTitles = listIds.map((id) => getTitleById(id)).filter((t): t is Title => t != null)

  return (
    <div className="min-h-screen bg-[var(--streamflix-bg)]">
      <NavBar />
      <main className="pt-24 px-6 md:px-12 pb-16">
        <h1 className="text-2xl font-bold text-white mb-6">My List</h1>
        {listTitles.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {listTitles.map((title) => (
              <TitleCard key={title.id} title={title} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-white/15 bg-white/5 p-12 text-center">
            <p className="text-white/70 mb-4">Your list is empty.</p>
            <p className="text-white/60 text-sm mb-6">
              Add movies and series from the home page or when viewing a title.
            </p>
            <Link
              to="/"
              className="inline-block rounded-lg bg-red-600 px-6 py-2.5 font-semibold text-white hover:bg-red-500 transition"
            >
              Browse titles
            </Link>
          </div>
        )}
      </main>
    </div>
  )
}
