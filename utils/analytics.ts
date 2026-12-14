type YmFn = (...args: unknown[]) => void
type GtagFn = (...args: unknown[]) => void

declare global {
  interface Window {
    ym?: YmFn
    gtag?: GtagFn
    dataLayer?: unknown[]
  }
}

const METRIKA_ID = 107703484

export function trackClick(goalName: string, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return
  try {
    window.ym?.(METRIKA_ID, 'reachGoal', goalName)
  } catch {
    // аналитика не должна ломать навигацию
  }
  try {
    if (typeof window.gtag !== 'function') {
      window.dataLayer = window.dataLayer || []
      window.gtag = (...args: unknown[]) => {
        window.dataLayer?.push(args)
      }
    }
    window.gtag('event', goalName, params)
  } catch {
    // аналитика не должна ломать навигацию
  }
}
