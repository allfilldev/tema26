import Image from 'next/image'
import type { Bank } from '@/content/banks'

/** Logo bank hitam putih di dalam kotak bergaris. Lebar logo mengikuti `scale` agar bobotnya seimbang. */
export function BankLogo({ bank }: { bank: Bank }) {
  return (
    <span className="relative block h-[46%]" style={{ width: `${(bank.scale ?? 0.7) * 100}%` }}>
      <Image src={bank.logo} alt={bank.name} fill sizes="160px" unoptimized className="object-contain opacity-75 grayscale transition-opacity duration-500 group-hover:opacity-100"
        style={bank.brightness ? { filter: `grayscale(1) brightness(${bank.brightness})` } : undefined}
      />
    </span>
  )
}
