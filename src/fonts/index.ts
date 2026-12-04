import localFont from 'next/font/local'

/** Inter Tight self-host (subset latin), 400 dan 500. */
export const interTight = localFont({
  src: [
    { path: './inter-tight-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './inter-tight-latin-500-normal.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-inter-tight',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
})

/** JetBrains Mono self-host (subset latin), 400. Untuk label, status, dan tanggal. */
export const jetbrainsMono = localFont({
  src: [{ path: './jetbrains-mono-latin-400-normal.woff2', weight: '400', style: 'normal' }],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  fallback: ['ui-monospace', 'monospace'],
})
