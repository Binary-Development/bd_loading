import { useEffect, useState } from 'react'

const isDevPreview = import.meta.env.DEV && !(window as Window & { invokeNative?: unknown }).invokeNative

export function useLoadingProgress() {
  const [progress, setProgress] = useState(isDevPreview ? 0.3 : 0)
  const [statusMessage, setStatusMessage] = useState('GAME LOADING...')

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      const { eventName, loadFraction, message } = event.data ?? {}

      if (eventName === 'loadProgress' && typeof loadFraction === 'number') {
        setProgress(Math.min(Math.max(loadFraction, 0), 1))
      }

      if (eventName === 'onLogLine' && typeof message === 'string' && message.length > 0) {
        setStatusMessage(message.toUpperCase())
      }
    }

    window.addEventListener('message', handleMessage)
    return () => window.removeEventListener('message', handleMessage)
  }, [])

  useEffect(() => {
    if (!isDevPreview) return

    let frame = 36
    const interval = window.setInterval(() => {
      frame += 1
      setProgress(Math.min(frame / 120, 1))
    }, 50)

    return () => window.clearInterval(interval)
  }, [])

  return { progress, statusMessage }
}
