type LogoProps = { className?: string; decorative?: boolean; label?: string }

/** Logo sebagai mask PNG, warna mengikuti currentColor (lihat `.afd-logo-mark`). */
export function Logo({ className = '', decorative = false, label = 'Graha' }: LogoProps) {
  return decorative ? (
    <span aria-hidden="true" className={`afd-logo-mark ${className}`} />
  ) : (
    <span role="img" aria-label={label} className={`afd-logo-mark ${className}`} />
  )
}
