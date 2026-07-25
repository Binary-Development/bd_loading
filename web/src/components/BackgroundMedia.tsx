import { useState } from 'react'
import { getMediaType, isSixteenByNine } from '../utils/getMediaType'
import type { MediaType } from '../utils/getMediaType'

type BackgroundMediaProps = {
  src?: string
  type?: MediaType
}

export function BackgroundMedia({ src, type }: BackgroundMediaProps) {
  const [fitMode, setFitMode] = useState<'cover' | 'fill'>('cover')

  if (!src) return null

  const mediaType = getMediaType(src, type)
  if (!mediaType) return null

  const updateFitMode = (width: number, height: number) => {
    setFitMode(isSixteenByNine(width, height) ? 'cover' : 'fill')
  }

  if (mediaType === 'video') {
    return (
      <video
        className={`bg-media bg-media--${fitMode}`}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        draggable={false}
        onLoadedMetadata={(event) => {
          updateFitMode(event.currentTarget.videoWidth, event.currentTarget.videoHeight)
        }}
      />
    )
  }

  return (
    <img
      className={`bg-media bg-media--${fitMode}`}
      src={src}
      alt=""
      draggable={false}
      onLoad={(event) => {
        updateFitMode(event.currentTarget.naturalWidth, event.currentTarget.naturalHeight)
      }}
    />
  )
}
