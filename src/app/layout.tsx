import type { Metadata, Viewport } from 'next'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { JsonLd } from '@/components/JsonLd'
import { MotionRoot } from '@/components/MotionRoot'
import { ShowcaseCTA } from '@/components/ShowcaseCTA'
import { SmoothScroll } from '@/components/SmoothScroll'
import { site } from '@/content/site'
import { interTight, jetbrainsMono } from '@/fonts'
import { organizationJsonLd } from '@/lib/seo'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: 'Graha · Pengembang perumahan di Semarang',
  description: 'Graha membangun perumahan subsidi dan menengah di Semarang sejak 2012, dengan legalitas tuntas dan progres yang terbuka.',
  applicationName: site.fullName,
  formatDetection: { telephone: false },
}

export const viewport: Viewport = {
  themeColor: '#0A0A0A',
  width: 'device-width',
  initialScale: 1,
}

/**
 * Skrip awal: pasang `armed` sebelum paint agar elemen reveal tidak berkedip,
 * kecuali saat reduced motion. Bila MotionRoot tidak sempat jalan dalam 3 detik (JS gagal), `armed` dilepas
 * supaya konten tetap terlihat (PRD 5).
 */
const bootScript = `(function(){var d=document.documentElement;if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('armed');setTimeout(function(){if(!window.__grahaMotion)d.classList.remove('armed')},3000)})()`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${interTight.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="min-h-dvh overflow-x-clip">
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ShowcaseCTA />
        <MotionRoot />
        <SmoothScroll />
        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  )
}
