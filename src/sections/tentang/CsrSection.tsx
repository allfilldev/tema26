import { Photo } from '@/components/Photo'
import { Section } from '@/components/Section'
import { company } from '@/content/company'
import { SectionHead } from './SectionHead'

/** Tiga program kepedulian, kartu tengah turun di desktop. */
export function CsrSection() {
  const { csrIntro, csr } = company
  return (
    <Section tone="light" className="wrap pt-24 lg:pt-44">
      <SectionHead title={csrIntro.title} lead={csrIntro.lead} size="sm" />
      <div className="mt-12 grid grid-cols-1 items-start gap-x-10 gap-y-14 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
        {csr.map((k, i) => (
          <article key={k.title} data-rv className={i === 1 ? 'hz lg:mt-24' : 'hz'}>
            <Photo src={k.image} sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw" ratio="4/3" />
            <div className="rv" style={{ transitionDelay: '.3s' }}>
              <span className="mt-5 block font-mono text-xs text-muted">{k.meta}</span>
              <h3 className="mt-2.5 text-[22px] leading-[1.25] font-normal tracking-[-0.02em]">{k.title}</h3>
              <p className="mt-2.5 text-base leading-normal text-body">{k.body}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
