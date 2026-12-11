import { useCallback, useEffect, useRef, useState } from 'react'
import { Music2, VolumeX } from 'lucide-react'

const TARGET_VOLUME = 0.24

export default function BackgroundAudio() {
  const audioRef = useRef(null)
  const buttonRef = useRef(null)
  const userPausedRef = useRef(false)
  const pausedByVideoRef = useRef(false)
  const [playing, setPlaying] = useState(false)

  const startPlayback = useCallback(async () => {
    const audio = audioRef.current
    if (!audio || userPausedRef.current || pausedByVideoRef.current) return false
    audio.volume = TARGET_VOLUME
    try {
      await audio.play()
      setPlaying(true)
      return true
    } catch {
      return false
    }
  }, [])

  useEffect(() => {
    let unlocked = false

    const tryAutoStart = async () => {
      const ok = await startPlayback()
      if (ok) unlocked = true
    }
    tryAutoStart()

    const onFirstInteraction = async (event) => {
      if (unlocked || userPausedRef.current) return
      if (buttonRef.current?.contains(event.target)) return
      if (event.target instanceof Element && event.target.closest('video')) return
      const ok = await startPlayback()
      if (ok) {
        unlocked = true
        cleanupUnlock()
      }
    }

    const cleanupUnlock = () => {
      window.removeEventListener('pointerdown', onFirstInteraction)
      window.removeEventListener('keydown', onFirstInteraction)
    }

    window.addEventListener('pointerdown', onFirstInteraction, { passive: true })
    window.addEventListener('keydown', onFirstInteraction, { passive: true })

    // Pause background music if the visitor unmutes and plays the hero video
    const syncWithVideo = (event) => {
      const target = event.target
      if (!(target instanceof HTMLVideoElement)) return
      const audio = audioRef.current
      if (!audio) return

      const videoAudible = !target.paused && !target.ended && !target.muted && target.volume > 0
      if (videoAudible) {
        if (!audio.paused) {
          pausedByVideoRef.current = true
          audio.pause()
          setPlaying(false)
        }
      } else if (pausedByVideoRef.current) {
        pausedByVideoRef.current = false
        startPlayback()
      }
    }

    document.addEventListener('play', syncWithVideo, true)
    document.addEventListener('pause', syncWithVideo, true)
    document.addEventListener('ended', syncWithVideo, true)
    document.addEventListener('volumechange', syncWithVideo, true)

    return () => {
      cleanupUnlock()
      document.removeEventListener('play', syncWithVideo, true)
      document.removeEventListener('pause', syncWithVideo, true)
      document.removeEventListener('ended', syncWithVideo, true)
      document.removeEventListener('volumechange', syncWithVideo, true)
    }
  }, [startPlayback])

  const toggleAudio = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (playing) {
      userPausedRef.current = true
      pausedByVideoRef.current = false
      audio.pause()
      setPlaying(false)
      return
    }

    userPausedRef.current = false
    pausedByVideoRef.current = false
    audio.volume = TARGET_VOLUME
    try {
      await audio.play()
      setPlaying(true)
    } catch {
      setPlaying(false)
    }
  }

  return (
    <>
      <audio ref={audioRef} src="/bgm-origami.mp3" loop preload="metadata" />
      <button
        ref={buttonRef}
        type="button"
        onClick={toggleAudio}
        aria-pressed={playing}
        aria-label={playing ? 'Silenciar música de fondo' : 'Reproducir música de fondo'}
        className="group fixed bottom-4 left-4 z-50 inline-flex h-12 items-center gap-2.5 rounded-full border-2 border-ink/15 bg-white/95 px-3.5 text-xs font-extrabold text-ink shadow-[0_4px_0_0_rgba(18,32,51,0.12)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-ink/30 hover:bg-sun-tint active:translate-y-0.5 active:shadow-none sm:bottom-6 sm:left-6 sm:px-4 sm:text-sm"
      >
        <span
          className={`grid h-7 w-7 shrink-0 place-items-center rounded-full transition-colors ${
            playing ? 'bg-sun text-ink' : 'bg-paper-deep text-ink-mute'
          }`}
        >
          {playing ? (
            <Music2 className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </span>
        <span>{playing ? 'Música' : 'Música off'}</span>
      </button>
    </>
  )
}
