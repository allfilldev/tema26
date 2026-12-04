import { anchorStyle } from './anchors'
import { Siteplan } from './Siteplan'
import { Section } from '@/components/Section'
import { SplitLines } from '@/components/Split'
import { kenariCopy } from '@/content/kenari'
import type { Project, ProjectDetail } from '@/content/types'

/** 05 Siteplan dan ketersediaan. */
export function SiteplanSection({ project, detail }: { project: Project; detail: ProjectDetail }) {
  const prices = Object.fromEntries(detail.unitTypes.map((t) => [t.name, t.priceLabel]))
  return (
    <Section id="siteplan" tone="light" style={anchorStyle} className="wrap pt-24 lg:pt-[176px]">
      <div data-rv className="flex flex-wrap items-end justify-between gap-8 lg:gap-10">
        <h2 className="mask t-h2 m-0">
          <SplitLines lines={['Siteplan dan', 'ketersediaan']} />
        </h2>
        <p className="rv m-0 max-w-[420px] text-lg leading-[1.4] text-body md:text-xl" style={{ transitionDelay: '.2s' }}>
          {kenariCopy.siteplanLead}
        </p>
      </div>
      <Siteplan blocks={detail.siteplan.blocks} prices={prices} projectName={project.name} />
    </Section>
  )
}
