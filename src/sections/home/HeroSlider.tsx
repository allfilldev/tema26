'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowIcon, PauseIcon } from '@/components/Icons'
import { Section } from '@/components/Section'
import type { HeroSlide } from '@/content/home'
import { cn } from '@/lib/cn'
import s from './home.module.css'

const DURATION = 6

/**
 * Hero Beranda: 4 slide, 6 detik per slide (PRD 4, 8).
 * Pergantian slide dipicu akhir animasi segmen progres, jadi jeda cukup dengan `animation-play-state`.
 * Berhenti saat dijeda, saat fokus ada di dalam, dan saat tab tidak aktif. Reduced motion: tidak berganti otomatis.
 */
export function HeroSlider({ title, slides }: { title: string; slides: HeroSlide[] }) {
  const n = slides.length
  const [slide, setSlide] = useState(0)
  const [prev, setPrev] = useState(-1)
  const [cycle, setCycle] = useState(0)
  const [ready, setReady] = useState(false)
  const [reduced, setReduced] = useState(false)
  const [paused, setPaused] = useState(false)
  const [focusIn, setFocusIn] = useState(false)
  const [hidden, setHidden] = useState(false)
  const touch = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setReduced(rm)
    if (rm) {
      setReady(true)
      return
    }
    const t = setTimeout(() => setReady(true), 120)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const onVis = () => setHidden(document.visibilityState !== 'visible')
    onVis()
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  const go = (to: number) => {
    const next = (to + n) % n
    if (next === slide) return
    setPrev(slide)
    setSlide(next)
    setCycle((c) => c + 1)
  }

  const running = ready && !reduced && !paused && !focusIn && !hidden
  const active = ready ? slide : -1
  const cur = slides[slide]

  return (
    <Section
      tone="dark"
      id="top"
      aria-roledescription="carousel"
      aria-label="Sorotan proyek Graha"
      className="relative h-svh min-h-[640px] overflow-hidden lg:h-[880px] lg:min-h-0"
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
        const dy = t.clientY - start.y
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(slide + (dx < 0 ? 1 : -1))
      }}
    >
      <div className="plx absolute inset-0">
        {slides.map((sl, i) => (
          <div key={sl.image} className={cn('absolute inset-0', s.slide, i === slide && s.slideOn)}>
            <Image src={sl.image} alt="" fill sizes="100vw" priority={i === 0} className="object-cover" />
          </div>
        ))}
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,.42)_0%,rgba(10,10,10,0)_26%,rgba(10,10,10,0)_42%,rgba(10,10,10,.7)_100%)] lg:bg-[linear-gradient(180deg,rgba(10,10,10,.42)_0%,rgba(10,10,10,0)_26%,rgba(10,10,10,0)_48%,rgba(10,10,10,.62)_100%)]"
      />

      <div className="absolute inset-x-5 bottom-24 flex flex-col gap-8 md:inset-x-10 md:bottom-10 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <div className="max-w-[660px]">
          <div className="up mb-6 flex items-center gap-4 md:mb-7" style={{ animationDelay: '.2s' }}>
            <div aria-hidden="true" className="grid flex-1 grid-cols-4 gap-2">
              {slides.map((sl, i) => (
                <span key={sl.image} className="block h-0.5 overflow-hidden bg-white/28">
                  <span
                    key={i === slide ? `on-${cycle}` : 'off'}
                    className="sg bg-paper"
                    style={
                      i === slide && !reduced
                        ? {
                            transform: 'scaleX(0)',
                            animation: `seg ${DURATION}s linear forwards`,
                            animationPlayState: running ? 'running' : 'paused',
                          }
                        : { transform: i <= slide ? 'scaleX(1)' : 'scaleX(0)' }
                    }
                    onAnimationEnd={i === slide ? () => go(slide + 1) : undefined}
                  />
                </span>
              ))}
            </div>
            {!reduced && (
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Putar slide' : 'Jeda slide'}
                className="-my-3 -mr-3 flex size-11 shrink-0 cursor-pointer items-center justify-center text-paper/80 transition-colors hover:text-paper"
              >
                <PauseIcon paused={paused} />
              </button>
            )}
          </div>

          <h1 className="sr-only">{title}</h1>
          <div className="grid">
            {slides.map((sl, i) => {
              const on = i === active
              const out = !on && ready && i === prev
              const pre = !ready && i === 0
              return (
                <p
                  key={sl.image}
                  aria-hidden={!on && !pre}
                  className={cn(
                    'm-0 text-[24px] leading-[1.18] tracking-[-0.03em] [grid-area:1/1] md:text-[30px] lg:text-[36px] lg:leading-[1.14]',
                    s.copy,
                    on && s.copyOn,
                    out && s.copyOut,
                    pre && s.copyPre,
                  )}
                >
                  {sl.lines.map((line, j) => (
                    <span key={j} className="ln">
                      <span style={{ transitionDelay: `${on ? 0.35 + j * 0.08 : j * 0.04}s` }}>{line}</span>{' '}
                    </span>
                  ))}
                </p>
              )
            })}
          </div>
        </div>

        <div className="up flex flex-col items-start gap-4 lg:items-end lg:gap-5" style={{ animationDelay: '.8s' }}>
          <span className="t-label grid text-white/75 lg:text-right">
            {slides.map((sl, i) => (
              <span key={sl.image} className={cn('fx [grid-area:1/1]', i === slide && 'on')}>
                {sl.label}
              </span>
            ))}
          </span>
          <Link
            href={cur.href}
            className="btn inline-flex min-h-11 w-full items-center justify-between gap-14 bg-white/16 px-5 py-[18px] text-[17px] text-paper backdrop-blur-[14px] sm:w-auto sm:min-w-[240px]"
          >
            <span className="grid">
              {slides.map((sl, i) => (
                <span key={sl.image} className={cn('fx whitespace-nowrap [grid-area:1/1]', i === slide && 'on')}>
                  {sl.cta}
                </span>
              ))}
            </span>
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </Section>
  )
}
