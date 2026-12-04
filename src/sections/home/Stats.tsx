import { Counter } from '@/components/Counter'
import { Section } from '@/components/Section'
import { stats } from '@/content/home'

/** Angka: 2012, 5, 1.200+, 40 ha. */
export function Stats() {
  return (
    <Section tone="light" className="wrap pt-24 lg:pt-[120px]">
      <div data-rv className="grid grid-cols-1 border-t border-line sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className="rv pt-7 pr-6 pb-4 sm:pb-0" style={{ transitionDelay: `${i * 0.1}s` }}>
            <div className="text-[64px] leading-none tracking-[-0.05em] lg:text-[88px]">
              {'static' in s ? s.value : <Counter value={s.value} suffix={'suffix' in s ? s.suffix : ''} />}
            </div>
            <div className="mt-3 text-base text-muted">{s.label}</div>
          </div>
        ))}
      </div>
    </Section>
  )
}
