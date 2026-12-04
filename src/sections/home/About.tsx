import Image from 'next/image'
import Link from 'next/link'
import { Section } from '@/components/Section'
import { about, tiles } from '@/content/home'
import { homeProjects } from '@/content/projects'
import { ProjectTiles, type TileItem } from './ProjectTiles'

/** Tujuan klik tile: halaman detail bila ada, selain itu daftar proyek. */
const tileItems: TileItem[] = tiles.map((t) => {
  const p = homeProjects[t.project]
  return {
    name: p.name,
    status: p.status,
    href: p.detail ? `/proyek/${p.slug}` : '/proyek',
    image: t.image,
    left: t.left,
    top: t.top,
    width: t.width,
    rx: t.rx,
    ry: t.ry,
    rz: t.rz,
    depth: t.depth,
    duration: t.duration,
  }
})

/** Tentang singkat: section hitam, dua paragraf, tile proyek melayang (desktop) atau strip geser (mobile). */
export function About() {
  return (
    <Section tone="dark" id="tentang" className="overflow-hidden pt-24 pb-24 lg:pt-32">
      <div className="wrap">
        <div className="mx-auto max-w-[1360px]">
          <div data-rv className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10 lg:grid-cols-3">
            <h2 className="rv t-label m-0 font-normal text-dark-muted md:col-span-2 lg:col-span-1">{about.label}</h2>
            {about.paragraphs.map((p, i) => (
              <p
                key={i}
                className={i ? 'rv m-0 text-xl leading-[1.3] tracking-[-0.02em] text-dark-muted md:text-2xl' : 'rv m-0 text-xl leading-[1.3] tracking-[-0.02em] md:text-2xl'}
                style={{ transitionDelay: `${0.1 + i * 0.1}s` }}
              >
                {p}
              </p>
            ))}
          </div>

          <ProjectTiles tiles={tileItems} hint={about.hint} />

          {/* Mobile dan tablet: strip geser tanpa efek 3D. */}
          <div data-rv className="rv mt-14 lg:hidden">
            <ul className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 md:-mx-10 md:px-10">
              {tileItems.map((t, i) => (
                <li key={i} className="w-[72vw] max-w-[320px] shrink-0 snap-start">
                  <Link href={t.href} className="block">
                    <span className="relative block aspect-[4/3] overflow-hidden bg-dark-2">
                      <Image src={t.image} alt="" fill sizes="(max-width: 767px) 72vw, 320px" className="object-cover" />
                    </span>
                    <span className="mt-2.5 flex justify-between gap-3 text-sm">
                      <span>{t.name}</span>
                      <span className="font-mono text-xs text-dark-muted">{t.status}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="t-label mt-6 text-dark-muted">Geser untuk melihat proyek</p>
          </div>
        </div>
      </div>
    </Section>
  )
}
