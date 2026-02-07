import { useState, useMemo } from 'react'
import { NavBar } from '../components/NavBar'
import { Hero } from '../components/Hero'
import { ContentRow } from '../components/ContentRow'
import { MoodSelector } from '../components/MoodSelector'
import { useCatalog } from '../context/CatalogContext'
import { moodOptions } from '../data/content'

export function Home() {
  const [selectedMoodId, setSelectedMoodId] = useState<string | null>(null)
  const { titles, getRows, showOfTheDay } = useCatalog()
  const rows = getRows()

  const filteredRows = useMemo(() => {
    if (!selectedMoodId) return rows
    const mood = moodOptions.find((m) => m.id === selectedMoodId)
    if (!mood) return rows
    const moodLabel = mood.label.toLowerCase()
    const filtered = titles.filter((t) =>
      t.moodPill?.some(
        (p) => p.label.toLowerCase().includes(moodLabel) || p.percent > 70
      )
    )
    if (filtered.length === 0) return rows
    return [
      { id: 'mood', title: `For when you're feeling ${mood.label}`, titles: filtered },
      ...rows.slice(1),
    ]
  }, [selectedMoodId, rows, titles])

  return (
    <div className="min-h-screen bg-[var(--streamflix-bg)]">
      <NavBar />
      <main className="pt-16">
        <Hero title={showOfTheDay} />
        <MoodSelector
          selectedMoodId={selectedMoodId}
          onSelectMood={(id) => setSelectedMoodId(id || null)}
        />
        {filteredRows.map((row) => (
          <ContentRow
            key={row.id}
            row={row}
            showWhyTags={row.id === 'because'}
          />
        ))}
      </main>
    </div>
  )
}
