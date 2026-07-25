const DEFAULT_HEX = '#8f76ff'
const DEFAULT_RGB = '143, 118, 255'
const DEFAULT_HOVER = '#9d88ff'

export type ThemeColor = {
  hex: string
  rgb: string
  hover: string
}

function clampChannel(value: number) {
  return Math.min(255, Math.max(0, value))
}

function rgbToHex(r: number, g: number, b: number) {
  return `#${[r, g, b]
    .map((channel) => clampChannel(channel).toString(16).padStart(2, '0'))
    .join('')}`
}

function hexToRgb(hex: string) {
  const normalized = hex.replace('#', '')
  if (normalized.length !== 6) return null

  const r = Number.parseInt(normalized.slice(0, 2), 16)
  const g = Number.parseInt(normalized.slice(2, 4), 16)
  const b = Number.parseInt(normalized.slice(4, 6), 16)

  if ([r, g, b].some((value) => Number.isNaN(value))) return null

  return { r, g, b }
}

function getHoverHex(hex: string) {
  const rgb = hexToRgb(hex)
  if (!rgb) return DEFAULT_HOVER

  return rgbToHex(rgb.r + 14, rgb.g + 18, rgb.b)
}

export function parseThemeColor(color?: string): ThemeColor {
  if (!color?.trim()) {
    return { hex: DEFAULT_HEX, rgb: DEFAULT_RGB, hover: DEFAULT_HOVER }
  }

  const trimmed = color.trim()

  if (trimmed.startsWith('#')) {
    const hex = trimmed.length === 7 ? trimmed : DEFAULT_HEX
    const rgb = hexToRgb(hex)

    if (!rgb) {
      return { hex: DEFAULT_HEX, rgb: DEFAULT_RGB, hover: DEFAULT_HOVER }
    }

    return {
      hex,
      rgb: `${rgb.r}, ${rgb.g}, ${rgb.b}`,
      hover: getHoverHex(hex),
    }
  }

  const rgbMatch = trimmed.match(/^(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})$/)
  if (rgbMatch) {
    const r = clampChannel(Number(rgbMatch[1]))
    const g = clampChannel(Number(rgbMatch[2]))
    const b = clampChannel(Number(rgbMatch[3]))
    const hex = rgbToHex(r, g, b)

    return {
      hex,
      rgb: `${r}, ${g}, ${b}`,
      hover: getHoverHex(hex),
    }
  }

  return { hex: DEFAULT_HEX, rgb: DEFAULT_RGB, hover: DEFAULT_HOVER }
}
