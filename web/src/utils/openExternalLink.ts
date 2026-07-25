export function openExternalLink(url: string) {
  if (!url || url === '#') return

  const invokeNative = (window as Window & { invokeNative?: (name: string, ...args: string[]) => void })
    .invokeNative

  if (invokeNative) {
    invokeNative('openUrl', url)
    return
  }

  window.open(url, '_blank', 'noopener,noreferrer')
}
