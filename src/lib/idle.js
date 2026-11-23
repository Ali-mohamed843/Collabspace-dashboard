const FALLBACK_DELAY_MS = 1500

export function whenIdle(task) {
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(task, { timeout: FALLBACK_DELAY_MS * 2 })
    return
  }
  window.setTimeout(task, FALLBACK_DELAY_MS)
}
