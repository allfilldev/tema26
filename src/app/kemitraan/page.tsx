import { JsonLd } from '@/components/JsonLd'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo'
import { KemitraanHero } from '@/sections/kemitraan/Hero'
import { KemitraanIntro } from '@/sections/kemitraan/Intro'
import { KemitraanTypes } from '@/sections/kemitraan/Types'
import { KemitraanLand } from '@/sections/kemitraan/Land'
import { KemitraanFlow, KemitraanLogos } from '@/sections/kemitraan/Flow'
import { KemitraanForm } from '@/sections/kemitraan/Form'

export const metadata = pageMetadata({
  title: 'Kemitraan',
  description:
    'Kerja sama dengan Graha untuk pemilik lahan, kontraktor dan vendor, agen properti, serta bank di Semarang dan sekitarnya. Lihat kriteria lahan dan alur kerja samanya.',
  path: '/kemitraan',
  image: '/images/graha/kemitraan-hero.webp',
})

export default function KemitraanPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Beranda', path: '/' },
          { name: 'Kemitraan', path: '/kemitraan' },
        ])}
      />
      <KemitraanHero />
      <KemitraanIntro />
      <KemitraanTypes />
      <KemitraanLand />
      <KemitraanFlow />
      <KemitraanLogos />
      <KemitraanForm />
    </>
  )
}
