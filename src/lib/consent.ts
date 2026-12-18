/** The visitor's cookie choice, and the analytics it lets load. Used by CookieBanner in the browser. */

export type Consent = 'accepted' | 'declined'

/** Where the choice is kept, in local storage. The Cookie Policy names it: change both together. */
export const CONSENT_KEY = 'onosys-cookies'

/** The saved choice, or null when there is none yet or the browser won't let the site read it. */
export function readConsent(storage: Pick<Storage, 'getItem'>): Consent | null {
  try {
    const value = storage.getItem(CONSENT_KEY)
    return value === 'accepted' || value === 'declined' ? value : null
  } catch {
    return null
  }
}

/** Saves the choice. Returns false when the browser blocks storage: the choice then lasts until the page closes. */
export function saveConsent(storage: Pick<Storage, 'setItem'>, choice: Consent) {
  try {
    storage.setItem(CONSENT_KEY, choice)
    return true
  } catch {
    return false
  }
}

/**
 * The scripts to load once a visitor accepts, as each provider's own snippet loads them. An ID left empty
 * loads nothing. HubSpot looks for its script by the id `hs-script-loader`.
 */
export function trackerScripts(ids: { googleTagManager?: string; hubspot?: string }) {
  const scripts: { id: string; src: string }[] = []
  if (ids.googleTagManager) scripts.push({ id: 'gtm-loader', src: `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(ids.googleTagManager)}` })
  if (ids.hubspot) scripts.push({ id: 'hs-script-loader', src: `https://js.hs-scripts.com/${encodeURIComponent(ids.hubspot)}.js` })
  return scripts
}

/** The cookies Google Analytics and HubSpot set, as the Cookie Policy lists them (plus GA's older names). */
export function isTrackerCookie(name: string) {
  return /^(_ga|_ga_.+|_gid|_gat.*|__hstc|hubspotutk|__hssc|__hssrc)$/.test(name)
}

/**
 * Every domain a cookie for this host may have been set on, so all of them can be deleted: the host, then
 * each parent ("www.onosys.com", "onosys.com"). Google Analytics sets its cookies on the widest one it can.
 */
export function cookieDomains(hostname: string) {
  const parts = hostname.split('.')
  if (parts.length < 2 || /^[\d.]+$/.test(hostname)) return [hostname]
  return parts.slice(0, -1).map((_, i) => parts.slice(i).join('.'))
}
