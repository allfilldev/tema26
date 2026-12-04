import { Section } from '@/components/Section'
import { Photo } from '@/components/Photo'
import { Breadcrumb } from '@/components/Breadcrumb'
import { Button } from '@/components/Button'
import { SplitLines } from '@/components/Split'
import { partnersHero as h } from '@/content/partners'

/** Hero foto penuh Kemitraan dengan judul kiri bawah dan CTA ke form. */
export function KemitraanHero() {
  return (
    <Section tone="dark" className="relative h-svh min-h-[640px] overflow-hidden md:h-[760px] md:min-h-0">
      <div className="absolute inset-0">
        <Photo src={h.image} alt={h.alt} sizes="100vw" clip={false} parallax overlay="hero" className="h-full" />
      </div>
      <div className="wrap absolute inset-x-0 bottom-24 flex flex-col justify-between gap-8 md:bottom-10 lg:flex-row lg:flex-wrap lg:items-end lg:gap-10">
        <div>
          <Breadcrumb items={[{ label: 'Beranda', href: '/' }, { label: 'Kemitraan' }]} className="text-white/75" />
          <h1 className="t-display mt-6">
            <SplitLines lines={[h.title]} mode="onload" delay={0.3} />
          </h1>
        </div>
        <div className="up max-w-[400px]" style={{ animationDelay: '.7s' }}>
          <p className="m-0 text-lg leading-[1.4] text-white/85 md:text-xl">{h.lead}</p>
          <Button href="#form" variant="glass" size="lg" className="mt-6">
            {h.cta}
          </Button>
        </div>
      </div>
    </Section>
  )
}
