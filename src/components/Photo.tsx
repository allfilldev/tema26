import Image from 'next/image'
import { cn } from '@/lib/cn'

type PhotoProps = {
  src: string
  alt?: string
  sizes: string
  /** Rasio CSS, misal "4/3". Kosongkan bila ukuran diatur induk. */
  ratio?: string
  priority?: boolean
  /** Clip reveal dari bawah (butuh `data-rv` di elemen ini atau induknya). */
  clip?: boolean
  /** Parallax scroll. */
  parallax?: boolean
  /** Lapisan gelap agar teks putih terbaca. */
  overlay?: 'none' | 'bottom' | 'full' | 'hero'
  className?: string
  imgClassName?: string
  rv?: string
}

const overlays = {
  none: '',
  bottom: 'bg-[linear-gradient(180deg,rgba(10,10,10,0)_40%,rgba(10,10,10,.6)_100%)]',
  full: 'bg-ink/45',
  hero: 'bg-[linear-gradient(180deg,rgba(10,10,10,.42)_0%,rgba(10,10,10,0)_26%,rgba(10,10,10,.08)_40%,rgba(10,10,10,.74)_100%)]',
}

/** Foto `next/image` dengan clip reveal, zoom, parallax, dan overlay opsional. */
export function Photo({ src, alt = '', sizes, ratio, priority, clip = true, parallax, overlay = 'none', className, imgClassName, rv }: PhotoProps) {
  return (
    <div
      data-rv={rv}
      className={cn('relative overflow-hidden bg-placeholder', clip && 'clip', className)}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      <div className={cn('absolute inset-0', clip && 'zm')}>
        <div className={cn('absolute inset-0', parallax && 'plx')}>
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={cn('object-cover', imgClassName)} />
        </div>
      </div>
      {overlay !== 'none' && <div aria-hidden="true" className={cn('absolute inset-0', overlays[overlay])} />}
    </div>
  )
}
