import { site } from '@/content/site'

/** Link wa.me Graha dengan pesan terisi (PRD 11). */
export function waLink(message?: string, phone: string = site.contact.whatsapp): string {
  return message ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}` : `https://wa.me/${phone}`
}

/** Merapikan teks isian: trim dan spasi ganda jadi satu. */
export function clean(value: string | undefined): string {
  return (value ?? '').replace(/\s+/g, ' ').trim()
}

/** Nomor WhatsApp valid: 9 sampai 15 digit setelah karakter non-digit dibuang. */
export function isValidPhone(value: string): boolean {
  const digits = value.replace(/\D/g, '')
  return digits.length >= 9 && digits.length <= 15
}

/** Menyusun pesan dari baris-baris berlabel, melewati isian kosong. */
export function composeMessage(intro: string, fields: { label: string; value?: string }[], outro = 'Terima kasih.'): string {
  const rows = fields.map((f) => ({ label: f.label, value: clean(f.value) })).filter((f) => f.value)
  return [intro, ...rows.map((r) => `${r.label}: ${r.value}`), outro].join('\n')
}
