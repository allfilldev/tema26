/** Bunga ilustrasi per tahun untuk simulasi (PRD 8). Angka final mengikuti bank. */
export const KPR_RATE = 0.075

/**
 * Cicilan bulanan anuitas: P × r / (1 - (1 + r)^-n).
 * @param principal pokok pinjaman (rupiah)
 * @param years tenor dalam tahun
 * @param annualRate bunga per tahun, desimal
 */
export function monthlyInstallment(principal: number, years: number, annualRate: number = KPR_RATE): number {
  const n = Math.round(years * 12)
  if (principal <= 0 || n <= 0) return 0
  const r = annualRate / 12
  if (r === 0) return principal / n
  return (principal * r) / (1 - Math.pow(1 + r, -n))
}

/** Simulasi lengkap dari harga (juta rupiah), DP (persen), dan tenor (tahun). */
export function simulateKpr(priceMillion: number, dpPercent: number, years: number, annualRate: number = KPR_RATE) {
  const price = priceMillion * 1_000_000
  const dp = Math.round((price * dpPercent) / 100)
  const loan = price - dp
  return { price, dp, loan, monthly: monthlyInstallment(loan, years, annualRate) }
}
