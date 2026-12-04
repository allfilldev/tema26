import { Section } from '@/components/Section'
import { SplitLines } from '@/components/Split'
import { projectsIntro } from '@/content/home'
import { homeProjects, projectStatuses } from '@/content/projects'
import { ProjectList, type ProjectCard } from './ProjectList'

/** Kartu: proyek berhalaman detail menuju detail, lainnya memakai CTA proyek. */
const cards: ProjectCard[] = homeProjects.map((p) => ({
  slug: p.slug,
  name: p.name,
  location: p.location,
  status: p.status,
  type: p.type,
  size: p.sizeShort ?? p.size,
  price: p.price,
  image: p.image,
  href: p.detail ? `/proyek/${p.slug}` : p.cta.href,
  label: p.detail ? 'Lihat proyek' : p.cta.label,
}))

/** Proyek kami: judul per baris, filter status, kartu 2 kolom zig-zag. */
export function Projects() {
  return (
    <Section tone="light" id="proyek" className="wrap pt-24 lg:pt-[176px]">
      <div className="flex flex-wrap items-end justify-between gap-10">
        <h2 data-rv className="mask m-0 text-[clamp(56px,9vw,136px)] leading-[0.92] font-normal tracking-[-0.05em]">
          <SplitLines lines={projectsIntro.title} />
        </h2>
        <p data-rv className="rv m-0 max-w-[420px] text-lg leading-[1.35] text-body md:text-xl">
          {projectsIntro.body}
        </p>
      </div>
      <ProjectList projects={cards} statuses={projectStatuses} />
    </Section>
  )
}
