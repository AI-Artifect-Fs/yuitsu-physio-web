export type ClinicTrackEvent =
  | 'whatsapp_click'
  | 'phone_click'
  | 'maps_directions_click'

declare global {
  interface Window {
    __YUITSU_ANALYTICS_CONSENT__?: boolean
    gtag?: (...args: unknown[]) => void
    plausible?: (event: string, options?: { props?: Record<string, string> }) => void
  }
}

/**
 * Privacy-first event tracking hook (zero cookies / zero PII by default).
 * Fires only when the clinic configures an analytics provider and consent flag.
 */
export function trackClinicEvent(
  eventName: ClinicTrackEvent,
  payload?: Record<string, string>,
): void {
  if (typeof window === 'undefined') return
  if (window.__YUITSU_ANALYTICS_CONSENT__ !== true) return

  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, payload ?? {})
    }
    if (typeof window.plausible === 'function') {
      window.plausible(eventName, payload ? { props: payload } : undefined)
    }
  } catch {
    // Never interrupt navigation if analytics fails
  }
}
