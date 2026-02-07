import { useState } from 'react'
import { moodOptions } from '../data/content'

type MoodSelectorProps = {
  onSelectMood: (moodId: string) => void
  selectedMoodId: string | null
}

export function MoodSelector({ onSelectMood, selectedMoodId }: MoodSelectorProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative px-6 md:px-12 mb-6">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-full border-2 border-white/40 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur transition hover:border-white/60 hover:bg-white/20"
      >
        <span className="text-lg">✨</span>
        I'm Feeling...
        {selectedMoodId && (
          <span className="rounded-full bg-red-600/80 px-2 py-0.5 text-xs">
            {moodOptions.find((m) => m.id === selectedMoodId)?.label}
          </span>
        )}
      </button>
      {open && (
        <>
          <div
            className="fixed inset-0 z-40"
            aria-hidden
            onClick={() => setOpen(false)}
          />
          <div className="absolute left-6 top-full z-50 mt-2 w-80 rounded-xl border border-white/20 bg-[#1a1a24] p-4 shadow-2xl md:left-12">
            <p className="mb-3 text-sm text-white/70">Choose a vibe</p>
            <div className="grid grid-cols-2 gap-2">
              {moodOptions.map((mood) => (
                <button
                  key={mood.id}
                  type="button"
                  onClick={() => {
                    onSelectMood(mood.id)
                    setOpen(false)
                  }}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-left transition ${
                    selectedMoodId === mood.id
                      ? 'bg-red-600/80 text-white'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <span className="text-xl">{mood.icon}</span>
                  <span className="font-medium">{mood.label}</span>
                </button>
              ))}
            </div>
            {selectedMoodId && (
              <button
                type="button"
                onClick={() => {
                  onSelectMood('')
                  setOpen(false)
                }}
                className="mt-3 w-full rounded-lg border border-white/30 py-2 text-sm text-white/80 hover:bg-white/10"
              >
                Clear mood
              </button>
            )}
          </div>
        </>
      )}
    </div>
  )
}
