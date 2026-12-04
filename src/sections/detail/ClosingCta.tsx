import { Button } from '@/components/Button'
import { Photo } from '@/components/Photo'
import { Section } from '@/components/Section'
import { SplitWords } from '@/components/Split'
import { kenariCopy } from '@/content/kenari'
import type { Project } from '@/content/types'
import { waLink } from '@/lib/wa'

/** CTA penutup: foto parallax, judul per kata, 2 tombol. */
export function ClosingCta({ project }: { project: Project }) {
  return (
    <Section
      tone="dark"
      className="relative mt-24 flex min-h-[560px] flex-col items-center justify-center gap-10 overflow-hidden bg-dark-3 px-5 py-24 text-center md:px-10 lg:mt-[176px] lg:h-[720px]"
    >
      <Photo src={kenariCopy.ctaImage} sizes="100vw" clip={false} parallax overlay="full" className="absolute! -inset-y-[60px] inset-x-0 bg-dark-3" />
      <h2 data-rv className="mask relative m-0 max-w-[1000px] text-[clamp(48px,7vw,112px)] leading-[0.95] font-normal tracking-[-0.05em]">
        <SplitWords text={kenariCopy.ctaHeading} />
      </h2>
      <div data-rv className="relative">
        <div className="rv flex flex-wrap justify-center gap-3" style={{ transitionDelay: '.5s' }}>
          <Button href="/kontak" variant="light" size="lg" className="lg:gap-14">
            Jadwalkan kunjungan
          </Button>
          <Button href={waLink(`Halo Graha, saya ingin melihat unit contoh ${project.name}.`)} variant="glass" icon="chat" size="lg" className="flex-row-reverse gap-3.5!">
            Chat WhatsApp
          </Button>
        </div>
      </div>
    </Section>
  )
}
