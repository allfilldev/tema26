import Link from 'next/link'
import { ArrowIcon, ChatIcon } from './Icons'
import { cn } from '@/lib/cn'

export type ButtonVariant = 'dark' | 'light' | 'glass' | 'outline' | 'outline-light'

const variants: Record<ButtonVariant, string> = {
  dark: 'bg-ink text-paper',
  light: 'bg-paper text-ink',
  glass: 'bg-white/14 text-paper backdrop-blur-md border border-white/30',
  outline: 'border border-ink text-ink',
  'outline-light': 'border border-dark-3 text-paper',
}

type ButtonProps = {
  href: string
  children: React.ReactNode
  variant?: ButtonVariant
  icon?: 'arrow' | 'chat' | 'none'
  size?: 'md' | 'lg'
  className?: string
  /** Paksa buka di tab baru (otomatis untuk link eksternal). */
  external?: boolean
  ariaLabel?: string
}

/** Tombol kotak: teks kiri, ikon kanan, panah geser saat hover (PRD 6). */
export function Button({ href, children, variant = 'dark', icon = 'arrow', size = 'md', className, external, ariaLabel }: ButtonProps) {
  const isExternal = external ?? /^https?:\/\//.test(href)
  const cls = cn(
    'btn inline-flex min-h-11 items-center justify-between gap-8 transition-colors duration-500',
    size === 'lg' ? 'px-[18px] py-4 text-base gap-10' : 'px-4 py-3.5 text-[15px]',
    variants[variant],
    className,
  )
  const content = (
    <>
      {children}
      {icon === 'arrow' && <ArrowIcon />}
      {icon === 'chat' && <ChatIcon />}
    </>
  )
  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={ariaLabel}>
        {content}
      </a>
    )
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {content}
    </Link>
  )
}
