'use client'

import { useMemo, useRef, useState } from 'react'
import { ArrowIcon } from '@/components/Icons'
import type { Lot, LotStatus } from '@/content/types'
import { cn } from '@/lib/cn'
import { waLink } from '@/lib/wa'

type SiteplanProps = {
  blocks: { name: string; lots: Lot[] }[]
  /** Harga mulai per nama tipe. */
  prices: Record<string, string>
  projectName: string
  defaultLot?: string
}

/** Isi dan garis tepi per status, supaya tidak hanya dibedakan warna (WCAG 1.4.1). */
const lotStyle: Record<LotStatus, string> = {
  Tersedia: 'border-ink bg-paper',
  Dipesan:
    'border-muted bg-booked bg-[repeating-linear-gradient(135deg,transparent_0_3px,rgb(10_10_10/.32)_3px_4px)]',
  Terjual: 'border-ink bg-ink',
}

/**
 * Siteplan 120 kavling: pilih kavling, panel info, CTA WhatsApp sesuai status (PRD 8).
 * Desktop 20 kolom per blok, mobile 10 kolom dengan panel di bawah grid.
 * Keyboard: satu tab stop, panah memindah fokus antarkavling (roving tabindex).
 */
export function Siteplan({ blocks, prices, projectName, defaultLot = 'A-04' }: SiteplanProps) {
  const lots = useMemo(() => blocks.flatMap((b) => b.lots), [blocks])
  const [selected, setSelected] = useState(defaultLot)
  const [focusIdx, setFocusIdx] = useState(() => Math.max(0, lots.findIndex((l) => l.code === defaultLot)))
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const counts = useMemo(() => {
    const c: Record<LotStatus, number> = { Tersedia: 0, Dipesan: 0, Terjual: 0 }
    for (const l of lots) c[l.status]++
    return c
  }, [lots])

  const sel = lots.find((l) => l.code === selected) ?? lots[0]

  const moveFocus = (i: number) => {
    const n = Math.min(lots.length - 1, Math.max(0, i))
    setFocusIdx(n)
    refs.current[n]?.focus()
  }

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const cols = window.matchMedia('(min-width: 768px)').matches ? 20 : 10
    const map: Record<string, number> = {
      ArrowRight: i + 1,
      ArrowLeft: i - 1,
      ArrowDown: i + cols,
      ArrowUp: i - cols,
      Home: 0,
      End: lots.length - 1,
    }
    if (!(e.key in map)) return
    e.preventDefault()
    moveFocus(map[e.key])
  }

  // Kavling terjual: arahkan fokus ke kavling tersedia pertama.
  const pickAnother = () => {
    const i = lots.findIndex((l) => l.status === 'Tersedia')
    if (i >= 0) moveFocus(i)
  }

  const canBuy = sel.status === 'Tersedia'
  const ctaLabel = canBuy ? 'Kunci kavling ini' : sel.status === 'Dipesan' ? 'Masuk daftar tunggu' : 'Pilih kavling lain'
  const ctaHref = canBuy
    ? waLink(`Halo Graha, saya ingin mengunci kavling ${sel.code} (${sel.type}) di ${projectName}.`)
    : sel.status === 'Dipesan'
      ? waLink(`Halo Graha, saya ingin masuk daftar tunggu kavling ${sel.code} di ${projectName}.`)
      : null
  const ctaCls = cn(
    'btn mt-7 flex min-h-11 w-full cursor-pointer items-center justify-between px-[18px] py-4 text-left text-[15px] text-paper',
    canBuy ? 'bg-ink' : 'bg-[#5C5F64]',
  )

  // Indeks global kavling pertama tiap blok.
  const starts = blocks.map((_, bi) => blocks.slice(0, bi).reduce((n, b) => n + b.lots.length, 0))
  return (
    <div className="mt-12 grid items-start gap-8 lg:mt-16 xl:grid-cols-[minmax(0,1fr)_380px] xl:gap-10">
      <div data-rv className="kvs flex flex-col gap-6 bg-surface p-3 md:gap-7 md:p-6 xl:p-8">
        <p id="siteplan-hint" className="sr-only">
          Gunakan tombol panah untuk berpindah antarkavling, lalu Enter atau Spasi untuk memilih.
        </p>
        {blocks.map((b, bi) => (
          <div
            key={b.name}
            role="group"
            aria-label={`Blok ${b.name}`}
            className="grid gap-2 xl:grid-cols-[72px_1fr] xl:items-center xl:gap-4"
          >
            <span aria-hidden="true" className="t-label text-muted">
              Blok {b.name}
            </span>
            <div className="grid grid-cols-10 md:grid-cols-20">
              {b.lots.map((l, li) => {
                const i = starts[bi] + li
                const on = l.code === selected
                return (
                  <button
                    key={l.code}
                    ref={(el) => {
                      refs.current[i] = el
                    }}
                    type="button"
                    aria-label={`Kavling ${l.code}, ${l.type}, ${l.status}`}
                    aria-pressed={on}
                    aria-describedby={i === focusIdx ? 'siteplan-hint' : undefined}
                    title={`${l.code} · ${l.type} · ${l.status}`}
                    tabIndex={i === focusIdx ? 0 : -1}
                    onClick={() => {
                      setSelected(l.code)
                      setFocusIdx(i)
                    }}
                    onKeyDown={(e) => onKey(e, i)}
                    className="group block aspect-square cursor-pointer p-[2px] md:p-[3px]"
                  >
                    <span
                      className={cn(
                        'kv block h-full w-full border',
                        lotStyle[l.status],
                        on ? 'outline-2 outline-offset-1 outline-ink' : 'group-hover:outline group-hover:outline-offset-1 group-hover:outline-muted',
                      )}
                      style={{ transitionDelay: `${(i * 0.008).toFixed(3)}s` }}
                    />
                  </button>
                )
              })}
            </div>
          </div>
        ))}
        <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 text-[13px] text-body xl:pl-[88px]">
          {(Object.keys(counts) as LotStatus[]).map((s) => (
            <li key={s} className="inline-flex items-center gap-2">
              <span aria-hidden="true" className={cn('block size-3 border', lotStyle[s])} />
              {s} {counts[s]}
            </li>
          ))}
        </ul>
      </div>

      <aside data-rv aria-labelledby="kavling-dipilih" className="rv border border-line p-6 md:p-8" style={{ transitionDelay: '.3s' }}>
        <span id="kavling-dipilih" className="t-label text-muted">
          Kavling dipilih
        </span>
        <div aria-live="polite" aria-atomic="true">
          <div className="mt-4 text-5xl leading-none tracking-[-0.05em] md:text-[64px]">{sel.code}</div>
          <dl className="mt-6 grid gap-3.5 text-base">
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Tipe</dt>
              <dd className="m-0">{sel.type}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Status</dt>
              <dd className="m-0">{sel.status}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Harga mulai</dt>
              <dd className="m-0">{sel.status === 'Terjual' ? 'Terjual' : (prices[sel.type] ?? '-')}</dd>
            </div>
          </dl>
        </div>
        {ctaHref ? (
          <a href={ctaHref} target="_blank" rel="noopener noreferrer" className={ctaCls}>
            {ctaLabel} <ArrowIcon />
          </a>
        ) : (
          <button type="button" onClick={pickAnother} className={ctaCls}>
            {ctaLabel} <ArrowIcon />
          </button>
        )}
      </aside>
    </div>
  )
}
