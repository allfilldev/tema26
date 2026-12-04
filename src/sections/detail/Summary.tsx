import { anchorStyle } from './anchors'
import { Section } from '@/components/Section'
import type { ProjectDetail } from '@/content/types'

/** 01 Ringkasan: pernyataan dan 8 fakta. */
export function Summary({ detail }: { detail: ProjectDetail }) {
  return (
    <Section id="ringkasan" tone="light" style={anchorStyle} className="wrap pt-24 lg:pt-36">
      <div data-rv>
        <h2 className="rv t-label m-0 block font-normal text-muted">01 · Ringkasan</h2>
        <p className="rv t-statement mt-7 max-w-[1180px]" style={{ transitionDelay: '.1s' }}>
          {detail.summary}
        </p>
      </div>
      <dl data-rv className="mt-16 grid grid-cols-1 border-t border-line md:grid-cols-2 lg:mt-[88px] lg:grid-cols-4">
        {detail.facts.map((f, i) => (
          <div key={f.label} className="rv border-b border-line py-6 pr-6" style={{ transitionDelay: `${i * 0.05}s` }}>
            <dt className="text-[13px] text-muted">{f.label}</dt>
            <dd className="mt-2 text-2xl tracking-[-0.03em] md:text-[28px]">{f.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
