import { cn } from '@/lib/cn'

type SplitLinesProps = {
  lines: readonly string[]
  /** Jeda antar baris dalam detik. */
  step?: number
  /** Jeda awal dalam detik. */
  delay?: number
  /** `onload`: animasi saat halaman dimuat (hero). `reveal`: menunggu masuk layar (butuh `.mask` + `data-rv` di induk). */
  mode?: 'reveal' | 'onload'
}

/**
 * Judul per baris. Menerima array baris, tidak memecah teks otomatis (PRD 5).
 * Teks utuh tetap terbaca oleh pembaca layar karena tiap baris adalah teks biasa.
 */
export function SplitLines({ lines, step = 0.08, delay = 0, mode = 'reveal' }: SplitLinesProps) {
  return (
    <>
      {lines.map((line, i) => (
        <span key={i} className={cn('ln', mode === 'onload' && 'ln-a')}>
          <span style={{ [mode === 'onload' ? 'animationDelay' : 'transitionDelay']: `${delay + i * step}s` }}>{line}</span>
          {i < lines.length - 1 && ' '}
        </span>
      ))}
    </>
  )
}

/** Judul per kata untuk pernyataan dan kutipan. */
export function SplitWords({ text, step = 0.07, delay = 0, className }: { text: string; step?: number; delay?: number; className?: string }) {
  const words = text.split(/\s+/).filter(Boolean)
  return (
    <>
      {words.map((w, i) => (
        <span key={i} className={cn('wd', className)}>
          <span style={{ transitionDelay: `${delay + i * step}s` }}>{w}</span>{' '}
        </span>
      ))}
    </>
  )
}
