import { Photo } from '@/components/Photo'
import { Section } from '@/components/Section'
import { SplitLines } from '@/components/Split'
import { steps } from '@/content/home'

/** Cara kami membangun: 3 baris bernomor besar dengan garis tergambar dan foto. */
export function Steps() {
  return (
    <Section tone="light" className="wrap pt-24 lg:pt-[176px]">
      <div data-rv className="flex flex-wrap items-end justify-between gap-10">
        <h2 className="mask t-h2 m-0">
          <SplitLines lines={steps.title} />
        </h2>
        <p className="rv m-0 max-w-[420px] text-lg leading-[1.35] text-body md:text-xl" style={{ transitionDelay: '.2s' }}>
          {steps.body}
        </p>
      </div>
      <div className="mt-16 lg:mt-[88px]">
        {steps.items.map((s) => (
          <div key={s.no} data-rv className="grow pb-12">
            <span className="bar block h-px bg-line-strong" />
            <div className="grid grid-cols-1 gap-8 pt-8 lg:grid-cols-2 lg:gap-10">
              <div className="mask flex flex-col justify-between gap-6 lg:min-h-[260px] lg:gap-10">
                <h3 className="m-0 text-[26px] font-normal tracking-[-0.03em] md:text-[32px]">
                  <span className="ln">
                    <span>{s.title}</span>
                  </span>
                </h3>
                <span aria-hidden="true" className="ln text-[112px] leading-[0.8] tracking-[-0.06em] text-line lg:text-[160px]">
                  <span style={{ transitionDelay: '.15s' }}>{s.no}</span>
                </span>
              </div>
              <div className="flex flex-col gap-8">
                <p className="rv m-0 max-w-[560px] text-xl leading-[1.35] md:text-[22px]" style={{ transitionDelay: '.15s' }}>
                  {s.body}
                </p>
                <Photo src={s.image} alt={s.alt} ratio="3/2" sizes="(max-width: 767px) 100vw, 360px" className="w-full max-w-[360px]" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
