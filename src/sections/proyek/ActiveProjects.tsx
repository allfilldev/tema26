'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { flushSync } from 'react-dom'
import { Button } from '@/components/Button'
import { FilterTabs } from '@/components/FilterTabs'
import { Photo } from '@/components/Photo'
import { cn } from '@/lib/cn'

export type ActiveCard = {
  slug: string
  name: string
  location: string
  status: string
  stock?: string
  type: string
  size: string
  price: string
  description: string
  image: string
  cta: { label: string; href: string }
}

const filters = ['Semua', 'Sedang dibangun', 'Siap huni', 'Segera hadir'] as const
type Filter = (typeof filters)[number]

/** Tautan gambar kartu: eksternal (WhatsApp) dibuka di tab baru. */
function CardLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  const common = { className, tabIndex: -1, 'aria-hidden': true as const }
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...common}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} {...common}>
      {children}
    </Link>
  )
}

/** Daftar proyek yang sedang dipasarkan dengan filter status. Judul section dikirim sebagai children. */
export function ActiveProjects({ items, children }: { items: ActiveCard[]; children: React.ReactNode }) {
  const [filter, setFilter] = useState<Filter>('Semua')
  const shown = useMemo(() => items.filter((p) => filter === 'Semua' || p.status === filter), [items, filter])

  // Klik pin peta atau tautan #slug ke kartu yang sedang tersaring: kembalikan filter ke Semua dulu
  // (fase capture, sebelum browser atau Lenis menggulir) agar target ada di DOM.
  useEffect(() => {
    const slugs = new Set(items.map((p) => p.slug))
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href*="#"]')
      if (!(a instanceof HTMLAnchorElement) || a.pathname !== window.location.pathname) return
      const id = decodeURIComponent(a.hash.slice(1))
      if (!slugs.has(id) || document.getElementById(id)) return
      flushSync(() => setFilter('Semua'))
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [items])

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-8">
        {children}
        <div data-rv className="rv">
          <FilterTabs options={filters} value={filter} onChange={setFilter} label="Saring proyek berdasarkan status" />
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {`${shown.length} proyek ditampilkan`}
      </p>
      <div className="mt-12 grid grid-cols-1 items-start gap-x-10 gap-y-16 lg:mt-16 lg:grid-cols-2 lg:gap-y-[72px]">
        {shown.map((p, i) => (
          <article key={p.slug} id={p.slug} data-rv className={cn('hz', i % 2 === 1 && 'lg:mt-[140px]')}>
            <CardLink href={p.cta.href} className="relative block">
              <Photo src={p.image} sizes="(max-width: 1023px) 100vw, 50vw" ratio="4/3" />
              <span className="absolute top-4 left-4 bg-paper px-2.5 py-2 font-mono text-xs md:top-5 md:left-5">{p.status}</span>
              {p.stock && (
                <span className="absolute top-4 right-4 bg-ink px-2.5 py-2 font-mono text-xs text-paper md:top-5 md:right-5">{p.stock}</span>
              )}
            </CardLink>
            <div className="rv" style={{ transitionDelay: '.25s' }}>
              <div className="mt-6 flex flex-wrap items-start justify-between gap-6">
                <div>
                  <h3 className="m-0 text-[26px] font-normal tracking-[-0.03em] md:text-[30px]">{p.name}</h3>
                  <p className="mt-2 text-base text-muted">{p.location}</p>
                </div>
                <Button href={p.cta.href} ariaLabel={`${p.cta.label}, ${p.name}`}>
                  {p.cta.label}
                </Button>
              </div>
              <p className="mt-4 max-w-[560px] text-[17px] leading-[1.45] text-body">{p.description}</p>
              <dl className="mt-5 grid grid-cols-3 gap-4 border-t border-line pt-4 text-[15px]">
                <div>
                  <dt className="text-[13px] text-muted">Tipe</dt>
                  <dd className="mt-1">{p.type}</dd>
                </div>
                <div>
                  <dt className="text-[13px] text-muted">Luas</dt>
                  <dd className="mt-1">{p.size}</dd>
                </div>
                <div>
                  <dt className="text-[13px] text-muted">Harga</dt>
                  <dd className="mt-1">{p.price}</dd>
                </div>
              </dl>
            </div>
          </article>
        ))}
        {shown.length === 0 && <p className="text-lg text-muted">Belum ada proyek dengan status ini.</p>}
      </div>
    </>
  )
}
