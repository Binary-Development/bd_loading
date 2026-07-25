import { useEffect, useState } from 'react'
import { readStoredVolume, writeStoredVolume } from '../utils/volumeStorage'

export function usePlayerVolume(playerName?: string) {
  const [volume, setVolume] = useState(() => readStoredVolume(playerName))

  useEffect(() => {
    setVolume(readStoredVolume(playerName))
  }, [playerName])

  useEffect(() => {
    writeStoredVolume(playerName, volume)
  }, [playerName, volume])

  const setClampedVolume = (value: number) => {
    setVolume(Math.min(Math.max(value, 0), 1))
  }

  return { volume, setVolume: setClampedVolume }
}
