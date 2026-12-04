import { Breadcrumb } from '@/components/Breadcrumb'
import { Photo } from '@/components/Photo'
import { Section } from '@/components/Section'
import { SplitLines } from '@/components/Split'
import { company } from '@/content/company'

/** Hero foto penuh dengan judul per baris yang naik saat halaman dimuat. */
export function TentangHero() {
  const { hero } = company
  return (
    <Section tone="dark" className="relative h-svh min-h-[640px] overflow-hidden text-paper md:h-[760px] md:min-h-0">
      <div className="absolute inset-0">
        <Photo src={hero.image} alt={hero.alt} sizes="100vw" clip={false} parallax overlay="hero" className="h-full" />
      </div>
      <div className="wrap absolute inset-x-0 bottom-24 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 md:bottom-10">
        <div>
          <Breadcrumb items={[{ label: 'Beranda', href: '/' }, { label: 'Tentang' }]} className="text-white/75" />
          <h1 className="t-display mt-6">
            <SplitLines lines={hero.title} mode="onload" step={0.12} delay={0.3} />
          </h1>
        </div>
        <p className="up m-0 max-w-[380px] text-lg leading-[1.4] text-white/85 md:text-xl" style={{ animationDelay: '.7s' }}>
          {hero.lead}
        </p>
      </div>
    </Section>
  )
}
