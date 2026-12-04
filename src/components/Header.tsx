'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowIcon, CloseIcon } from './Icons'
import { Logo } from './Logo'
import { site } from '@/content/site'
import { cn } from '@/lib/cn'
import { waLink } from '@/lib/wa'

type Tone = 'light' | 'dark'

/** Route yang section pertamanya gelap (hero foto penuh). */
const DARK_HERO = ['/', '/tentang', '/kemitraan', '/proyek/graha-kenari']

/** Membaca `data-tone` section yang berada di garis 48 px dari atas (PRD 5). */
function readTone(): Tone | null {
  const els = document.querySelectorAll<HTMLElement>('[data-tone]')
  for (const el of els) {
    const r = el.getBoundingClientRect()
    if (r.top <= 48 && r.bottom > 48) return el.dataset.tone === 'dark' ? 'dark' : 'light'
  }
  return null
}

/**
 * Header transparan yang warnanya mengikuti section di bawahnya.
 * Mobile: tombol menu membuka layar penuh hitam, tautan besar muncul per baris, scroll terkunci,
 * Escape menutup, fokus kembali ke tombol menu (PRD 9, 12).
 */
export function Header() {
  const pathname = usePathname()
  // Tone awal sebelum hydration: halaman dengan hero foto gelap.
  const [tone, setTone] = useState<Tone>(() => (DARK_HERO.includes(pathname) ? 'dark' : 'light'))
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuBtn = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const t = readTone()
      if (t) setTone(t)
      setScrolled(window.scrollY > 40)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    // Tunggu render halaman baru selesai.
    const t = setTimeout(update, 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      clearTimeout(t)
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pathname])

  const close = useCallback((restoreFocus = true) => {
    setOpen(false)
    if (restoreFocus) requestAnimationFrame(() => menuBtn.current?.focus())
  }, [])

  // Tutup menu saat pindah halaman.
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const html = document.documentElement
    const prev = html.style.overflow
    html.style.overflow = 'hidden'
    window.__lenis?.stop()
    // Panel baru terlihat setelah transisi visibility dimulai, jadi fokus ditunda sebentar.
    const focusT = setTimeout(() => panel.current?.querySelector<HTMLElement>('a, button')?.focus(), 60)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        close()
        return
      }
      if (e.key === 'Tab' && panel.current) {
        // Tombol tutup ikut dalam urutan fokus.
        const items = [menuBtn.current, ...panel.current.querySelectorAll<HTMLElement>('a, button')].filter(Boolean) as HTMLElement[]
        const a = items[0]
        const z = items[items.length - 1]
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault()
          z.focus()
        } else if (!e.shiftKey && document.activeElement === z) {
          e.preventDefault()
          a.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(focusT)
      html.style.overflow = prev
      window.__lenis?.start()
      document.removeEventListener('keydown', onKey)
    }
  }, [open, close])

  const dark = tone === 'dark' || open
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)
  const mobileLinks = [{ label: 'Beranda', href: '/' }, ...site.nav, { key: 'kontak', label: 'Kontak', href: '/kontak' }]

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-[var(--ease-out)]',
        dark ? 'text-paper' : 'text-ink',
        // Latar solid setelah scroll agar header tidak menimpa konten.
        scrolled && !open && (dark ? 'bg-ink' : 'bg-paper/95 backdrop-blur-sm'),
      )}
    >
      <a href="#main" className="sr-only-focusable absolute top-2 left-2 z-10 bg-paper px-4 py-3 text-ink">
        Lewati ke konten
      </a>
      <div className="flex items-center justify-between gap-6 px-5 py-4 md:px-10 md:py-6">
        <Link href="/" aria-label="Graha, beranda" className="relative z-10 flex min-h-11 items-center">
          <Logo decorative className="h-8 w-[46px] md:h-10 md:w-[58px]" />
        </Link>

        <nav aria-label="Utama" className="hidden lg:block">
          <ul className="flex gap-8 text-base">
            {site.nav.map((n) => (
              <li key={n.key}>
                <Link href={n.href} className="nl py-1" aria-current={isActive(n.href) ? 'page' : undefined}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="/kontak"
          className={cn(
            'btn hidden items-center gap-8 px-[18px] py-3.5 text-[15px] transition-colors duration-500 lg:inline-flex',
            dark ? 'bg-paper text-ink' : 'bg-ink text-paper',
          )}
          aria-current={isActive('/kontak') ? 'page' : undefined}
        >
          Hubungi kami <ArrowIcon />
        </Link>

        <button
          ref={menuBtn}
          type="button"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          onClick={() => (open ? close() : setOpen(true))}
          className="relative z-10 -mr-2 flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-3 px-2 text-[15px] lg:hidden"
        >
          <span aria-hidden="true">{open ? 'Tutup' : 'Menu'}</span>
          {open ? (
            <CloseIcon size={18} />
          ) : (
            <span aria-hidden="true" className="flex w-5 flex-col gap-[5px]">
              <span className="block h-px bg-current" />
              <span className="block h-px bg-current" />
            </span>
          )}
        </button>
      </div>

      <div
        id="menu-mobile"
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        className={cn(
          'fixed inset-0 flex flex-col bg-ink px-5 pt-28 pb-10 text-paper transition-[opacity,visibility] duration-500 lg:hidden',
          open ? 'visible opacity-100' : 'invisible opacity-0',
        )}
      >
        <nav aria-label="Menu mobile" className="flex-1">
          <ul className="flex flex-col">
            {mobileLinks.map((n, i) => (
              <li key={n.href} className="ln border-b border-dark-2">
                <Link
                  href={n.href}
                  onClick={() => close(false)}
                  aria-current={isActive(n.href) && (n.href !== '/' || pathname === '/') ? 'page' : undefined}
                  className="block py-3 text-[44px] leading-none tracking-[-0.045em] transition-transform duration-700 ease-[var(--ease-expo)]"
                  style={{ transform: open ? 'none' : 'translateY(112%)', transitionDelay: open ? `${0.1 + i * 0.06}s` : '0s' }}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-10 grid gap-3 text-[15px] text-dark-soft">
          <a href={waLink(site.waDefault)} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center justify-between bg-paper px-[18px] text-ink">
            Chat WhatsApp <ArrowIcon />
          </a>
          <p className="m-0">{site.contact.hours}</p>
        </div>
      </div>
    </header>
  )
}
