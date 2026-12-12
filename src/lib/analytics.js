const GA_ID = import.meta.env.VITE_GA_ID

export const analyticsEnabled = Boolean(GA_ID)

let initialized = false

/** Carga GA4 si VITE_GA_ID está configurado. */
export function initAnalytics() {
  if (!GA_ID || initialized || typeof window === 'undefined') return
  initialized = true

  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    window.dataLayer.push(arguments)
  }

  window.gtag('js', new Date())
  window.gtag('config', GA_ID, {
    anonymize_ip: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  })

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(script)
}

export function trackEvent(name, params = {}) {
  if (!initialized || typeof window.gtag !== 'function') return
  window.gtag('event', name, params)
}

export function trackWhatsApp(placement, plan = 'general') {
  trackEvent('whatsapp_click', { placement, plan })
}

export function trackCta(placement, target) {
  trackEvent('cta_click', { placement, target })
}

export function trackMaps(placement) {
  trackEvent('maps_click', { placement })
}
