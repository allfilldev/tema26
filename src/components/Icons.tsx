type IconProps = { className?: string; size?: number }

/** Panah kanan tipis, dipakai di semua tombol. */
export function ArrowIcon({ className, size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false" className={className}>
      <path d="M2 8h12M9 3l5 5-5 5" />
    </svg>
  )
}

/** Gelembung chat garis (WhatsApp) sesuai mockup. */
export function ChatIcon({ className, size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" focusable="false" className={className}>
      <path d="M3.5 20.5l1.3-4A8.5 8.5 0 1 1 8 19.6z" />
    </svg>
  )
}

export function PlusIcon({ className, size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false" className={className}>
      <path d="M10 3v14M3 10h14" />
    </svg>
  )
}

export function ChevronIcon({ className, size = 16, dir = 'right' }: IconProps & { dir?: 'left' | 'right' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false" className={className}>
      <path d={dir === 'left' ? 'M10 3 5 8l5 5' : 'm6 3 5 5-5 5'} />
    </svg>
  )
}

export function PauseIcon({ className, size = 14, paused }: IconProps & { paused: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="currentColor" aria-hidden="true" focusable="false" className={className}>
      {paused ? <path d="M3 1.5v11l9-5.5z" /> : <path d="M3 1.5h2.6v11H3zM8.4 1.5H11v11H8.4z" />}
    </svg>
  )
}

export function CloseIcon({ className, size = 22 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false" className={className}>
      <path d="m4 4 14 14M18 4 4 18" />
    </svg>
  )
}
