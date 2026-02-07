import { TitleCard } from './TitleCard'
import type { Row } from '../types'

type ContentRowProps = {
  row: Row
  showWhyTags?: boolean
}

export function ContentRow({ row, showWhyTags }: ContentRowProps) {
  if (!row.titles.length) return null

  return (
    <section className="mb-8">
      <h2 className="mb-4 px-6 text-xl font-bold text-white md:px-12">
        {row.title}
      </h2>
      <div className="content-row-inner flex gap-4 overflow-x-auto px-6 pb-2 md:px-12">
        {row.titles.map((title) => (
          <TitleCard
            key={title.id}
            title={title}
            showWhyTags={showWhyTags}
          />
        ))}
      </div>
    </section>
  )
}
