'use client'

import { useId, useState } from 'react'
import { cn } from '@/lib/cn'
import { formatRupiah } from '@/lib/format'
import { simulateKpr } from '@/lib/kpr'

type KprSimulatorProps = {
  types: { name: string; price: number }[]
  dpOptions: readonly number[]
  tenorOptions: readonly number[]
  note: string
  defaultDp?: number
  defaultTenor?: number
}

type Option = { value: number; label: string }

/** Grup radio berbentuk chip. Input asli tetap ada (tersembunyi) agar label, keyboard, dan pembaca layar bekerja. */
function ChipGroup({ legend, name, options, value, onChange }: { legend: string; name: string; options: Option[]; value: number; onChange: (v: number) => void }) {
  return (
    <fieldset className="m-0 min-w-0 border-0 p-0">
      <legend className="p-0 text-sm text-[#5C5F64]">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o.value}
            className={cn(
              'inline-flex min-h-11 cursor-pointer items-center border px-4 py-3 text-[15px] transition-colors duration-300',
              'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink',
              o.value === value ? 'border-ink bg-ink text-paper' : 'border-line-strong bg-paper text-ink hover:border-ink',
            )}
          >
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={o.value === value}
              onChange={() => onChange(o.value)}
              className="sr-only"
            />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

/** Simulasi cicilan KPR: pilih tipe, DP, tenor. Hasil anuitas 7,5% diumumkan lewat live region (PRD 8). */
export function KprSimulator({ types, dpOptions, tenorOptions, note, defaultDp = 20, defaultTenor = 15 }: KprSimulatorProps) {
  const [type, setType] = useState(0)
  const [dp, setDp] = useState(defaultDp)
  const [tenor, setTenor] = useState(defaultTenor)
  const id = useId()
  const t = types[type]
  const r = simulateKpr(t.price, dp, tenor)

  return (
    <div role="group" aria-label="Panel simulasi cicilan" className="flex flex-col gap-7 bg-surface p-6 md:p-10">
      <ChipGroup legend="Tipe unit" name={`${id}-tipe`} options={types.map((x, i) => ({ value: i, label: x.name }))} value={type} onChange={setType} />
      <ChipGroup legend="Uang muka" name={`${id}-dp`} options={dpOptions.map((v) => ({ value: v, label: `${v}%` }))} value={dp} onChange={setDp} />
      <ChipGroup legend="Tenor" name={`${id}-tenor`} options={tenorOptions.map((v) => ({ value: v, label: `${v} tahun` }))} value={tenor} onChange={setTenor} />
      <output
        aria-live="polite"
        className="grid grid-cols-1 gap-5 border-t border-line-strong pt-6 min-[480px]:grid-cols-2"
      >
        <span className="block">
          <span className="block text-sm text-[#5C5F64]">Pokok pinjaman</span>
          <span className="mt-1.5 block text-[22px]">{formatRupiah(r.loan)}</span>
        </span>
        <span className="block">
          <span className="block text-sm text-[#5C5F64]">Perkiraan cicilan per bulan</span>
          <span className="mt-1.5 block text-[32px] tracking-[-0.04em] md:text-[40px]">{formatRupiah(r.monthly)}</span>
        </span>
      </output>
      <p className="m-0 text-[13px] leading-normal text-[#5C5F64]">{note}</p>
    </div>
  )
}
