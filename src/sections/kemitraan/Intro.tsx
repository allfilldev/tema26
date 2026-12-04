import { Section } from '@/components/Section'
import { partnersIntro as d } from '@/content/partners'

/** Pernyataan kerja sama dan tiga angka. */
export function KemitraanIntro() {
  return (
    <Section tone="light" className="wrap pt-24 lg:pt-36">
      <div data-rv>
        <span className="rv t-label block text-muted">{d.label}</span>
        <p className="rv t-statement mt-7 mb-0 max-w-[1180px]" style={{ transitionDelay: '.1s' }}>
          {d.statement}
        </p>
      </div>
      <div data-rv className="mt-16 grid grid-cols-1 border-t border-line md:grid-cols-3 lg:mt-24">
        {d.stats.map((s, i) => (
          <div key={s.label} className="rv pt-7 pr-6 max-md:pb-6" style={{ transitionDelay: `${i * 0.1}s` }}>
            <div className="text-[64px] leading-none tracking-[-0.05em] lg:text-[88px]">{s.value}</div>
            <div className="mt-3 text-base text-muted">{s.label}</div>
          </div>
        ))}
      </div>
    </Section>
  )
}
