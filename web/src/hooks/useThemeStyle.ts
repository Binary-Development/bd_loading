import { useMemo } from 'react'
import type { CSSProperties } from 'react'
import { parseThemeColor } from '../utils/themeColor'

export function useThemeStyle(color?: string) {
  return useMemo(() => {
    const theme = parseThemeColor(color)

    return {
      '--accent': theme.hex,
      '--accent-rgb': theme.rgb,
      '--accent-hover': theme.hover,
    } as CSSProperties
  }, [color])
}
