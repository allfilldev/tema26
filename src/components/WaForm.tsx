'use client'

import { useId, useState } from 'react'
import { ArrowIcon } from './Icons'
import { cn } from '@/lib/cn'
import { composeMessage, isValidPhone, waLink } from '@/lib/wa'

/** Konfigurasi satu isian. Semua data biasa agar bisa dikirim dari Server Component. */
export type WaField = {
  name: string
  label: string
  /** Label pengganti tergantung nilai isian lain, misal label tanggal per topik di Kontak. */
  labelWhen?: { field: string; map: Record<string, string> }
  /** Label di pesan WhatsApp. Default: label. */
  messageLabel?: string
  type: 'text' | 'tel' | 'date' | 'textarea' | 'checkboxes' | 'choice' | 'select'
  options?: string[]
  placeholder?: string
  required?: boolean
  /** Tampil hanya bila isian lain bernilai tertentu. */
  showWhen?: { field: string; equals: string }
  /** Nomor tampilan, misal "03a". Default: urutan. */
  no?: string
  defaultValue?: string
  autoComplete?: string
}

type WaFormProps = {
  title: string
  fields: WaField[]
  /** Kalimat pembuka pesan. `{name}` diganti isian nama. */
  intro: string
  submitLabel?: string
  className?: string
  rv?: string
}

type Values = Record<string, string | string[]>

const NAME = 'name'
const PHONE = 'phone'

/**
 * Form yang membuka WhatsApp dengan pesan tersusun (PRD 11).
 * Validasi ringan: nama dan nomor WhatsApp wajib, nomor 9 sampai 15 digit. Tidak ada data yang disimpan.
 */
