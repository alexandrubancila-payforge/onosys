import { describe, expect, test } from 'vitest'
import { CONSENT_KEY, cookieDomains, isTrackerCookie, readConsent, saveConsent, trackerScripts } from '../../src/lib/consent'

const storage = (value: string | null) => ({ getItem: (key: string) => (key === CONSENT_KEY ? value : null) })
const blocked = {
  getItem: () => {
    throw new Error('SecurityError')
  },
  setItem: () => {
    throw new Error('QuotaExceededError')
  },
}

describe('readConsent', () => {
  test('reads a saved choice', () => {
    expect(readConsent(storage('accepted'))).toBe('accepted')
    expect(readConsent(storage('declined'))).toBe('declined')
  })

  test('no choice, anything else, or blocked storage counts as no choice', () => {
    expect(readConsent(storage(null))).toBeNull()
    expect(readConsent(storage('yes'))).toBeNull()
    expect(readConsent(blocked)).toBeNull()
  })
})

describe('saveConsent', () => {
  test('saves the choice under the key the Cookie Policy names', () => {
    const saved = new Map<string, string>()
    expect(saveConsent({ setItem: (key, value) => saved.set(key, value) }, 'declined')).toBe(true)
    expect(saved.get('onosys-cookies')).toBe('declined')
  })

  test('says so when the browser blocks storage, instead of failing', () => {
    expect(saveConsent(blocked, 'accepted')).toBe(false)
  })
})

describe('trackerScripts', () => {
  test('loads Google Tag Manager and HubSpot by their IDs', () => {
    expect(trackerScripts({ googleTagManager: 'GTM-P7WDQZ5', hubspot: '8666871' })).toEqual([
      { id: 'gtm-loader', src: 'https://www.googletagmanager.com/gtm.js?id=GTM-P7WDQZ5' },
      { id: 'hs-script-loader', src: 'https://js.hs-scripts.com/8666871.js' },
    ])
  })

  test('an ID left out loads nothing', () => {
    expect(trackerScripts({})).toEqual([])
    expect(trackerScripts({ hubspot: '8666871' }).map((script) => script.src)).toEqual(['https://js.hs-scripts.com/8666871.js'])
  })
})

describe('isTrackerCookie', () => {
  test('matches the Google Analytics and HubSpot cookies', () => {
    for (const name of ['_ga', '_ga_ABC123', '_gid', '_gat_UA-1', '__hstc', 'hubspotutk', '__hssc', '__hssrc']) expect(isTrackerCookie(name), name).toBe(true)
  })

  test('leaves every other cookie alone', () => {
    for (const name of ['onosys-cookies', 'session', '_gallery', 'ga', '__hs_opt_out']) expect(isTrackerCookie(name), name).toBe(false)
  })
})

describe('cookieDomains', () => {
  test('lists the host and each parent domain', () => {
    expect(cookieDomains('www.onosys.com')).toEqual(['www.onosys.com', 'onosys.com'])
    expect(cookieDomains('alexandrubancila-payforge.github.io')).toEqual(['alexandrubancila-payforge.github.io', 'github.io'])
  })

  test('a local host has only itself', () => {
    expect(cookieDomains('localhost')).toEqual(['localhost'])
    expect(cookieDomains('127.0.0.1')).toEqual(['127.0.0.1'])
  })
})
