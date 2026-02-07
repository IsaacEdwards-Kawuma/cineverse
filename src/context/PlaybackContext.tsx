import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { Title } from '../types'

const SAMPLE_VIDEO_URL = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'

type PlaybackContextValue = {
  playing: Title | null
  play: (title: Title) => void
  stop: () => void
  videoUrl: string // uses title.videoUrl when set, else fallback sample
}

const PlaybackContext = createContext<PlaybackContextValue | null>(null)

export function PlaybackProvider({ children }: { children: ReactNode }) {
  const [playing, setPlaying] = useState<Title | null>(null)

  const play = useCallback((title: Title) => {
    setPlaying(title)
  }, [])

  const stop = useCallback(() => {
    setPlaying(null)
  }, [])

  const videoUrl = playing?.videoUrl?.trim() ? playing.videoUrl : SAMPLE_VIDEO_URL

  return (
    <PlaybackContext.Provider
      value={{
        playing,
        play,
        stop,
        videoUrl,
      }}
    >
      {children}
    </PlaybackContext.Provider>
  )
}

export function usePlayback() {
  const ctx = useContext(PlaybackContext)
  if (!ctx) throw new Error('usePlayback must be used within PlaybackProvider')
  return ctx
}
