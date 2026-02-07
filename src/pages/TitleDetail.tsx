import { useParams, Link } from 'react-router-dom'
import { NavBar } from '../components/NavBar'
import { TitleCard } from '../components/TitleCard'
import { useMyList } from '../context/MyListContext'
import { usePlayback } from '../context/PlaybackContext'
import { useCatalog } from '../context/CatalogContext'
import { getDeepDive } from '../data/content'

export function TitleDetail() {
  const { id } = useParams<{ id: string }>()
  const { getTitleById, getMoreLikeThis } = useCatalog()
  const title = id ? getTitleById(id) : undefined
  const moreLikeThis = title ? getMoreLikeThis(title.id) : []
  const deepDive = title ? getDeepDive(title.id) : []
  const { isInList, toggle } = useMyList()
  const { play } = usePlayback()
  const inList = title ? isInList(title.id) : false

  if (!title) {
    return (
      <div className="min-h-screen bg-[var(--streamflix-bg)]">
        <NavBar />
        <main className="pt-24 px-6 text-center">
          <h1 className="text-2xl text-white">Title not found</h1>
          <Link to="/" className="mt-4 inline-block text-red-500 hover:underline">
            Back to Home
          </Link>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[var(--streamflix-bg)]">
      <NavBar />
      <main className="pt-16">
        {/* Hero / Backdrop */}
        <section className="relative h-[50vh] min-h-[320px] w-full overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${title.backdropUrl})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--streamflix-bg)] via-black/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent" />
        </section>

        <div className="relative z-10 -mt-32 px-6 md:px-12 pb-16">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:gap-8">
            <img
              src={title.posterUrl}
              alt={title.name}
              className="w-40 flex-shrink-0 rounded-lg shadow-2xl md:w-52"
            />
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-white md:text-4xl">
                {title.name}
              </h1>
              <p className="mt-2 text-white/80">
                {title.year}
                {title.duration && ` · ${title.duration}`}
                {title.genres.length && ` · ${title.genres.join(', ')}`}
              </p>
              <div className="mt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => play(title)}
                  className="rounded-md bg-red-600 px-6 py-2.5 font-semibold text-white transition hover:bg-red-500"
                >
                  ▶ Play
                </button>
                <button
                  type="button"
                  onClick={() => title && toggle(title.id)}
                  className={`rounded-md px-6 py-2.5 font-semibold backdrop-blur transition ${
                    inList
                      ? 'bg-white/30 text-white hover:bg-white/40'
                      : 'bg-white/20 text-white hover:bg-white/30'
                  }`}
                >
                  {inList ? '✓ In My List' : '+ My List'}
                </button>
              </div>
            </div>
          </div>

          {/* Mood Pill */}
          {title.moodPill && title.moodPill.length > 0 && (
            <section className="mt-10">
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/70">
                Mood
              </h2>
              <div className="flex flex-wrap gap-2">
                {title.moodPill.map((pill) => (
                  <span
                    key={pill.label}
                    className="rounded-full bg-white/15 px-4 py-1.5 text-sm text-white"
                  >
                    {pill.label} {pill.percent}%
                  </span>
                ))}
              </div>
            </section>
          )}

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90">
            {title.description}
          </p>

          {title.director && (
            <p className="mt-4 text-white/70">
              Director: <span className="text-white">{title.director}</span>
            </p>
          )}

          {/* Deep Dive */}
          {deepDive.length > 0 && (
            <section className="mt-12">
              <h2 className="mb-4 text-xl font-bold text-white">Deep Dive</h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {deepDive.map((section) => (
                  <div
                    key={section.label}
                    className="rounded-xl border border-white/15 bg-white/5 p-4"
                  >
                    <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-red-400">
                      {section.label}
                    </h3>
                    <ul className="space-y-1 text-white/90">
                      {section.items.map((item) => (
                        <li key={item.name}>
                          <button
                            type="button"
                            className="hover:text-white hover:underline"
                          >
                            {item.name}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* More Like This */}
          {moreLikeThis.length > 0 && (
            <section className="mt-12">
              <h2 className="mb-4 text-xl font-bold text-white">
                More Like This
              </h2>
              <div className="content-row-inner flex gap-4 overflow-x-auto pb-2">
                {moreLikeThis.map((t) => (
                  <TitleCard key={t.id} title={t} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  )
}
