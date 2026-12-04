import { Counter } from '@/components/Counter'
import { Section } from '@/components/Section'
import { company, type CompanyStat } from '@/content/company'

/** Profil singkat dan empat angka perusahaan. */
export function ProfileSection() {
  const { profile } = company
  const stats: CompanyStat[] = company.stats
  return (
    <Section tone="light" className="wrap pt-24 lg:pt-36">
      <div data-rv>
        <h2 className="rv t-label m-0 block font-normal text-muted">{profile.label}</h2>
        <p className="rv t-statement mt-7 max-w-[1180px]" style={{ transitionDelay: '.1s' }}>
          {profile.statement}
        </p>
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10 lg:mt-[72px]">
          {profile.paragraphs.map((t, i) => (
            <p key={i} className="rv m-0 text-lg leading-[1.45] text-body md:text-xl" style={{ transitionDelay: `${0.2 + i * 0.1}s` }}>
              {t}
            </p>
          ))}
        </div>
      </div>
      <dl data-rv className="mt-20 grid grid-cols-2 border-t border-line lg:mt-28 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className="rv flex flex-col-reverse pt-7 pr-6" style={{ transitionDelay: `${i * 0.1}s` }}>
            <dt className="mt-3 text-[15px] text-muted md:text-base">{s.label}</dt>
            <dd className="m-0 text-[56px] leading-none tracking-[-0.05em] md:text-[72px] lg:text-[88px]">
              <Counter value={s.value} suffix={s.suffix} grouped={s.grouped ?? true} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
