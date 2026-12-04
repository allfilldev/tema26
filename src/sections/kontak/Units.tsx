import { Section } from '@/components/Section'
import { Button } from '@/components/Button'
import { sampleUnits as d } from '@/content/contact'
import { SectionHead } from '@/sections/kemitraan/SectionHead'

/** Unit contoh per proyek, section hitam. */
export function KontakUnits() {
  return (
    <Section tone="dark" className="section-y mt-24 lg:mt-44">
      <div className="wrap">
        <SectionHead heading={d.heading} lead={d.lead} tone="dark" />
        <div className="mt-16 lg:mt-20">
          {d.items.map((u) => (
            <div key={u.name} data-rv className="grow">
              <span className="bar block h-px bg-dark-3" />
              <div
                className="rv grid grid-cols-1 items-start gap-6 pt-8 pb-10 md:grid-cols-2 md:gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)_auto]"
                style={{ transitionDelay: '.15s' }}
              >
                <div>
                  <h3 className="m-0 text-[28px] font-normal tracking-[-0.03em] md:text-[32px]">{u.name}</h3>
                  <p className="m-0 mt-2 text-base text-dark-muted">{u.location}</p>
                </div>
                <div>
                  <div className="text-[13px] text-dark-muted">{d.whatLabel}</div>
                  <div className="mt-1.5 text-[17px] leading-[1.45]">{u.what}</div>
                </div>
                <div>
                  <div className="text-[13px] text-dark-muted">{d.timeLabel}</div>
                  <div className="mt-1.5 text-[17px] leading-[1.45]">{u.time}</div>
                </div>
                <Button href={u.href} variant="outline-light" className="self-start whitespace-nowrap" ariaLabel={`${u.cta} ${u.name}`}>
                  {u.cta}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
