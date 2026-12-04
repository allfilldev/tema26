import { JsonLd } from '@/components/JsonLd'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo'
import { CsrSection } from '@/sections/tentang/CsrSection'
import { HistorySection } from '@/sections/tentang/HistorySection'
import { LegalSection } from '@/sections/tentang/LegalSection'
import { ProfileSection } from '@/sections/tentang/ProfileSection'
import { TeamSection } from '@/sections/tentang/TeamSection'
import { TentangCta } from '@/sections/tentang/TentangCta'
import { TentangHero } from '@/sections/tentang/TentangHero'
import { ValuesSection } from '@/sections/tentang/ValuesSection'
import { VisionMission } from '@/sections/tentang/VisionMission'

export const metadata = pageMetadata({
  title: 'Tentang Kami',
  description:
    'PT Graha Karya Lestari, pengembang perumahan subsidi dan menengah di Semarang sejak 2012. Profil, perjalanan, visi dan misi, nilai, tim manajemen, dan legalitas perusahaan.',
  path: '/tentang',
})

export default function TentangPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Beranda', path: '/' },
          { name: 'Tentang Kami', path: '/tentang' },
        ])}
      />
      <TentangHero />
      <ProfileSection />
      <HistorySection />
      <VisionMission />
      <ValuesSection />
      <TeamSection />
      <LegalSection />
      <CsrSection />
      <TentangCta />
    </>
  )
}
