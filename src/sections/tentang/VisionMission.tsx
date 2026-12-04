import { Section } from '@/components/Section'
import { company } from '@/content/company'

/** Visi dan empat misi di section hitam. */
export function VisionMission() {
  const { vision, mission } = company
  return (
    <Section tone="dark" className="mt-24 py-24 lg:mt-40 lg:py-40">
      <div data-rv className="wrap grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="rv t-label m-0 block font-normal text-dark-muted">{vision.label}</h2>
          <p className="rv mt-7 text-[28px] leading-[1.12] tracking-[-0.035em] md:text-[clamp(32px,3.4vw,48px)]" style={{ transitionDelay: '.1s' }}>
            {vision.text}
          </p>
        </div>
        <div>
          <h2 className="rv t-label m-0 block font-normal text-dark-muted" style={{ transitionDelay: '.15s' }}>
            {mission.label}
          </h2>
          <ol className="mt-7 list-none p-0">
            {mission.items.map((t, i) => (
              <li
                key={i}
                className="rv grid grid-cols-[44px_1fr] gap-4 border-t border-dark-2 py-5 text-lg leading-[1.4] md:grid-cols-[56px_1fr] md:text-xl"
                style={{ transitionDelay: `${0.2 + i * 0.08}s` }}
              >
                <span className="t-label pt-1.5 text-dark-muted">{`0${i + 1}`}</span>
                <span>{t}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}
