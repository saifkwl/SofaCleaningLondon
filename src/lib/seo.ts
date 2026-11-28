import type { Metadata } from 'next';
import { SITE_URL, absoluteUrl, site, unverifiedClaims } from './site';
import type { FAQ } from '@/data/services';
import { areas } from '@/data/areas';
import { priceGroups } from '@/data/pricing';

/**
 * Builds the per-page <head>. Every page calls this, so no two pages can end
 * up sharing a title, a description or a canonical by accident.
 */
export function buildMetadata(opts: {
  title: string;
  description: string;
  /** Path with leading and trailing slash. Becomes the canonical and og:url. */
  path: string;
  /** Absolute or root-relative image. Defaults to the site OG image. */
  image?: string;
  /** Set for pages that should stay out of the index. */
  noindex?: boolean;
}): Metadata {
  const url = absoluteUrl(opts.path);
  const image = opts.image
    ? opts.image.startsWith('http')
      ? opts.image
      : `${SITE_URL}${opts.image}`
    : site.ogImage;

  return {
    // Absolute, so the layout's "%s | Sofa Cleaning London" template does not
    // append a second brand suffix — each title below already carries one.
    title: { absolute: opts.title },
    description: opts.description,
    alternates: { canonical: url },
    robots: opts.noindex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-snippet': -1,
            'max-image-preview': 'large',
            'max-video-preview': -1,
          },
        },
    openGraph: {
      type: 'website',
      siteName: site.name,
      locale: 'en_GB',
      url,
      title: opts.title,
      description: opts.description,
      images: [{ url: image, width: 1200, height: 630, alt: opts.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: opts.title,
      description: opts.description,
      images: [image],
    },
  };
}

/* ------------------------------------------------------------------ */
/* JSON-LD                                                             */
/* ------------------------------------------------------------------ */

export const BUSINESS_ID = `${SITE_URL}/#business`;

/**
 * The site-wide business entity, emitted once in the root layout.
 *
 * Note what is NOT here: aggregateRating. Publishing a review score the
 * business cannot evidence is a manual-action risk and Google strips ratings
 * it cannot corroborate anyway. The block is added only when the owner enables
 * it in src/lib/site.ts, after a real public review profile exists.
 */
export function localBusinessSchema(opts: { withCatalog?: boolean } = {}) {
  const schema: Record<string, unknown> = {
    '@type': 'CleaningService',
    '@id': BUSINESS_ID,
    name: site.name,
    url: `${SITE_URL}/`,
    telephone: site.phoneE164,
    email: site.email,
    image: site.ogImage,
    logo: `${SITE_URL}/icon-512.png`,
    description:
      'Mobile sofa, couch, upholstery, leather, mattress and carpet cleaning across Greater London. Fabric identified and tested first; method chosen by fabric; fixed price before work starts.',
    priceRange: site.priceRange,
    currenciesAccepted: site.currency,
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.addressLocality,
      addressRegion: site.addressRegion,
      addressCountry: site.addressCountry,
    },
    areaServed: [
      {
        '@type': 'City',
        name: 'London',
        containedInPlace: { '@type': 'Country', name: 'United Kingdom' },
      },
      ...areas.map((a) => ({ '@type': 'Place', name: `${a.name}, London` })),
    ],
    knowsAbout: [
      'Sofa cleaning',
      'Upholstery cleaning',
      'Hot water extraction',
      'Low-moisture upholstery dry cleaning',
      'Leather cleaning and conditioning',
      'Mattress cleaning',
      'Stain and pet odour removal',
      'Upholstery fabric care codes',
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: site.openingHours.days,
        opens: site.openingHours.opens,
        closes: site.openingHours.closes,
      },
    ],
  };

  if (opts.withCatalog) {
    schema.hasOfferCatalog = {
      '@type': 'OfferCatalog',
      name: 'Sofa and upholstery cleaning price list',
      itemListElement: priceGroups.map((group) => ({
        '@type': 'OfferCatalog',
        name: group.title,
        itemListElement: group.items.map((item) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: item.item },
          priceSpecification: {
            '@type': 'PriceSpecification',
            priceCurrency: site.currency,
            minPrice: item.from,
            maxPrice: item.to,
          },
        })),
      })),
    };
  }

  if (unverifiedClaims.aggregateRating.enabled) {
    schema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: unverifiedClaims.aggregateRating.ratingValue,
      reviewCount: unverifiedClaims.aggregateRating.reviewCount,
    };
  }

  return schema;
}

