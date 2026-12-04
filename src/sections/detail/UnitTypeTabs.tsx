'use client'

import Image from 'next/image'
import { useId, useRef, useState } from 'react'
import { Button } from '@/components/Button'
import { Photo } from '@/components/Photo'
import { SplitLines } from '@/components/Split'
import { cn } from '@/lib/cn'

export type UnitTab = {
  name: string
  priceLabel: string
  stock: string
  specs: { label: string; value: string }[]
  image: string
  plans: [string, string]
  monthly: string
  assumption: string
  wa: string
}

/** Tab tipe unit (tablist, tab, tabpanel) dengan panah kiri/kanan, Home, End. Panel berganti dengan fade. */
export function UnitTypeTabs({ tabs }: { tabs: UnitTab[] }) {
  const [active, setActive] = useState(0)
  const base = useId()
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const select = (i: number) => {
    const n = (i + tabs.length) % tabs.length
    setActive(n)
    refs.current[n]?.focus()
  }
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const map: Record<string, number> = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }
    if (!(e.key in map)) return
    e.preventDefault()
    select(map[e.key])
  }

  return (
    <>
      <div data-rv className="flex flex-wrap items-end justify-between gap-8 lg:gap-10">
        <h2 className="mask t-h2 m-0">
          <SplitLines lines={['Tipe unit']} />
        </h2>
        <div role="tablist" aria-label="Pilih tipe unit" className="rv flex flex-wrap gap-2" style={{ transitionDelay: '.2s' }}>
          {tabs.map((t, i) => {
            const on = i === active
            return (
              <button
                key={t.name}
                ref={(el) => {
                  refs.current[i] = el
                }}
                id={`${base}-tab${i}`}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls={`${base}-panel${i}`}
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKey(e, i)}
                className={cn(
                  'min-h-11 cursor-pointer border px-[18px] py-3 text-[15px] transition-colors duration-300',
                  on ? 'border-ink bg-ink text-paper' : 'border-line-strong bg-paper text-ink hover:border-ink',
                )}
              >
                {t.name}
              </button>
            )
          })}
        </div>
      </div>

      <div data-rv className="mt-12 grid lg:mt-14">
        {tabs.map((t, i) => {
          const on = i === active
          return (
            <div
              key={t.name}
              id={`${base}-panel${i}`}
              role="tabpanel"
              aria-labelledby={`${base}-tab${i}`}
              tabIndex={on ? 0 : -1}
              inert={!on}
              className={cn('fx col-start-1 row-start-1 grid items-start gap-8 lg:grid-cols-2 lg:gap-10', on && 'on')}
            >
              <Photo
                src={t.image}
                alt={`Render ${t.name} tampak depan`}
                sizes="(max-width: 1023px) 100vw, 50vw"
                ratio="4/3"
              />
              <div className="rv" style={{ transitionDelay: '.2s' }}>
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h3 className="m-0 text-[32px] font-normal tracking-[-0.04em] md:text-[40px]">{t.name}</h3>
                  <span className="t-label text-muted">{t.stock}</span>
                </div>
                <dl className="mt-6 grid grid-cols-2 border-t border-line md:grid-cols-4">
                  {t.specs.map((s) => (
                    <div key={s.label} className="border-b border-line py-4 pr-3">
                      <dt className="text-[13px] text-muted">{s.label}</dt>
                      <dd className="mt-1.5 text-lg">{s.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-7 grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 min-[480px]:gap-4">
                  <div>
                    <div className="text-[13px] text-muted">Harga mulai</div>
                    <div className="mt-1.5 text-[32px] tracking-[-0.04em] md:text-4xl">{t.priceLabel}</div>
                  </div>
                  <div>
                    <div className="text-[13px] text-muted">Estimasi cicilan</div>
                    <div className="mt-1.5 text-[32px] tracking-[-0.04em] md:text-4xl">{t.monthly}</div>
                    <div className="mt-1 text-xs text-muted">{t.assumption}</div>
                  </div>
                </div>
                <div className="mt-7 grid grid-cols-2 gap-3">
                  {t.plans.map((src, k) => (
                    <div key={src} className="bg-surface">
                      <Image
                        src={src}
                        alt={`Denah lantai ${k + 1} ${t.name}`}
                        width={400}
                        height={400}
                        unoptimized
                        className="block aspect-square h-auto w-full"
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-7 flex flex-wrap gap-2.5">
                  <Button href={t.wa} variant="dark">
                    Tanya {t.name}
                  </Button>
                  <Button href="#siteplan" variant="outline" icon="none">
                    Lihat kavling tersedia
                  </Button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}
