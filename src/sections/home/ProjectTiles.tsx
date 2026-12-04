'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef } from 'react'
import { cn } from '@/lib/cn'
import s from './home.module.css'

export type TileItem = {
  name: string
  status: string
  href: string
  image: string
  left: string
  top: string
  width: string
  rx: number
  ry: number
  rz: number
  depth: number
  duration: string
}

/**
 * Tile proyek melayang 3D (desktop). Posisi kursor ditulis ke variabel `--mx` dan `--my` (-1 sampai 1),
 * tiap tile bergeser sesuai kedalamannya. Melayang memakai properti `translate` agar tidak bentrok dengan `transform`.
 */
export function ProjectTiles({ tiles, hint }: { tiles: TileItem[]; hint: string }) {
  const field = useRef<HTMLDivElement>(null)
  const raf = useRef(0)

  const move = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = field.current
    if (!el) return
    const { clientX, clientY } = e
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', String(((clientX - r.left) / r.width - 0.5) * 2))
      el.style.setProperty('--my', String(((clientY - r.top) / r.height - 0.5) * 2))
    })
  }
  const leave = () => {
    cancelAnimationFrame(raf.current)
    field.current?.style.setProperty('--mx', '0')
    field.current?.style.setProperty('--my', '0')
  }

  return (
    <div
      ref={field}
      data-rv
      onMouseMove={move}
      onMouseLeave={leave}
      className="rv relative mt-16 hidden h-[720px] [perspective:1400px] lg:block"
    >
      {tiles.map((t, i) => (
        <Link
          key={i}
          href={t.href}
          className={cn(s.tile, 'absolute block text-paper')}
          style={{
            left: t.left,
            top: t.top,
            width: t.width,
            animationDuration: t.duration,
            transform: `translate3d(calc(var(--mx, 0) * ${t.depth}px), calc(var(--my, 0) * ${t.depth}px), 0) rotateX(${t.rx}deg) rotateY(${t.ry}deg) rotateZ(${t.rz}deg)`,
          }}
        >
          <span className="relative block aspect-[4/3] overflow-hidden bg-dark-2">
            <Image src={t.image} alt="" fill sizes="300px" className="object-cover" />
          </span>
          <span className={cn(s.cap, 'mt-2.5 flex justify-between gap-3 text-sm')}>
            <span>{t.name}</span>
            <span className="font-mono text-xs text-dark-muted">{t.status}</span>
          </span>
        </Link>
      ))}
      <div aria-hidden="true" className="absolute right-0 bottom-0 flex items-center gap-3.5 bg-paper px-[18px] py-4 text-ink">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="currentColor" className={s.cursor}>
          <path d="M4 3l14 6-6 2-2 6z" />
        </svg>
        <span className="font-mono text-xs underline underline-offset-4">{hint}</span>
      </div>
    </div>
  )
}
