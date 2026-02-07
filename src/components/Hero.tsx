import { Link } from 'react-router-dom'
import { usePlayback } from '../context/PlaybackContext'
import type { Title } from '../types'

type HeroProps = {
  title: Title
}

export function Hero({ title }: HeroProps) {
  const { play } = usePlayback()

  return (
    <section className="relative h-[70vh] min-h-[400px] w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${title.backdropUrl})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--streamflix-bg)] via-transparent to-transparent" />
      <div className="relative z-10 flex h-full items-end pb-16 pl-8 md:pl-16">
        <div className="max-w-xl">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-red-500">
            Show of the Day
          </p>
          <h1 className="mb-4 text-4xl font-bold leading-tight text-white drop-shadow-lg md:text-5xl lg:text-6xl">
            {title.name}
          </h1>
          <p className="mb-6 line-clamp-2 text-lg text-white/90 drop-shadow">
            {title.description}
          </p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => play(title)}
              className="flex items-center gap-2 rounded-md bg-red-600 px-6 py-2.5 font-semibold text-white transition hover:bg-red-500"
            >
              <span className="text-lg">▶</span> Play
            </button>
            <Link
              to={`/title/${title.id}`}
              className="flex items-center gap-2 rounded-md bg-white/20 px-6 py-2.5 font-semibold text-white backdrop-blur transition hover:bg-white/30"
            >
              More Info
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