export function serviceSchema(opts: {
  name: string;
  description: string;
  path: string;
  areaNames?: string[];
  /** Root-relative path to the page's lead photo, when it has one. */
  image?: string;
  /** Lowest published price, in pounds. Emitted as an Offer. */
  priceFrom?: number;
}) {
  return {
    '@type': 'Service',
    ...(opts.image ? { image: `${SITE_URL}${opts.image}` } : {}),
    ...(opts.priceFrom
      ? {
          offers: {
            '@type': 'Offer',
            priceCurrency: site.currency,
            priceSpecification: {
              '@type': 'PriceSpecification',
              priceCurrency: site.currency,
              minPrice: opts.priceFrom,
            },
            seller: { '@id': BUSINESS_ID },
          },
        }
      : {}),
    serviceType: opts.name,
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path),
    provider: { '@id': BUSINESS_ID },
    areaServed: (opts.areaNames ?? ['London']).map((name) => ({ '@type': 'Place', name })),
  };
}

/** Mirrors the visible breadcrumb exactly. The last crumb carries no `item`. */
export function breadcrumbSchema(crumbs: { name: string; path?: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      ...(c.path ? { item: absoluteUrl(c.path) } : {}),
    })),
  };
}

/** Only emit this where the questions and answers are visible on the page. */
export function faqSchema(faqs: FAQ[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

/** Pulls the first £ figure out of a "From" fact, e.g. "£75 for a 3-seater" -> 75. */
export function priceFromFact(value: string | undefined): number | undefined {
  const m = value?.match(/£(\d+)/);
  return m ? Number(m[1]) : undefined;
}

/**
 * The WebPage node for a page. Ties the page to the site and the business, and
 * carries dateModified, which answer engines use to judge freshness.
 */
export function webPageSchema(opts: {
  path: string;
  name: string;
  description?: string;
  dateModified?: string;
  type?: 'WebPage' | 'CollectionPage' | 'AboutPage' | 'ContactPage' | 'FAQPage';
}) {
  const url = absoluteUrl(opts.path);
  return {
    '@type': opts.type ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: opts.name,
    ...(opts.description ? { description: opts.description } : {}),
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': BUSINESS_ID },
    inLanguage: 'en-GB',
    ...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
  };
}

/** Article node for a guide. Authored and published by the business itself. */
export function articleSchema(opts: {
  path: string;
  headline: string;
  description: string;
  image: string;
  datePublished: string;
  dateModified: string;
}) {
  const url = absoluteUrl(opts.path);
  return {
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: opts.headline,
    description: opts.description,
    image: opts.image.startsWith('http') ? opts.image : `${SITE_URL}${opts.image}`,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    author: { '@id': BUSINESS_ID },
    publisher: { '@id': BUSINESS_ID },
    mainEntityOfPage: { '@id': `${url}#webpage` },
    inLanguage: 'en-GB',
  };
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: site.name,
    publisher: { '@id': BUSINESS_ID },
    inLanguage: 'en-GB',
  };
}

/**
 * Assembles every schema node for one page into a single JSON-LD document.
 *
 * Why one document rather than a script tag per node: `Service.provider` and
 * `WebSite.publisher` point at the business by `@id`. Split across separate
 * <script> blocks those references have nothing to resolve against, because
 * each block is parsed on its own — which is what Ahrefs was reporting as a
 * schema.org validation error on all 27 pages. Inside one `@graph` every
 * reference resolves.
 *
 * `@context` appears once, at the top, rather than on each node.
 */
export function pageGraph(opts: {
  /** The page's visible breadcrumb trail. Emitted as BreadcrumbList. */
  crumbs?: { name: string; path?: string }[];
  /** Page-specific nodes: Service, FAQPage, and so on. */
  nodes?: Record<string, unknown>[];
  /** Adds the full price list to the business node. Home and prices only. */
  withCatalog?: boolean;
}) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      localBusinessSchema({ withCatalog: opts.withCatalog }),
      websiteSchema(),
      ...(opts.crumbs ? [breadcrumbSchema(opts.crumbs)] : []),
      ...(opts.nodes ?? []),
    ],
  };
}
