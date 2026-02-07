import { Link } from 'react-router-dom'
import type { Title } from '../types'

type TitleCardProps = {
  title: Title
  showWhyTags?: boolean
}

export function TitleCard({ title, showWhyTags }: TitleCardProps) {
  return (
    <Link
      to={`/title/${title.id}`}
      className="group relative flex-shrink-0 w-[180px] md:w-[220px] transition-transform duration-200 hover:scale-105 hover:z-10"
    >
      <div className="overflow-hidden rounded-lg bg-[var(--streamflix-card)] shadow-lg">
        <div className="aspect-[2/3] relative">
          <img
            src={title.posterUrl}
            alt={title.name}
            className="h-full w-full object-cover transition group-hover:brightness-75"
          />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 transition group-hover:opacity-100">
            <span className="rounded-full bg-white/90 p-3 text-2xl text-black">▶</span>
          </div>
        </div>
        <div className="p-2 md:p-3">
          <h3 className="font-semibold text-white line-clamp-2 text-sm md:text-base">
            {title.name}
          </h3>
          {showWhyTags && title.whyTags && title.whyTags.length > 0 && (
            <p className="mt-1 text-xs text-white/60">
              {title.whyTags.slice(0, 2).join(' · ')}
            </p>
          )}
        </div>
      </div>
    </Link>
  )
}
