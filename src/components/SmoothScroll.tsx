'use client'

import Lenis from 'lenis'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

declare global {
  interface Window {
    __lenis?: Lenis
  }
}

/** Lenis hanya untuk desktop dengan pointer presisi, mati saat reduced motion (keputusan plan). */
export function SmoothScroll() {
  const pathname = usePathname()

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)')
    let lenis: Lenis | undefined
    let raf = 0
    const start = () => {
      if (lenis || !mq.matches) return
      lenis = new Lenis({ lerp: 0.1, anchors: { offset: -96 } })
      window.__lenis = lenis
      const loop = (t: number) => {
        lenis?.raf(t)
        raf = requestAnimationFrame(loop)
      }
      raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      lenis?.destroy()
      lenis = undefined
      window.__lenis = undefined
    }
    const onChange = () => (mq.matches ? start() : stop())
    start()
    mq.addEventListener('change', onChange)
    return () => {
      mq.removeEventListener('change', onChange)
      stop()
    }
  }, [])

  // Kembali ke atas saat pindah halaman.
  useEffect(() => {
    if (!window.location.hash) window.__lenis?.scrollTo(0, { immediate: true })
  }, [pathname])

  return null
}
