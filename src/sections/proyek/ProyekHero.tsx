import { Breadcrumb } from '@/components/Breadcrumb'
import { Section } from '@/components/Section'
import { SplitLines } from '@/components/Split'

/** Judul besar halaman Proyek. */
export function ProyekHero({ count }: { count: number }) {
  return (
    <Section tone="light" className="wrap pt-[140px] lg:pt-[200px]">
      <Breadcrumb items={[{ label: 'Beranda', href: '/' }, { label: 'Proyek' }]} className="text-muted" />
      <div className="mt-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-8">
        <h1 className="t-display-xl m-0 lg:text-[clamp(96px,14vw,208px)]">
          <SplitLines lines={['Proyek']} mode="onload" delay={0.3} />
        </h1>
        <div className="up max-w-[440px]" style={{ animationDelay: '.6s' }}>
          <span className="t-label text-muted">{`${String(count).padStart(2, '0')} kawasan · 2012 sampai sekarang`}</span>
          <p className="mt-4 text-lg leading-[1.4] text-body md:text-xl">
            Tiga kawasan sedang dipasarkan dan dua sudah dihuni penuh. Semuanya berada di Semarang dan Kabupaten Semarang.
          </p>
        </div>
      </div>
    </Section>
  )
}
