import { Photo } from '@/components/Photo'
import { Section } from '@/components/Section'
import { SplitWords } from '@/components/Split'
import { company } from '@/content/company'
import { SectionHead } from './SectionHead'

/** Empat potret manajemen dan kutipan pendiri per kata. */
export function TeamSection() {
  const { teamIntro, team, quote } = company
  return (
    <Section tone="light" className="wrap pt-24 lg:pt-44">
      <SectionHead title={teamIntro.title} lead={teamIntro.lead} />
      <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-[72px] lg:grid-cols-4">
        {team.map((p, i) => (
          <figure key={p.name} data-rv className="hz m-0">
            <div className="clip" style={{ transitionDelay: `${i * 0.1}s` }}>
              <Photo src={p.image} alt={p.alt} clip={false} sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw" ratio="3/4" imgClassName="zm" />
            </div>
            <figcaption className="rv mt-[18px]" style={{ transitionDelay: '.3s' }}>
              <span className="block text-[22px] tracking-[-0.02em]">{p.name}</span>
              <span className="mt-1 block text-[15px] text-muted">{p.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <figure data-rv className="mt-24 grid grid-cols-1 items-end gap-8 border-t border-line pt-10 lg:mt-[120px] lg:grid-cols-2 lg:gap-10">
        <span className="rv t-label text-muted">{quote.label}</span>
        <div>
          <blockquote className="mask m-0 text-[26px] leading-[1.15] tracking-[-0.03em] md:text-[clamp(28px,3vw,40px)]">
            <p className="m-0">
              <SplitWords text={quote.text} step={0.03} />
            </p>
          </blockquote>
          <figcaption className="rv mt-7 text-base text-muted" style={{ transitionDelay: '.8s' }}>
            {quote.author}
          </figcaption>
        </div>
      </figure>
    </Section>
  )
}
