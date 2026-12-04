import { Section } from '@/components/Section'
import { SplitLines } from '@/components/Split'
import { flow } from '@/content/home'

/** Alur pembelian: 5 langkah dengan garis yang tergambar. */
export function Flow() {
  return (
    <Section tone="light" className="wrap pt-24 lg:pt-40">
      <div data-rv className="flex flex-wrap items-end justify-between gap-10">
        <h2 className="mask t-h2-sm m-0">
          <SplitLines lines={flow.title} />
        </h2>
        <p className="rv m-0 max-w-[420px] text-lg leading-[1.35] text-body md:text-xl" style={{ transitionDelay: '.2s' }}>
          {flow.body}
        </p>
      </div>
      <div data-rv className="grow mt-14 lg:mt-[72px]">
        <span className="bar block h-px bg-line-strong" />
        <ol className="m-0 grid list-none grid-cols-1 p-0 sm:grid-cols-2 lg:grid-cols-5">
          {flow.items.map((a, i) => (
            <li key={a.no} className="rv pt-6 pr-6 pb-4 lg:pb-0" style={{ transitionDelay: `${0.3 + i * 0.1}s` }}>
              <span className="t-label text-muted">{a.no}</span>
              <h3 className="mt-6 mb-0 text-2xl font-normal tracking-[-0.02em] lg:mt-10">{a.title}</h3>
              <p className="mt-3 mb-0 text-base leading-[1.45] text-[#5C5F64]">{a.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
