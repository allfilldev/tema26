import { JsonLd } from '@/components/JsonLd'
import { projects } from '@/content/projects'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo'
import { ActiveSection } from '@/sections/proyek/ActiveSection'
import { CompletedSection } from '@/sections/proyek/CompletedSection'
import { ProjectMap } from '@/sections/proyek/ProjectMap'
import { ProyekCta } from '@/sections/proyek/ProyekCta'
import { ProyekHero } from '@/sections/proyek/ProyekHero'

export const metadata = pageMetadata({
  title: 'Proyek',
  description:
    'Lima kawasan perumahan Graha di Semarang dan Kabupaten Semarang: Graha Kenari Residence, Taman Sembada, Swarna Hills yang sedang dipasarkan, serta Bukit Laras dan Graha Asri yang sudah dihuni.',
  path: '/proyek',
})

export default function ProyekPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Beranda', path: '/' },
          { name: 'Proyek', path: '/proyek' },
        ])}
      />
      <ProyekHero count={projects.length} />
      <ProjectMap />
      <ActiveSection />
      <CompletedSection />
      <ProyekCta />
    </>
  )
}
