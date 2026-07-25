import { useEffect, useState } from 'react'
import { BackgroundMedia } from './components/BackgroundMedia'
import { useLoadingProgress } from './hooks/useLoadingProgress'
import { useLoadingMusic } from './hooks/useLoadingMusic'
import { usePlayerVolume } from './hooks/usePlayerVolume'
import { useThemeStyle } from './hooks/useThemeStyle'
import type { MusicTrack } from './types/nui'
import { openExternalLink } from './utils/openExternalLink'
import './LoadingScreen.css'

const DEFAULT_DESCRIPTION = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
const DEFAULT_LOGO = './logo.svg'
const DEV_TRACKS: MusicTrack[] = [
  { title: 'youalreadyknow', artist: 'Zotiyac', link: '' },
  { title: '3\'s A Crowd', artist: 'Robyn', link: '' },
]

function App() {
  const { progress, statusMessage } = useLoadingProgress()
  const handover = window.nuiHandoverData

  const tracks =
    handover?.musicTracks && handover.musicTracks.length > 0
      ? handover.musicTracks
      : DEV_TRACKS

  const [trackIndex, setTrackIndex] = useState(handover?.musicIndex ?? 0)
  const [isPlaying, setIsPlaying] = useState(true)
  const { volume, setVolume } = usePlayerVolume(handover?.name)
  const [logoSrc, setLogoSrc] = useState(handover?.logo || DEFAULT_LOGO)

  const description = handover?.description ?? DEFAULT_DESCRIPTION
  const discordUrl = handover?.discord ?? '#'
  const storeUrl = handover?.store ?? '#'
  const backgroundUrl = handover?.background
  const backgroundType = handover?.backgroundType
  const themeStyle = useThemeStyle(handover?.color)
  const currentTrack = tracks[trackIndex % tracks.length]
  const musicUrl = currentTrack?.link || undefined
  const hasPlayableMusic = Boolean(musicUrl)
  const hasTracks = tracks.length > 0

  const { handleBackPress } = useLoadingMusic(musicUrl, isPlaying && hasPlayableMusic, volume)

  const progressPercent = Math.round(progress * 100)

  useEffect(() => {
    setLogoSrc(handover?.logo || DEFAULT_LOGO)
  }, [handover?.logo])

  const goToPreviousTrack = () => {
    if (!hasTracks) return
    setTrackIndex((index) => (index - 1 + tracks.length) % tracks.length)
    setIsPlaying(true)
  }

  const goToNextTrack = () => {
    if (!hasTracks) return
    setTrackIndex((index) => (index + 1) % tracks.length)
    setIsPlaying(true)
  }

  const handleBack = () => {
    if (!hasTracks) return
    handleBackPress(goToPreviousTrack)
  }

  const togglePlayback = () => {
    if (!hasPlayableMusic) return
    setIsPlaying((playing) => !playing)
  }

  const handleVolumeChange = (value: number) => {
    setVolume(value)
  }

  return (
    <div className="viewport">
      <div className="loading-screen" style={themeStyle}>
        <BackgroundMedia src={backgroundUrl} type={backgroundType} />
        <div className="bg-overlay" />
        <div className="bg-vignette" />

        <div className="logo-wrap">
          <img
            src={logoSrc}
            alt=""
            className="logo"
            draggable={false}
            onError={() => setLogoSrc(DEFAULT_LOGO)}
          />
        </div>

        <div className="welcome-stack">
          <h1 className="welcome">WELCOME,</h1>

          <p className="description">{description}</p>

          <div className="social-row">
            <button
              type="button"
              className="store-button"
              onClick={() => openExternalLink(storeUrl)}
            >
              Store
            </button>
            <button
              type="button"
              className="discord-button"
              onClick={() => openExternalLink(discordUrl)}
            >
              Discord
            </button>
          </div>
        </div>

        <div className="music-player">
          <button
            type="button"
            className="music-btn music-btn--ghost music-btn--back"
            aria-label="Previous track"
            onClick={handleBack}
          >
            <img src="./back.svg" alt="" className="icon" draggable={false} />
          </button>

          <button
            type="button"
            className="music-btn music-btn--primary music-btn--play"
            aria-label={isPlaying ? 'Pause' : 'Play'}
            onClick={togglePlayback}
          >
            <img
              src={isPlaying ? './pause.svg' : './play.svg'}
              alt=""
              className="icon"
              draggable={false}
            />
          </button>

          <button
            type="button"
            className="music-btn music-btn--ghost music-btn--next"
            aria-label="Next track"
            onClick={goToNextTrack}
          >
            <img src="./next.svg" alt="" className="icon" draggable={false} />
          </button>

          <div className="track-info">
            <div className="track-icon">
              <img src="./music.svg" alt="" className="icon" draggable={false} />
            </div>
            <div className="track-text">
              <span className="track-artist">{currentTrack?.artist ?? 'Zotiyac'}</span>
              <span className="track-title">{currentTrack?.title ?? 'youalreadyknow'}</span>
            </div>
          </div>

          <div className="volume-control">
            <div className="volume-track" style={{ '--volume': volume } as React.CSSProperties}>
              <div className="volume-fill" />
              <input
                type="range"
                className="volume-slider"
                min={0}
                max={1}
                step={0.01}
                value={volume}
                onInput={(event) => handleVolumeChange(Number(event.currentTarget.value))}
                onChange={(event) => handleVolumeChange(Number(event.target.value))}
                aria-label="Volume"
              />
              <div className="volume-thumb" />
            </div>
          </div>
        </div>

        <footer className="footer">
          <div className="please-wait-row">
            <span className="please-wait">PLEASE WAIT</span>
            <img
              src="./spinner.svg"
              alt=""
              className="spinner-icon"
              draggable={false}
            />
          </div>

          <span className="game-loading">{statusMessage}</span>
          <span className="progress-percent">{progressPercent}%</span>

          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress * 100}%` }} />
          </div>
        </footer>
      </div>
    </div>
  )
}

export default App
