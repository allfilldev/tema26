import { describe, expect, it } from 'vitest'
import { kenariDetail } from './kenari'

const blocks = kenariDetail.siteplan.blocks
const lots = blocks.flatMap((b) => b.lots)
const count = (status: string) => lots.filter((l) => l.status === status).length

describe('siteplan Graha Kenari', () => {
  it('tiga blok A, B, C masing-masing 40 kavling', () => {
    expect(blocks.map((b) => b.name)).toEqual(['A', 'B', 'C'])
    for (const b of blocks) expect(b.lots).toHaveLength(40)
  })

  it('120 kode kavling unik dengan format blok-nomor', () => {
    const codes = lots.map((l) => l.code)
    expect(codes).toHaveLength(120)
    expect(new Set(codes).size).toBe(120)
    for (const b of blocks) for (const l of b.lots) expect(l.code).toMatch(new RegExp(`^${b.name}-\\d{2}$`))
  })

  it('total 18 tersedia, 14 dipesan, 88 terjual', () => {
    expect(count('Tersedia')).toBe(18)
    expect(count('Dipesan')).toBe(14)
    expect(count('Terjual')).toBe(88)
  })

  it('setiap kavling memakai tipe unit yang terdaftar', () => {
    const names = kenariDetail.unitTypes.map((t) => t.name)
    for (const l of lots) expect(names).toContain(l.type)
  })

  it('sisa per tipe sama dengan stok di kartu tipe unit', () => {
    for (const t of kenariDetail.unitTypes) {
      const left = lots.filter((l) => l.type === t.name && l.status === 'Tersedia').length
      expect(t.stock).toBe(`Sisa ${left} unit`)
    }
  })

  it('kavling default A-04 tersedia (Kenari 72)', () => {
    expect(lots.find((l) => l.code === 'A-04')).toEqual({ code: 'A-04', type: 'Kenari 72', status: 'Tersedia' })
  })
})
