import Link from 'next/link'

/** Breadcrumb mono kecil di atas judul halaman dalam. Item terakhir adalah halaman aktif. */
export function Breadcrumb({ items, className = '' }: { items: { label: string; href?: string }[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={`t-label up ${className}`} style={{ animationDelay: '.2s' }}>
      <ol className="flex flex-wrap gap-x-1.5">
        {items.map((it, i) => (
          <li key={i} className="flex gap-1.5">
            {it.href ? (
              <Link href={it.href} className="nl">
                {it.label}
              </Link>
            ) : (
              <span aria-current="page">{it.label}</span>
            )}
            {i < items.length - 1 && <span aria-hidden="true">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}
