const DEFAULT_VOLUME = 52 / 96
const STORAGE_PREFIX = 'bd_loading:volume:'

export function getVolumeStorageKey(playerName?: string) {
  return `${STORAGE_PREFIX}${playerName?.trim() || 'default'}`
}

export function readStoredVolume(playerName?: string) {
  try {
    const stored = localStorage.getItem(getVolumeStorageKey(playerName))
    if (stored === null) return DEFAULT_VOLUME

    const parsed = Number(stored)
    if (!Number.isFinite(parsed)) return DEFAULT_VOLUME

    return Math.min(Math.max(parsed, 0), 1)
  } catch {
    return DEFAULT_VOLUME
  }
}

export function writeStoredVolume(playerName: string | undefined, volume: number) {
  try {
    localStorage.setItem(getVolumeStorageKey(playerName), String(volume))
  } catch {
    // localStorage may be unavailable in some NUI contexts
  }
}

export { DEFAULT_VOLUME }
