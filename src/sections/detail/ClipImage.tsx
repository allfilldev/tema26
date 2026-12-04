import Image from 'next/image'
import { cn } from '@/lib/cn'

type ClipImageProps = {
  src: string
  alt?: string
  sizes: string
  delay?: number
  className?: string
}

/** Foto 4:3 dengan clip reveal dan jeda per kolom (butuh `data-rv` di induk). */
export function ClipImage({ src, alt = '', sizes, delay = 0, className }: ClipImageProps) {
  return (
    <div className={cn('clip relative aspect-[4/3] overflow-hidden', className)} style={{ transitionDelay: `${delay}s` }}>
      <div className="zm absolute inset-0">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      </div>
    </div>
  )
}
