'use client'

import { useEffect } from 'react'

declare global {
  interface Window {
    __grahaMotion?: boolean
  }
}

/**
 * Satu pengamat reveal untuk seluruh situs (PRD 5).
 * - Memastikan <html> punya kelas `armed` (dipasang lebih awal oleh skrip inline di layout untuk menghindari kedip).
 * - Mengamati semua `[data-rv]` dan menambah `data-in` sekali saat masuk viewport, lalu unobserve.
 * - MutationObserver menangkap elemen baru (navigasi antar halaman, filter proyek).
 * Saat reduced motion, `armed` tidak dipasang sehingga konten langsung terlihat.
 */
export function MotionRoot() {
  useEffect(() => {
    window.__grahaMotion = true
    const html = document.documentElement
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduce.matches || !('IntersectionObserver' in window)) {
      html.classList.remove('armed')
      document.querySelectorAll('[data-rv]').forEach((el) => el.setAttribute('data-in', ''))
      return
    }
    html.classList.add('armed')

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute('data-in', '')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0 },
    )
    const observed = new WeakSet<Element>()
    const scan = () => {
      document.querySelectorAll('[data-rv]:not([data-in])').forEach((el) => {
        if (observed.has(el)) return
        observed.add(el)
        io.observe(el)
      })
    }
    scan()

    let raf = 0
    const mo = new MutationObserver(() => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        scan()
      })
    })
    mo.observe(document.body, { childList: true, subtree: true })

    const onReduce = () => {
      if (reduce.matches) {
        html.classList.remove('armed')
        document.querySelectorAll('[data-rv]').forEach((el) => el.setAttribute('data-in', ''))
      }
    }
    reduce.addEventListener('change', onReduce)
    return () => {
      io.disconnect()
      mo.disconnect()
      cancelAnimationFrame(raf)
      reduce.removeEventListener('change', onReduce)
    }
  }, [])
  return null
}
