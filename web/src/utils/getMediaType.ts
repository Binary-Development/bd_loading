const VIDEO_EXTENSIONS = new Set(['mp4', 'webm', 'mov', 'ogg', 'm4v', 'avi', 'mkv'])
const IMAGE_EXTENSIONS = new Set(['png', 'webp', 'jpg', 'jpeg', 'gif', 'svg', 'bmp', 'avif'])

export type MediaType = 'video' | 'image'

export function getMediaType(url: string, preferredType?: MediaType): MediaType | null {
  if (preferredType) return preferredType

  const extension = url.split(/[?#]/)[0]?.split('.').pop()?.toLowerCase()
  if (!extension) return null

  if (VIDEO_EXTENSIONS.has(extension)) return 'video'
  if (IMAGE_EXTENSIONS.has(extension)) return 'image'

  return null
}

export function isSixteenByNine(width: number, height: number) {
  if (!width || !height) return true

  const ratio = width / height
  return Math.abs(ratio - 16 / 9) < 0.02
}
