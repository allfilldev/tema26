import Link from 'next/link'
import { Logo } from './Logo'
import { projects } from '@/content/projects'
import { site } from '@/content/site'
import { waLink } from '@/lib/wa'

/** Footer hitam: 4 kolom, wordmark besar yang muncul per huruf (mockup Footer). */
export function Footer() {
  const c = site.contact
  const projectHref = (slug: string, hasDetail: boolean) => (hasDetail ? `/proyek/${slug}` : `/proyek#${slug}`)
  return (
    <footer data-tone="dark" className="overflow-hidden bg-ink px-5 pt-24 pb-10 text-paper md:px-10">
      <div className="mx-auto max-w-[1360px]">
        <div data-rv className="rv grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo className="h-[50px] w-[72px]" />
            <p className="mt-6 mb-0 max-w-[260px] text-[15px] leading-normal text-dark-soft">
              {site.company}. {site.tagline}
            </p>
          </div>
          <FooterCol title="Indeks">
            {site.footerIndex.map((l) => (
              <li key={l.href}>
                <Link className="nl" href={l.href}>
                  {l.label}
                </Link>
              </li>
            ))}
          </FooterCol>
          <FooterCol title="Proyek">
            {projects.map((p) => (
              <li key={p.slug}>
                <Link className="nl" href={projectHref(p.slug, !!p.detail)}>
                  {p.slug === 'graha-asri' ? 'Graha Asri Pudakpayung' : p.name}
                </Link>
              </li>
            ))}
          </FooterCol>
          <FooterCol title="Hubungi">
            <li>
              <a className="nl" href={waLink(site.waDefault)} target="_blank" rel="noopener noreferrer">
                {c.whatsappDisplay}
              </a>
            </li>
            <li>
              <a className="nl" href={`mailto:${c.email}`}>
                {c.email}
              </a>
            </li>
            <li>
              <a className="nl" href={c.mapsUrl} target="_blank" rel="noopener noreferrer">
                {c.address}
              </a>
            </li>
            <li>{c.hours}</li>
            <li>
              <a className="nl" href={c.instagramUrl} target="_blank" rel="noopener noreferrer">
                Instagram {c.instagram}
              </a>
            </li>
          </FooterCol>
        </div>

        <div data-rv aria-hidden="true" className="mask mt-16 flex justify-between text-[clamp(96px,22vw,320px)] leading-[.8] font-medium tracking-[-0.04em] md:mt-24">
          {'Graha'.split('').map((ch, i) => (
            <span key={i} className="wd !mr-0">
              <span style={{ transitionDelay: `${i * 0.06}s` }}>{ch}</span>
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap justify-between gap-4 border-t border-dark-2 pt-5 text-[13px] text-dark-muted">
          <span>© 2026 {site.company}</span>
          <span>Kebijakan privasi · Syarat penggunaan</span>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="m-0 text-xl font-normal">{title}</h2>
      <ul className="mt-4 mb-0 grid list-none gap-2 p-0 text-[15px] leading-[1.45] text-dark-soft">{children}</ul>
    </div>
  )
}
