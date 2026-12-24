import type { Metadata } from 'next'
import {
  BUSINESS,
  FACEBOOK_LINK,
  MAPS_DIRECTIONS_URL,
  OPENING_HOURS,
  SERVICES,
  TIKTOK_LINK,
  YOUTUBE_LINK,
} from '@/data/site'

// The public address, e.g. https://jkelectronics.lk. Set it only for the
// production build: without it, every page tells search engines not to index it,
// so staging and local builds can never compete with the real site.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? '').trim().replace(/\/+$/, '')
export const INDEXABLE = SITE_URL !== ''

export const absoluteUrl = (path: string) => `${SITE_URL}${path === '/' ? '' : path}`

const SHARE_IMAGE = {
  url: '/images/share-preview.jpg',
  width: 1200,
  height: 630,
  alt: 'JK Electronics, auto lighting shop at 473/D High Level Road, Wijerama, Nugegoda',
}

type PageSeo = {
  title: string
  description: string
  path: string
  /** Set false when the address depends on the query string (one page, many products). */
  canonical?: boolean
}

/** Title, description, canonical address and link preview (WhatsApp, Facebook) for one page. */
export function pageMetadata({ title, description, path, canonical = true }: PageSeo): Metadata {
  if (!INDEXABLE) return { title, description, robots: { index: false, follow: false } }
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: canonical ? { canonical: path } : undefined,
    openGraph: {
      type: 'website',
      siteName: BUSINESS.name,
      locale: 'en_LK',
      title,
      description,
      url: canonical ? path : undefined,
      images: [SHARE_IMAGE],
    },
    twitter: { card: 'summary_large_image', title, description, images: [SHARE_IMAGE] },
  }
}

/** JSON for a <script type="application/ld+json">. Escapes "<" so text can never close the tag. */
export const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, '\\u003c')

/** Profile links without tracking parameters; skips links that are not set. */
const profileLinks = () =>
  [FACEBOOK_LINK, TIKTOK_LINK, YOUTUBE_LINK]
    .filter((link): link is string => link?.startsWith('https://') ?? false)
    .map((link) => link.split('?')[0])

/**
 * The shop's details for search engines and AI assistants. Everything here is
 * also visible on the site, which Google requires. Ratings are left out on
 * purpose: Google does not allow a business to mark up its own rating.
 */
export function shopJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['AutoPartsStore', 'AutoRepair'],
        '@id': `${SITE_URL}/#shop`,
        name: BUSINESS.name,
        description:
          'Automotive lighting and horn shop in Wijerama, Nugegoda. Sells and fits headlight bulbs, LED and projector upgrades, DRLs, fog lamps and horns, and repairs tail lights and spoiler lights.',
        url: absoluteUrl('/'),
        logo: absoluteUrl('/images/logo.png'),
        image: absoluteUrl(SHARE_IMAGE.url),
        telephone: BUSINESS.phoneCall,
        email: BUSINESS.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: BUSINESS.street,
          addressLocality: BUSINESS.city,
          postalCode: BUSINESS.postalCode,
          addressCountry: 'LK',
        },
        hasMap: MAPS_DIRECTIONS_URL,
        openingHoursSpecification: OPENING_HOURS.map((h) => ({
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: h.days,
          opens: h.opens,
          closes: h.closes,
        })),
        currenciesAccepted: 'LKR',
        paymentAccepted: 'Credit Card, Debit Card, Koko, Mintpay',
        sameAs: profileLinks(),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Services',
          itemListElement: SERVICES.map((s) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: s.title, description: s.description },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: BUSINESS.name,
        url: absoluteUrl('/'),
        publisher: { '@id': `${SITE_URL}/#shop` },
      },
    ],
  }
}
