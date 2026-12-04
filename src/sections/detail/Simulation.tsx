import { anchorStyle } from './anchors'
import { KprSimulator } from './KprSimulator'
import { Section } from '@/components/Section'
import { SplitLines } from '@/components/Split'
import { kenariCopy } from '@/content/kenari'
import type { ProjectDetail } from '@/content/types'

/** 07 Simulasi cicilan: cara bayar dan panel simulasi KPR. */
export function Simulation({ detail }: { detail: ProjectDetail }) {
  return (
    <Section id="simulasi" tone="light" style={anchorStyle} className="wrap pt-24 lg:pt-[176px]">
      <div data-rv className="grid items-start gap-14 lg:grid-cols-2">
        <div>
          <h2 className="mask t-h2 m-0">
            <SplitLines lines={['Simulasi', 'cicilan']} />
          </h2>
          <p className="rv mt-8 max-w-[460px] text-lg leading-[1.4] text-body md:text-xl" style={{ transitionDelay: '.2s' }}>
            {kenariCopy.simulationLead}
          </p>
          <dl className="rv mt-12 border-t border-line" style={{ transitionDelay: '.3s' }}>
            {detail.payment.map((p) => (
              <div key={p.name} className="grid gap-2 border-b border-line py-[18px] md:grid-cols-[1fr_1.4fr] md:gap-6">
                <dt className="text-lg">{p.name}</dt>
                <dd className="m-0 text-base leading-[1.45] text-[#5C5F64]">{p.body}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="rv" style={{ transitionDelay: '.2s' }}>
          <KprSimulator
            types={detail.unitTypes.map((t) => ({ name: t.name, price: t.price }))}
            dpOptions={kenariCopy.dpOptions}
            tenorOptions={kenariCopy.tenorOptions}
            note={kenariCopy.simulationNote}
            defaultDp={kenariCopy.cardDp}
            defaultTenor={kenariCopy.cardTenor}
          />
        </div>
      </div>
    </Section>
  )
}
