import { Button } from '@/components/Button'
import { Photo } from '@/components/Photo'
import { Section } from '@/components/Section'
import { SplitLines } from '@/components/Split'
import { completedProjects } from '@/content/projects'

/** Section hitam "Sudah dihuni". Id section dan tiap item dipakai tautan Footer dan pin peta. */
export function CompletedSection() {
  return (
    <Section id="selesai" tone="dark" className="mt-24 py-24 lg:mt-44 lg:py-40">
      <div className="wrap">
        <div data-rv className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <h2 className="mask t-h2 m-0">
            <SplitLines lines={['Sudah', 'dihuni']} />
          </h2>
          <p className="rv m-0 max-w-[420px] text-lg leading-[1.4] text-dark-soft md:text-xl" style={{ transitionDelay: '.2s' }}>
            Dua kawasan pertama kami sudah terjual habis dan kini dikelola bersama warganya.
          </p>
        </div>
        <div className="mt-16 lg:mt-[88px]">
          {completedProjects.map((p) => {
            const c = p.completed!
            return (
              <article key={p.slug} id={p.slug} data-rv className="grow pb-12">
                <span aria-hidden="true" className="bar block h-px bg-dark-3" />
                <div className="grid grid-cols-1 items-start gap-8 pt-8 lg:grid-cols-2 lg:gap-10">
                  <Photo src={c.image} alt={`Lingkungan ${p.name} yang sudah dihuni warga`} sizes="(max-width: 1023px) 100vw, 50vw" ratio="16/10" />
                  <div className="rv" style={{ transitionDelay: '.2s' }}>
                    <span className="t-label text-dark-muted">{c.years}</span>
                    <h3 className="mt-4 text-[36px] leading-none font-normal tracking-[-0.04em] md:text-[44px]">{p.name}</h3>
                    <p className="mt-3 text-[17px] text-dark-muted">{p.location}</p>
                    <p className="mt-6 max-w-[520px] text-[17px] leading-[1.45] text-dark-body md:text-lg">{c.description}</p>
                    <dl className="mt-7 grid grid-cols-3 gap-4 border-t border-dark-2 pt-4 text-[15px]">
                      <div>
                        <dt className="text-[13px] text-dark-muted">Unit</dt>
                        <dd className="mt-1">{c.units}</dd>
                      </div>
                      <div>
                        <dt className="text-[13px] text-dark-muted">Tipe</dt>
                        <dd className="mt-1">{p.type}</dd>
                      </div>
                      <div>
                        <dt className="text-[13px] text-dark-muted">Status</dt>
                        <dd className="mt-1">{p.status}</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
        <div data-rv className="rv">
          <Button href="/#testimoni" variant="outline-light" size="lg">
            Baca kata penghuni
          </Button>
        </div>
      </div>
    </Section>
  )
}
