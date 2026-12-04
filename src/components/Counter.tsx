'use client'

import { useEffect, useRef, useState } from 'react'

type CounterProps = {
  value: number
  prefix?: string
  suffix?: string
  /** Pemisah ribuan id-ID. */
  grouped?: boolean
  duration?: number
  className?: string
}

/** Angka naik saat terlihat (easeOutCubic). SSR menampilkan nilai akhir agar tetap benar tanpa JS. */
export function Counter({ value, prefix = '', suffix = '', grouped = true, duration = 1600, className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const [n, setN] = useState(value)

  useEffect(() => {
    const el = ref.current
    if (!el || !document.documentElement.classList.contains('armed')) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setN(0)
    let raf = 0
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        io.disconnect()
        const t0 = performance.now()
        const step = (t: number) => {
          const p = Math.min(1, (t - t0) / duration)
          setN(value * (1 - Math.pow(1 - p, 3)))
          if (p < 1) raf = requestAnimationFrame(step)
        }
        raf = requestAnimationFrame(step)
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value, duration])

  const rounded = Math.round(n)
  const text = grouped ? rounded.toLocaleString('id-ID') : String(rounded)
  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">
        {prefix}
        {text}
        {suffix}
      </span>
      <span className="sr-only">
        {prefix}
        {grouped ? value.toLocaleString('id-ID') : value}
        {suffix}
      </span>
    </span>
  )
}