export function WaForm({ title, fields, intro, submitLabel = 'Kirim lewat WhatsApp', className, rv }: WaFormProps) {
  const id = useId()
  const [values, setValues] = useState<Values>(() =>
    Object.fromEntries(fields.map((f) => [f.name, f.type === 'checkboxes' ? [] : (f.defaultValue ?? '')])),
  )
  const [errors, setErrors] = useState<Record<string, string>>({})

  const str = (name: string) => {
    const v = values[name]
    return Array.isArray(v) ? v.join(', ') : (v ?? '')
  }
  const visible = (f: WaField) => !f.showWhen || str(f.showWhen.field) === f.showWhen.equals
  const labelOf = (f: WaField) => (f.labelWhen && f.labelWhen.map[str(f.labelWhen.field)]) || f.label
  const set = (name: string, v: string | string[]) => {
    setValues((s) => ({ ...s, [name]: v }))
    if (errors[name]) setErrors((e) => ({ ...e, [name]: '' }))
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs: Record<string, string> = {}
    for (const f of fields) {
      if (!visible(f)) continue
      const v = str(f.name).trim()
      if ((f.required || f.name === NAME || f.name === PHONE) && !v) errs[f.name] = `${f.label} wajib diisi.`
      else if (f.type === 'tel' && v && !isValidPhone(v)) errs[f.name] = 'Nomor WhatsApp berisi 9 sampai 15 digit.'
    }
    setErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) {
      document.getElementById(`${id}-${first}`)?.focus()
      return
    }
    const message = composeMessage(
      intro.replace('{name}', str(NAME).trim()),
      fields
        .filter((f) => visible(f) && f.name !== NAME)
        .map((f) => ({ label: f.messageLabel ?? labelOf(f), value: f.type === 'date' ? formatDate(str(f.name)) : str(f.name) })),
    )
    window.open(waLink(message), '_blank', 'noopener,noreferrer')
  }

  let counter = 0
  return (
    <form
      noValidate
      onSubmit={onSubmit}
      data-rv={rv}
      className={cn('rv flex flex-col gap-9 bg-surface p-6 md:p-12', className)}
      style={{ transitionDelay: '.2s' }}
    >
      <span className="t-label text-muted">{title}</span>
      {fields.map((f) => {
        if (!f.showWhen) counter++
        const no = f.no ?? String(counter).padStart(2, '0')
        const fid = `${id}-${f.name}`
        const err = errors[f.name]
        const errId = err ? `${fid}-err` : undefined
        const label = labelOf(f)
        const required = !!f.required || f.name === NAME || f.name === PHONE

        const control = (() => {
          const fieldCls = 'fld w-full border-0 border-b border-[#85888D] bg-transparent py-2 text-[17px] text-ink placeholder:text-muted'
          if (f.type === 'textarea')
            return (
              <textarea id={fid} rows={3} value={str(f.name)} onChange={(e) => set(f.name, e.target.value)} placeholder={f.placeholder} aria-describedby={errId} aria-invalid={!!err} className={cn(fieldCls, 'resize-none')} />
            )
          if (f.type === 'select')
            return (
              <select id={fid} value={str(f.name)} onChange={(e) => set(f.name, e.target.value)} aria-describedby={errId} aria-invalid={!!err} className={cn(fieldCls, 'cursor-pointer')}>
                {(f.options ?? []).map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            )
          return (
            <input
              id={fid}
              type={f.type}
              inputMode={f.type === 'tel' ? 'tel' : undefined}
              autoComplete={f.autoComplete ?? (f.name === NAME ? 'name' : f.type === 'tel' ? 'tel' : undefined)}
              value={str(f.name)}
              onChange={(e) => set(f.name, e.target.value)}
              placeholder={f.placeholder}
              aria-required={required}
              aria-describedby={errId}
              aria-invalid={!!err}
              className={fieldCls}
            />
          )
        })()

        if (f.type === 'checkboxes' || f.type === 'choice') {
          const multi = f.type === 'checkboxes'
          const cur = values[f.name]
          return (
            <Reveal key={f.name} show={visible(f)}>
              <fieldset className="m-0 grid grid-cols-[32px_1fr] gap-4 border-0 p-0 md:grid-cols-[40px_1fr]">
                <span className="t-label text-muted" aria-hidden="true">
                  {no}
                </span>
                <div className="flex flex-col gap-3.5">
                  <legend className="float-left p-0 text-[17px]">{label}</legend>
                  {multi ? (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {(f.options ?? []).map((o) => {
                        const list = Array.isArray(cur) ? cur : []
                        const checked = list.includes(o)
                        return (
                          <label key={o} className="flex min-h-11 cursor-pointer items-center gap-2.5 text-base">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => set(f.name, checked ? list.filter((x) => x !== o) : [...list, o])}
                              className="size-4 accent-ink"
                            />
                            {o}
                          </label>
                        )
                      })}
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {(f.options ?? []).map((o) => {
                        const on = cur === o
                        return (
                          <button
                            key={o}
                            type="button"
                            aria-pressed={on}
                            onClick={() => set(f.name, on ? '' : o)}
                            className={cn(
                              'min-h-11 cursor-pointer border px-3.5 py-2.5 text-[15px] transition-colors duration-300',
                              on ? 'border-ink bg-ink text-paper' : 'border-line-strong bg-transparent hover:border-ink',
                            )}
                          >
                            {o}
                          </button>
                        )
                      })}
                    </div>
                  )}
                </div>
              </fieldset>
            </Reveal>
          )
        }

        return (
          <Reveal key={f.name} show={visible(f)}>
            <div className="grid grid-cols-[32px_1fr] items-end gap-4 md:grid-cols-[40px_1fr]">
              <span className="t-label pb-2.5 text-muted" aria-hidden="true">
                {no}
              </span>
              <div className="flex flex-col gap-2.5">
                <label htmlFor={fid} className="text-[17px]">
                  {label}
                </label>
                {control}
                {err && (
                  <p id={errId} className="m-0 text-sm text-ink" role="alert">
                    {err}
                  </p>
                )}
              </div>
            </div>
          </Reveal>
        )
      })}
      <button
        type="submit"
        className="btn flex min-h-11 cursor-pointer items-center justify-between border-0 bg-ink px-5 py-[18px] text-left text-[17px] text-paper"
      >
        {submitLabel}
        <ArrowIcon />
      </button>
      <p className="m-0 -mt-4 text-sm text-muted">Pesan dibuka di WhatsApp. Tidak ada data yang kami simpan di situs ini.</p>
    </form>
  )
}

/** Panel kondisional yang membuka dengan animasi tinggi; tidak dirender ke tab order saat tertutup. */
function Reveal({ show, children }: { show: boolean; children: React.ReactNode }) {
  return (
    <div className={cn('acc -my-[18px] transition-opacity duration-500', show ? 'open my-0 opacity-100' : 'opacity-0')} inert={!show} aria-hidden={!show || undefined}>
      <div>{children}</div>
    </div>
  )
}

/** "2026-12-12" → "12 Desember 2026". */
function formatDate(v: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return v
  const [y, m, d] = v.split('-').map(Number)
  return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(Date.UTC(y, m - 1, d))
}
