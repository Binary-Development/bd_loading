import { useCallback, useEffect, useRef } from 'react'

const BACK_RESTART_THRESHOLD = 20

export function useLoadingMusic(musicUrl: string | undefined, isPlaying: boolean, volume: number) {
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    if (!musicUrl) {
      audioRef.current = null
      return
    }

    const audio = new Audio(musicUrl)
    audio.loop = false
    audio.volume = volume
    audioRef.current = audio

    if (isPlaying) {
      void audio.play().catch(() => {})
    }

    return () => {
      audio.pause()
      audio.src = ''
      audioRef.current = null
    }
  }, [musicUrl])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = volume
  }, [volume])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      void audio.play().catch(() => {})
      return
    }

    audio.pause()
  }, [isPlaying])

  const getCurrentTime = useCallback(() => audioRef.current?.currentTime ?? 0, [])

  const seekTo = useCallback((time: number) => {
    if (!audioRef.current) return
    audioRef.current.currentTime = time
  }, [])

  const handleBackPress = useCallback(
    (onPreviousTrack: () => void) => {
      if (!musicUrl) {
        onPreviousTrack()
        return
      }

      if (getCurrentTime() > BACK_RESTART_THRESHOLD) {
        seekTo(0)
        if (audioRef.current && isPlaying) {
          void audioRef.current.play().catch(() => {})
        }
        return
      }

      onPreviousTrack()
    },
    [getCurrentTime, isPlaying, musicUrl, seekTo],
  )

  return { handleBackPress }
}
