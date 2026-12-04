import { anchorStyle } from './anchors'
import { Section } from '@/components/Section'
import { kenariCopy } from '@/content/kenari'
import type { ProjectDetail } from '@/content/types'

/** 08 Legalitas: dokumen proyek dan tombol unduh brosur PDF. */
export function Legal({ detail }: { detail: ProjectDetail }) {
  return (
    <Section id="legalitas" tone="light" style={anchorStyle} className="wrap pt-24 lg:pt-[176px]">
      <div data-rv className="grow">
        <span aria-hidden="true" className="bar block h-px bg-ink" />
        <div className="grid gap-10 pt-7 lg:grid-cols-2">
          <div className="rv">
            <h2 className="t-label m-0 font-normal text-muted">Legalitas proyek</h2>
            <p className="mt-5 max-w-[460px] text-[22px] leading-[1.3] tracking-[-0.02em] md:text-2xl">{kenariCopy.legalStatement}</p>
            <a
              href={detail.brochure}
              download
              className="btn mt-8 inline-flex min-h-11 items-center gap-10 bg-ink px-[18px] py-4 text-[15px] text-paper"
            >
              Unduh brosur (PDF)
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false">
                <path d="M8 2v10M4 8l4 4 4-4M3 14h10" />
              </svg>
            </a>
          </div>
          <ul className="m-0 list-none p-0 text-[17px]">
            {detail.documents.map((d, i) => (
              <li
                key={d.name}
                className="rv flex justify-between gap-6 border-b border-line py-[18px]"
                style={{ transitionDelay: `${0.1 + i * 0.06}s` }}
              >
                <span>{d.name}</span>
                <span className="text-right text-muted">{d.status}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
