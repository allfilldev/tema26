import { describe, expect, it } from 'vitest'
import { KPR_RATE, monthlyInstallment, simulateKpr } from './kpr'

describe('monthlyInstallment (anuitas)', () => {
  it('cocok dengan nilai acuan: Rp 100 jt, 10 tahun, 7,5%', () => {
    expect(monthlyInstallment(100_000_000, 10)).toBeCloseTo(1_187_017.69, 1)
  })

  it('memakai bunga ilustrasi 7,5% sebagai default', () => {
    expect(KPR_RATE).toBe(0.075)
    expect(monthlyInstallment(50_000_000, 5)).toBe(monthlyInstallment(50_000_000, 5, 0.075))
  })

  it('total bayar lebih besar dari pokok saat bunga positif', () => {
    const m = monthlyInstallment(300_000_000, 20)
    expect(m * 240).toBeGreaterThan(300_000_000)
  })

  it('pokok nol atau negatif menghasilkan 0', () => {
    expect(monthlyInstallment(0, 15)).toBe(0)
    expect(monthlyInstallment(-1_000, 15)).toBe(0)
  })

  it('tenor nol menghasilkan 0', () => {
    expect(monthlyInstallment(100_000_000, 0)).toBe(0)
  })

  it('bunga nol dibagi rata', () => {
    expect(monthlyInstallment(120_000_000, 10, 0)).toBe(1_000_000)
  })
})

describe('simulateKpr', () => {
  it('Kenari 72, DP 20%, 15 tahun: sesuai estimasi kartu tipe', () => {
    const r = simulateKpr(785, 20, 15)
    expect(r.price).toBe(785_000_000)
    expect(r.dp).toBe(157_000_000)
    expect(r.loan).toBe(628_000_000)
    expect(r.monthly).toBeCloseTo(5_821_637.62, 1)
  })

  it('DP 100% berarti tanpa cicilan', () => {
    const r = simulateKpr(945, 100, 15)
    expect(r.loan).toBe(0)
    expect(r.monthly).toBe(0)
  })

  it('tenor lebih panjang membuat cicilan lebih kecil', () => {
    expect(simulateKpr(1080, 20, 20).monthly).toBeLessThan(simulateKpr(1080, 20, 10).monthly)
  })
})
