import { anchorStyle } from './anchors'
import { ClipImage } from './ClipImage'
import { Counter } from '@/components/Counter'
import { Section } from '@/components/Section'
import { kenariCopy } from '@/content/kenari'
import type { ProjectDetail } from '@/content/types'

/** 06 Progres: persentase besar dengan Counter, bar, 4 laporan bulanan. */
export function Progress({ detail }: { detail: ProjectDetail }) {
  const { overall, month, reports } = detail.progress
  return (
    <Section id="progres" tone="dark" style={anchorStyle} className="section-y mt-24 lg:mt-[176px]">
      <div className="wrap">
        <div data-rv className="grow grid items-end gap-10 lg:grid-cols-2">
          <div>
            <h2 className="rv t-label m-0 block font-normal text-dark-muted">Progres keseluruhan · {month}</h2>
            <div className="mask mt-4">
              <span className="ln text-[clamp(120px,15vw,220px)] leading-[0.85] tracking-[-0.07em]">
                <Counter value={overall} suffix="%" grouped={false} />
              </span>
            </div>
          </div>
          <div className="rv" style={{ transitionDelay: '.2s' }}>
            <p className="m-0 max-w-[460px] text-lg leading-[1.4] text-dark-soft md:text-xl">{kenariCopy.progressLead}</p>
            <div
              role="progressbar"
              aria-label="Progres pembangunan keseluruhan"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={overall}
              className="mt-7 h-0.5 bg-[#2E3034]"
            >
              <div className="bar h-0.5 bg-paper" style={{ width: `${overall}%` }} />
            </div>
          </div>
        </div>
        <ul className="mt-16 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {reports.map((r, i) => (
            <li key={r.month} data-rv>
              <ClipImage src={r.image} alt={r.title} sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw" delay={i * 0.1} className="bg-dark-2" />
              <div className="rv" style={{ transitionDelay: '.3s' }}>
                <div className="mt-4 flex justify-between text-base">
                  <span>{r.month}</span>
                  <span>{r.value}%</span>
                </div>
                <p className="mt-2.5 text-sm leading-normal text-dark-muted">{r.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
