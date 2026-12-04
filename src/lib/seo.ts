import type { Metadata } from 'next'
import type { Faq, Project } from '@/content/types'
import { site } from '@/content/site'

/** Metadata satu halaman: title, description, canonical, Open Graph, Twitter (PRD 12). */
export function pageMetadata({ title, description, path, image }: { title: string; description: string; path: string; image?: string }): Metadata {
  const fullTitle = path === '/' ? title : `${title} · ${site.name}`
  const og = image ? [{ url: image, width: 1200, height: 630, alt: fullTitle }] : undefined
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: site.locale,
      siteName: site.fullName,
      url: path,
      title: fullTitle,
      description,
      ...(og && { images: og }),
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description },
  }
}

const abs = (path: string) => new URL(path, site.url).toString()

export function organizationJsonLd() {
  const c = site.contact
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.company,
    alternateName: site.name,
    url: site.url,
    logo: abs('/brand/allfilldev-logo.png'),
    email: c.email,
    telephone: c.whatsappDisplay,
    foundingDate: '2012',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Pd. Bukit Agung No.1 Blok H, Sumurboto',
      addressLocality: 'Semarang',
      addressRegion: 'Jawa Tengah',
      addressCountry: 'ID',
    },
    sameAs: [c.instagramUrl],
  }
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
  }
}

export function faqJsonLd(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
}

export function residenceJsonLd(p: Project) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Residence',
    name: p.name,
    description: p.description,
    url: abs(`/proyek/${p.slug}`),
    image: abs(p.image),
    address: { '@type': 'PostalAddress', addressLocality: p.location, addressCountry: 'ID' },
  }
}
