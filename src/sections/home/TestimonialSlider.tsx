'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { ArrowIcon, PauseIcon } from '@/components/Icons'
import type { Testimonial } from '@/content/types'
import { cn } from '@/lib/cn'

const DURATION = 8

/**
 * Testimoni berganti tiap 8 detik dengan segmen progres, tombol sebelumnya, berikutnya, dan jeda.
 * Berhenti saat fokus di dalam atau tab tidak aktif, bisa di-swipe. Reduced motion: tidak berganti otomatis.
 */
export function TestimonialSlider({ items, label }: { items: Testimonial[]; label: string }) {
  const n = items.length
  const [idx, setIdx] = useState(0)
  const [cycle, setCycle] = useState(0)
  const [reduced, setReduced] = useState(false)
  const [paused, setPaused] = useState(false)
  const [focusIn, setFocusIn] = useState(false)
  const [hidden, setHidden] = useState(false)
  const touch = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    const onVis = () => setHidden(document.visibilityState !== 'visible')
    onVis()
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  const go = (to: number) => {
    setIdx((to + n) % n)
    setCycle((c) => c + 1)
  }
  const running = !reduced && !paused && !focusIn && !hidden

  return (
    <div
      data-rv
      role="region"
      aria-roledescription="carousel"
      aria-label="Testimoni penghuni"
      onFocus={() => setFocusIn(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocusIn(false)
      }}
      onTouchStart={(e) => {
        const t = e.touches[0]
        touch.current = { x: t.clientX, y: t.clientY }
      }}
      onTouchEnd={(e) => {
        const start = touch.current
        touch.current = null
        if (!start) return
        const t = e.changedTouches[0]
        const dx = t.clientX - start.x
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(t.clientY - start.y)) go(idx + (dx < 0 ? 1 : -1))
      }}
      className="mx-auto grid max-w-[1360px] grid-cols-1 items-end gap-12 lg:grid-cols-2 lg:gap-16"
    >
      <div>
        <div className="clip relative aspect-[4/3] bg-dark-2">
          <div className="zm absolute inset-0 grid">
            {items.map((q, i) => (
              <div key={q.name} className={cn('fx relative [grid-area:1/1]', i === idx && 'on')}>
                <Image src={q.image} alt="" fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
        <div aria-hidden="true" className="mt-5 grid grid-cols-3 gap-2">
          {items.map((q, i) => (
            <span key={q.name} className="block h-0.5 overflow-hidden bg-dark-3">
              <span
                key={i === idx ? `on-${cycle}` : 'off'}
                className="sg bg-paper"
                style={
                  i === idx && !reduced
                    ? { transform: 'scaleX(0)', animation: `seg ${DURATION}s linear forwards`, animationPlayState: running ? 'running' : 'paused' }
                    : { transform: i <= idx ? 'scaleX(1)' : 'scaleX(0)' }
                }
                onAnimationEnd={i === idx ? () => go(idx + 1) : undefined}
              />
            </span>
          ))}
        </div>
      </div>

      <div className="rv" style={{ transitionDelay: '.3s' }}>
        <span className="t-label text-dark-muted">{label}</span>
        <div className="mt-8 grid">
          {items.map((q, i) => (
            <figure key={q.name} aria-hidden={i !== idx} className={cn('fx m-0 [grid-area:1/1]', i === idx && 'on')}>
              <blockquote className="m-0 text-[clamp(26px,3vw,40px)] leading-[1.15] tracking-[-0.03em]">
                <p className="m-0">{q.text}</p>
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-4">
                <span className="relative size-14 shrink-0 overflow-hidden bg-dark-2">
                  <Image src={q.avatar} alt="" fill sizes="56px" className="object-cover" />
                </span>
                <span>
                  <span className="block text-[17px]">{q.name}</span>
                  <span className="mt-1 block text-sm text-dark-muted">{q.project}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10 flex gap-2">
          <button
            type="button"
            onClick={() => go(idx - 1)}
            aria-label="Testimoni sebelumnya"
            className="btn flex size-12 cursor-pointer items-center justify-center border border-dark-3 bg-transparent text-paper transition-colors hover:border-paper"
          >
            <ArrowIcon className="rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => go(idx + 1)}
            aria-label="Testimoni berikutnya"
            className="btn flex size-12 cursor-pointer items-center justify-center border border-dark-3 bg-transparent text-paper transition-colors hover:border-paper"
          >
            <ArrowIcon />
          </button>
          {!reduced && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Putar testimoni' : 'Jeda testimoni'}
              className="flex size-12 cursor-pointer items-center justify-center border border-dark-3 bg-transparent text-paper transition-colors hover:border-paper"
            >
              <PauseIcon paused={paused} />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
