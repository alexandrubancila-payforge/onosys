import { CONTACT, SITE } from '../config/site'

/** schema.org data for search engines (JSON-LD). Describe only what is true on the page. */

const ORGANIZATION_ID = `${SITE.url}/#organization`

export function organization() {
  return {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE.name,
    url: `${SITE.url}/`,
    logo: `${SITE.url}/logo.png`,
    description: SITE.description,
    email: CONTACT.supportEmail,
    telephone: `+1-${CONTACT.phoneNumber.replaceAll('.', '-')}`,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: `+1-${CONTACT.phoneNumber.replaceAll('.', '-')}`,
      email: CONTACT.supportEmail,
      areaServed: ['US', 'CA'],
      availableLanguage: 'English',
    },
  }
}

export function website() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    name: SITE.name,
    url: `${SITE.url}/`,
    publisher: { '@id': ORGANIZATION_ID },
  }
}

/** The page itself. `type` narrows it: AboutPage, ContactPage, CollectionPage… */
export function webPage({ url, title, description, type = 'WebPage' }: { url: string; title: string; description: string; type?: string }) {
  return {
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { '@id': `${SITE.url}/#website` },
    about: { '@id': ORGANIZATION_ID },
    inLanguage: 'en',
  }
}

/** What an article page says about its article: a Blog post or a News announcement. */
export interface ArticleData {
  type: 'BlogPosting' | 'NewsArticle'
  /** The article's title, as its h1 shows it. */
  headline: string
  /** YYYY-MM-DD, only where the page shows the date (News). */
  datePublished?: string
}

/** An article, written and published by Onosys, as the main content of its page. */
export function article({ url, description, type, headline, datePublished }: ArticleData & { url: string; description: string }) {
  const onosys = { '@type': 'Organization', '@id': ORGANIZATION_ID, name: SITE.name, url: `${SITE.url}/` }
  return {
    '@type': type,
    '@id': `${url}#article`,
    headline,
    description,
    ...(datePublished && { datePublished }),
    author: onosys,
    publisher: onosys,
    mainEntityOfPage: { '@id': `${url}#webpage` },
    inLanguage: 'en',
  }
}

/** Home › Page trail for inner pages. */
export function breadcrumbs(items: { name: string; url: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: item.url })),
  }
}

export function graph(nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes }
}

/**
 * The robots meta tag. A page is indexed only once the site is launched, if it is meant for search, and
 * if this build is not a preview copy (PUBLIC_NOINDEX=true, the dev branch online).
 */
export function robotsContent({ launched, noindex, previewCopy }: { launched: boolean; noindex: boolean; previewCopy: boolean }) {
  return launched && !noindex && !previewCopy ? 'index, follow, max-image-preview:large' : 'noindex'
}
