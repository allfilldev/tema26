import { Section } from '@/components/Section'
import { Breadcrumb } from '@/components/Breadcrumb'
import { SplitLines } from '@/components/Split'
import { ArrowIcon } from '@/components/Icons'
import { contactChannels, contactHero as h } from '@/content/contact'

const shift = 'relative transition-transform duration-400 ease-out'

/** Judul besar Kontak dan 3 kanal sebagai baris besar. Hover: latar abu, isi bergeser ke dalam (transform), panah bergeser. */
export function KontakHero() {
  return (
    <Section tone="light" className="wrap pt-[140px] lg:pt-[200px]">
      <Breadcrumb items={[{ label: 'Beranda', href: '/' }, { label: 'Kontak' }]} className="text-muted" />
      <div className="mt-6 flex flex-col justify-between gap-8 md:flex-row md:flex-wrap md:items-end md:gap-10">
        <h1 className="t-display-xl m-0">
          <SplitLines lines={[h.title]} mode="onload" delay={0.3} />
        </h1>
        <p className="up m-0 max-w-[440px] text-lg leading-[1.4] text-body md:text-xl" style={{ animationDelay: '.6s' }}>
          {h.lead}
        </p>
      </div>
      <ul className="up m-0 mt-14 list-none border-t border-ink p-0 lg:mt-20" style={{ animationDelay: '.8s' }}>
        {contactChannels.map((ch) => {
          const external = /^https?:\/\//.test(ch.href)
          return (
            <li key={ch.label}>
              <a
                href={ch.href}
                {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                className="group relative grid grid-cols-1 gap-3 border-b border-line py-7 md:grid-cols-[200px_minmax(0,1fr)_auto] md:items-center md:gap-8 md:py-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-surface opacity-0 transition-opacity duration-400 ease-out group-hover:opacity-100 group-focus-visible:opacity-100"
                />
                <span className={`${shift} t-label text-muted group-hover:translate-x-4 group-focus-visible:translate-x-4`}>{ch.label}</span>
                <span
                  className={`${shift} text-[clamp(28px,3.4vw,48px)] leading-[1.1] tracking-[-0.04em] break-words group-hover:translate-x-4 group-focus-visible:translate-x-4`}
                >
                  {ch.value}
                </span>
                <span
                  className={`${shift} inline-flex items-center gap-4 text-base group-hover:translate-x-4 group-focus-visible:translate-x-4 md:group-hover:-translate-x-4 md:group-focus-visible:-translate-x-4`}
                >
                  {ch.cta}
                  <ArrowIcon size={18} className="transition-transform duration-450 ease-out group-hover:translate-x-1.5" />
                  {external && <span className="sr-only">(tab baru)</span>}
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
