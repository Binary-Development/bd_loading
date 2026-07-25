export type MusicTrack = {
  title: string
  artist: string
  link: string
}

export type BackgroundType = 'video' | 'image'

declare global {
  interface Window {
    nuiHandoverData?: {
      name?: string
      logo?: string
      store?: string
      discord?: string
      description?: string
      background?: string
      backgroundType?: BackgroundType
      color?: string
      musicTitle?: string
      musicArtist?: string
      musicUrl?: string
      musicTracks?: MusicTrack[]
      musicIndex?: number
      serverAddress?: string
    }
  }
}

export {}
