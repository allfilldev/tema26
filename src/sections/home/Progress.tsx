import { Button } from '@/components/Button'
import { Counter } from '@/components/Counter'
import { Photo } from '@/components/Photo'
import { Section } from '@/components/Section'
import { SplitLines } from '@/components/Split'
import { progress } from '@/content/home'

/** Progres pembangunan: section hitam, foto, bar 62%, daftar pekerjaan. */
export function Progress() {
  return (
    <Section tone="dark" className="section-y">
      <div className="wrap">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div data-rv>
            <span className="rv t-label block text-dark-muted">{progress.label}</span>
            <h2 className="mask t-h2-sm mt-6 mb-0">
              <SplitLines lines={progress.title} />
            </h2>
            <p className="rv mt-8 mb-0 max-w-[460px] text-lg leading-[1.4] text-dark-soft md:text-xl" style={{ transitionDelay: '.2s' }}>
              {progress.body}
            </p>
            <div className="rv mt-10" style={{ transitionDelay: '.3s' }}>
              <Button href={progress.cta.href} variant="outline-light" size="lg">
                {progress.cta.label}
              </Button>
            </div>
          </div>
          <div data-rv className="grow">
            <Photo src={progress.image} alt={progress.alt} ratio="16/10" sizes="(max-width: 1023px) 100vw, 50vw" />
            <div className="rv" style={{ transitionDelay: '.3s' }}>
              <div className="mt-6 flex flex-wrap justify-between gap-x-6 gap-y-1 text-lg">
                <span>{progress.project}</span>
                <span className="text-dark-muted">{progress.month}</span>
              </div>
              <div className="mt-4 h-0.5 bg-[#2E3034]">
                <div className="bar h-0.5 bg-paper" style={{ width: `${progress.overall}%` }} />
              </div>
              <div className="mt-2.5 flex justify-between text-sm text-dark-muted">
                <span>Progres keseluruhan</span>
                <Counter value={progress.overall} suffix="%" className="text-paper" />
              </div>
              <ul className="mt-8 mb-0 list-none p-0 text-base">
                {progress.items.map((it) => (
                  <li key={it.name} className="flex justify-between gap-6 border-t border-dark-2 py-3.5">
                    <span>{it.name}</span>
                    <span className="text-dark-muted">{it.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
