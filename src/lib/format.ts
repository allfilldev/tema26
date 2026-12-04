const idNumber = new Intl.NumberFormat('id-ID')

/** 1200 → "1.200" */
export function formatNumber(n: number): string {
  return idNumber.format(Math.round(n))
}

/** 6543210 → "Rp 6.543.210" */
export function formatRupiah(n: number): string {
  return `Rp ${idNumber.format(Math.round(n))}`
}

/** Pembulatan ringkas: 6543210 → "Rp 6,5 jt", 785000000 → "Rp 785 jt", 1250000000 → "Rp 1,25 M". */
export function formatRupiahShort(n: number): string {
  const fmt = (v: number, max: number) => new Intl.NumberFormat('id-ID', { maximumFractionDigits: max }).format(v)
  if (n >= 1_000_000_000) return `Rp ${fmt(n / 1_000_000_000, 2)} M`
  if (n >= 1_000_000) return `Rp ${fmt(n / 1_000_000, 1)} jt`
  return formatRupiah(n)
}
