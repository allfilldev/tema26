import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { JsonLd } from '@/components/JsonLd'
import { detailSlugs, getProject } from '@/content/projects'
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, residenceJsonLd } from '@/lib/seo'
import { detailSections } from '@/sections/detail/anchors'
import { ClosingCta } from '@/sections/detail/ClosingCta'
import { DetailHero } from '@/sections/detail/DetailHero'
import { Facilities } from '@/sections/detail/Facilities'
import { Legal } from '@/sections/detail/Legal'
import { Location } from '@/sections/detail/Location'
import { ProjectFaq } from '@/sections/detail/ProjectFaq'
import { Progress } from '@/sections/detail/Progress'
import { Simulation } from '@/sections/detail/Simulation'
import { SiteplanSection } from '@/sections/detail/SiteplanSection'
import { StickySubnav } from '@/sections/detail/StickySubnav'
import { Summary } from '@/sections/detail/Summary'
import { UnitTypes } from '@/sections/detail/UnitTypes'

type Params = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return detailSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project?.detail) return {}
  return pageMetadata({
    title: project.name,
    description: `${project.name}, ${project.location}. ${project.description}`,
    path: `/proyek/${project.slug}`,
  })
}

export default async function ProjectDetailPage({ params }: Params) {
  const { slug } = await params
  const project = getProject(slug)
  const detail = project?.detail
  if (!project || !detail) notFound()

  const path = `/proyek/${project.slug}`
  return (
    <>
      <DetailHero project={project} detail={detail} />
      <StickySubnav items={detailSections} />
      <Summary detail={detail} />
      <UnitTypes project={project} detail={detail} />
      <Facilities detail={detail} />
      <Location detail={detail} />
      <SiteplanSection project={project} detail={detail} />
      <Progress detail={detail} />
      <Simulation detail={detail} />
      <Legal detail={detail} />
      <ProjectFaq faqs={detail.faqs} />
      <ClosingCta project={project} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Beranda', path: '/' },
          { name: 'Proyek', path: '/proyek' },
          { name: project.name, path },
        ])}
      />
      <JsonLd data={residenceJsonLd(project)} />
      <JsonLd data={faqJsonLd(detail.faqs)} />
    </>
  )
}
