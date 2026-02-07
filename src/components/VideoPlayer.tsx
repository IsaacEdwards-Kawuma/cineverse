import { useRef, useState, useEffect } from 'react'
import { usePlayback } from '../context/PlaybackContext'

export function VideoPlayer() {
  const { playing, stop, videoUrl } = usePlayback()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playingState, setPlayingState] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [showControls, setShowControls] = useState(true)
  const controlsTimeoutRef = useRef<ReturnType<typeof setTimeout>>(0)

  useEffect(() => {
    if (!playing) return
    setPlayingState(true)
    setCurrentTime(0)
    const v = videoRef.current
    if (v) {
      v.currentTime = 0
      v.play().catch(() => {})
    }
  }, [playing])

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const onTimeUpdate = () => setCurrentTime(v.currentTime)
    const onDurationChange = () => setDuration(v.duration)
    const onPlay = () => setPlayingState(true)
    const onPause = () => setPlayingState(false)
    v.addEventListener('timeupdate', onTimeUpdate)
    v.addEventListener('durationchange', onDurationChange)
    v.addEventListener('play', onPlay)
    v.addEventListener('pause', onPause)
    return () => {
      v.removeEventListener('timeupdate', onTimeUpdate)
      v.removeEventListener('durationchange', onDurationChange)
      v.removeEventListener('play', onPlay)
      v.removeEventListener('pause', onPause)
    }
  }, [playing])

  useEffect(() => {
    if (!playing) return
    const reset = () => {
      controlsTimeoutRef.current = setTimeout(() => setShowControls(false), 3000)
    }
    reset()
    return () => clearTimeout(controlsTimeoutRef.current)
  }, [playing, currentTime])

  if (!playing) return null

  function togglePlay() {
    const v = videoRef.current
    if (!v) return
    if (v.paused) v.play()
    else v.pause()
  }

  function seek(e: React.MouseEvent<HTMLDivElement>) {
    const v = videoRef.current
    if (!v || !duration) return
    const rect = e.currentTarget.getBoundingClientRect()
    const pct = (e.clientX - rect.left) / rect.width
    v.currentTime = pct * duration
    setCurrentTime(v.currentTime)
  }

  function skip(seconds: number) {
    const v = videoRef.current
    if (!v) return
    v.currentTime = Math.max(0, Math.min(v.currentTime + seconds, duration || 0))
  }

  const progress = duration ? (currentTime / duration) * 100 : 0

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col bg-black"
      onMouseMove={() => {
        setShowControls(true)
        clearTimeout(controlsTimeoutRef.current)
        controlsTimeoutRef.current = setTimeout(() => setShowControls(false), 3000)
      }}
      onMouseLeave={() => setShowControls(false)}
    >
      <video
        key={videoUrl}
        ref={videoRef}
        src={videoUrl}
        className="absolute inset-0 w-full h-full object-contain"
        onClick={togglePlay}
        onDoubleClick={() => videoRef.current?.requestFullscreen()}
        playsInline
      />
      {/* Top bar */}
      <div
        className={`absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-4 py-3 bg-gradient-to-b from-black/80 to-transparent transition-opacity ${
          showControls ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <button
          type="button"
          onClick={stop}
          className="flex items-center gap-2 text-white hover:text-white/80 transition"
          aria-label="Close"
        >
          <span className="text-2xl">×</span>
          <span className="font-medium">Exit</span>
        </button>
        <p className="text-white font-medium truncate max-w-[60%]">{playing.name}</p>
        <div className="w-20" />
      </div>
      {/* Bottom controls */}
      <div
        className={`absolute bottom-0 left-0 right-0 z-10 p-4 bg-gradient-to-t from-black/90 to-transparent transition-opacity ${
          showControls ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className="h-1 rounded-full bg-white/30 cursor-pointer mb-4 group"
          onClick={seek}
          role="progressbar"
          aria-valuenow={progress}
        >
          <div
            className="h-full rounded-full bg-red-600 transition-all group-hover:bg-red-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={togglePlay}
            className="text-white hover:text-white/90 transition"
            aria-label={playingState ? 'Pause' : 'Play'}
          >
            {playingState ? (
              <span className="text-3xl">⏸</span>
            ) : (
              <span className="text-3xl">▶</span>
            )}
          </button>
          <button
            type="button"
            onClick={() => skip(-10)}
            className="text-white/90 hover:text-white text-sm font-medium"
          >
            -10 s
          </button>
          <button
            type="button"
            onClick={() => skip(10)}
            className="text-white/90 hover:text-white text-sm font-medium"
          >
            +10 s
          </button>
          <div className="flex items-center gap-2">
            <span className="text-white/80 text-sm">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>
          <div className="flex-1" />
          <label className="flex items-center gap-2 text-white/80 text-sm">
            <span>Vol</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => {
                const val = parseFloat(e.target.value)
                setVolume(val)
                if (videoRef.current) videoRef.current.volume = val
              }}
              className="w-24 h-1.5 accent-red-600"
            />
          </label>
          <button
            type="button"
            onClick={() => videoRef.current?.requestFullscreen()}
            className="text-white/80 hover:text-white text-sm"
          >
            Fullscreen
          </button>
        </div>
      </div>
    </div>
  )
}

function formatTime(sec: number) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}
