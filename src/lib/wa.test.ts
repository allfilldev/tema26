import { describe, expect, it } from 'vitest'
import { clean, composeMessage, isValidPhone, waLink } from './wa'

describe('waLink', () => {
  it('memakai nomor Graha dan meng-encode pesan', () => {
    const url = waLink('Halo Graha, saya ingin mengunci kavling A-04 (Kenari 72) di Graha Kenari Residence.')
    expect(url.startsWith('https://wa.me/62895326422692?text=')).toBe(true)
    expect(decodeURIComponent(url.split('?text=')[1])).toBe(
      'Halo Graha, saya ingin mengunci kavling A-04 (Kenari 72) di Graha Kenari Residence.',
    )
    expect(url).not.toContain(' ')
  })
  it('tanpa pesan tidak menambah parameter', () => {
    expect(waLink()).toBe('https://wa.me/62895326422692')
  })
  it('meng-encode baris baru dan karakter khusus', () => {
    expect(waLink('a\nb & c?')).toBe('https://wa.me/62895326422692?text=a%0Ab%20%26%20c%3F')
  })
})

describe('isValidPhone', () => {
  it.each([
    ['0812-3456-789', true],
    ['+62 895-3264-22692', true],
    ['12345678', false],
    ['1234567890123456', false],
    ['', false],
  ])('%s → %s', (v, ok) => expect(isValidPhone(v)).toBe(ok))
})

describe('composeMessage', () => {
  it('melewati isian kosong dan merapikan spasi', () => {
    const msg = composeMessage('Halo Graha, saya Rina.', [
      { label: 'Nomor WhatsApp', value: ' 0812  345 ' },
      { label: 'Pesan', value: '' },
    ])
    expect(msg).toBe('Halo Graha, saya Rina.\nNomor WhatsApp: 0812 345\nTerima kasih.')
  })
  it('clean menangani undefined', () => expect(clean(undefined)).toBe(''))
})
