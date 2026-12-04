'use client'

import { useEffect, useRef, useState } from 'react'
import { ANCHOR_OFFSET } from './anchors'
import { cn } from '@/lib/cn'

type SubnavProps = { items: readonly { id: string; label: string }[] }

/**
 * Subnav bagian halaman yang menempel di bawah Header (PRD 8).
 * `aria-current` mengikuti section yang sedang dibaca (IntersectionObserver).
 * Mobile: geser horizontal, tautan aktif digeser ke tengah.
 */
export function StickySubnav({ items }: SubnavProps) {
  const [active, setActive] = useState<string | null>(null)
  const scroller = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const els = items.map((it) => document.getElementById(it.id)).filter((el): el is HTMLElement => !!el)
    if (!els.length || !('IntersectionObserver' in window)) return
    const visible = new Map<string, boolean>()
    // Pita pengamatan tepat di bawah subnav sampai 55% tinggi layar.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting)
        const current = items.find((it) => visible.get(it.id))
        setActive(current ? current.id : null)
      },
      { rootMargin: `-${ANCHOR_OFFSET}px 0px -45% 0px`, threshold: 0 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [items])

  // Geser tautan aktif ke tengah bilah (mobile).
  useEffect(() => {
    const box = scroller.current
    if (!box || !active) return
    const link = box.querySelector<HTMLElement>(`a[href="#${active}"]`)
    if (!link) return
    const left = link.offsetLeft - (box.clientWidth - link.offsetWidth) / 2
    box.scrollTo({ left: Math.max(0, left), behavior: 'smooth' })
  }, [active])

  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    e.preventDefault()
    if (window.__lenis) window.__lenis.scrollTo(el) // Lenis membaca scroll-margin-top section
    else el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    history.replaceState(null, '', `#${id}`)
    // Pindahkan fokus ke section agar pengguna keyboard ikut berpindah.
    el.setAttribute('tabindex', '-1')
    el.style.outline = 'none'
    el.focus({ preventScroll: true })
  }

  return (
    <nav
      aria-label="Bagian halaman"
      data-tone="light"
      className="sticky top-[76px] z-20 border-b border-line bg-white/92 backdrop-blur-md md:top-[88px]"
    >
      <div ref={scroller} className="no-scrollbar wrap flex gap-7 overflow-x-auto text-[15px] whitespace-nowrap md:gap-8">
        {items.map((it, i) => (
          <a
            key={it.id}
            href={`#${it.id}`}
            onClick={(e) => go(e, it.id)}
            aria-current={active === it.id ? 'location' : undefined}
            className="flex min-h-11 shrink-0 items-center py-4 md:py-5"
          >
            <span className={cn('nl pb-0.5', active === it.id && 'act')}>
              <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span> {it.label}
            </span>
          </a>
        ))}
      </div>
    </nav>
  )
}
