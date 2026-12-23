import { DEFAULT_VERSION, HOME_VARIANTS, type HomeVariant } from '../config/site'
import { withBase } from './paths'

/** A site version: a homepage, and the look of every other page (config/site.ts). */
export type SiteVersion = (typeof HOME_VARIANTS)[number]

/** The version with this id. Anything else (nothing stored, an old or edited value) gives undefined. */
export function findVersion(id: string | null | undefined): SiteVersion | undefined {
  return HOME_VARIANTS.find((variant) => variant.id === id)
}

/**
 * The versions the switcher offers on a page. A hidden version still shows on its own homepage, so the switcher marks
 * where you are and leads back to D. With one version left there is nothing to pick, and the page has no switcher.
 */
export function switcherVersions(current?: HomeVariant): SiteVersion[] {
  const versions = HOME_VARIANTS.filter((variant) => variant.inSwitcher || variant.id === current)
  return versions.length > 1 ? versions : []
}

/** The version a page shows: its own on a homepage, otherwise the one picked last, otherwise the default (D). */
export function versionOrDefault(id: string | null | undefined): SiteVersion {
  return findVersion(id) ?? findVersion(DEFAULT_VERSION) ?? HOME_VARIANTS[0]
}

/**
 * Where a link should go while `version` is picked. A link to the homepage at `/` (`/`, `/#news`) goes to that
 * version's homepage instead, a section link only when that homepage has the same sections. Every other link
 * stays as it is.
 * `href` is the link as built, with the base path.
 */
export function versionHref(href: string, version: SiteVersion, base: string = import.meta.env.BASE_URL): string {
  if (!isHomeLink(href, base)) return href
  const hash = href.slice(withBase('/', base).length)
  if (hash && !version.hasHomeSections) return href
  return `${withBase(version.path, base)}${hash}`
}

/** Whether `href` (as built, with the base path) goes to the homepage at `/` or one of its sections. */
export function isHomeLink(href: string, base: string = import.meta.env.BASE_URL): boolean {
  const home = withBase('/', base)
  return href === home || href.startsWith(`${home}#`)
}

/** The look a page is built with, for the `data-look` attribute: its own version's on a homepage, the default elsewhere. */
export function lookOf(id: HomeVariant | undefined) {
  return versionOrDefault(id).look
}
