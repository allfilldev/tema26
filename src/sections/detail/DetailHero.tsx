import { Breadcrumb } from '@/components/Breadcrumb'
import { Button } from '@/components/Button'
import { Photo } from '@/components/Photo'
import { Section } from '@/components/Section'
import { SplitLines } from '@/components/Split'
import { kenariCopy } from '@/content/kenari'
import type { Project, ProjectDetail } from '@/content/types'
import { waLink } from '@/lib/wa'

/** Hero detail proyek: foto parallax, breadcrumb, status, judul per baris, fakta singkat, CTA. */
export function DetailHero({ project, detail }: { project: Project; detail: ProjectDetail }) {
  return (
    <Section tone="dark" className="relative h-svh min-h-[640px] overflow-hidden bg-[#1E2023] lg:h-[880px]">
      <Photo
        src={kenariCopy.heroImage}
        alt={kenariCopy.heroAlt}
        sizes="100vw"
        clip={false}
        parallax
        overlay="hero"
        className="absolute! inset-0 bg-[#2B2E33]"
      />
      <div className="absolute inset-x-5 bottom-24 flex flex-col gap-8 md:inset-x-10 md:bottom-10 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <div>
          <Breadcrumb
            className="text-white/75"
            items={[{ label: 'Beranda', href: '/' }, { label: 'Proyek', href: '/proyek' }, { label: project.name }]}
          />
          <div className="up mt-5 flex flex-wrap gap-2 font-mono text-xs" style={{ animationDelay: '.3s' }}>
            <span className="bg-paper px-2.5 py-2 text-ink">{project.status}</span>
            <span className="border border-white/40 px-2.5 py-2">
              Progres {detail.progress.overall}% · {kenariCopy.progressShort}
            </span>
          </div>
          <h1 className="mt-6 text-[clamp(52px,9vw,144px)] leading-[0.9] font-normal tracking-[-0.055em]">
            <SplitLines lines={['Graha Kenari', 'Residence']} mode="onload" delay={0.35} step={0.12} />
          </h1>
        </div>
        <div className="up flex flex-col items-start gap-5 lg:items-end" style={{ animationDelay: '.8s' }}>
          <p className="text-base text-white/85 md:text-[17px] lg:text-right">
            {detail.heroFacts.map((f) => f.value).join(' · ')}
          </p>
          <div className="flex flex-wrap gap-2.5 lg:justify-end">
            <Button href="/kontak" variant="light" size="lg">
              Jadwalkan kunjungan
            </Button>
            <Button href={waLink(`Halo Graha, saya ingin tahu lebih lanjut tentang ${project.name}.`)} variant="glass" icon="chat" size="lg" className="flex-row-reverse gap-3.5!">
              Chat WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </Section>
  )
}
