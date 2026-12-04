import { anchorStyle } from './anchors'
import { UnitTypeTabs, type UnitTab } from './UnitTypeTabs'
import { Section } from '@/components/Section'
import { kenariCopy } from '@/content/kenari'
import type { Project, ProjectDetail } from '@/content/types'
import { formatRupiahShort } from '@/lib/format'
import { simulateKpr } from '@/lib/kpr'
import { waLink } from '@/lib/wa'

/** 02 Tipe unit: data disiapkan di server, tab di klien. */
export function UnitTypes({ project, detail }: { project: Project; detail: ProjectDetail }) {
  const { cardDp, cardTenor } = kenariCopy
  const tabs: UnitTab[] = detail.unitTypes.map((t) => ({
    name: t.name,
    priceLabel: t.priceLabel,
    stock: t.stock,
    specs: t.specs,
    image: t.image,
    plans: t.plans,
    monthly: `${formatRupiahShort(simulateKpr(t.price, cardDp, cardTenor).monthly)} / bulan`,
    assumption: `DP ${cardDp}%, ${cardTenor} tahun, bunga ilustrasi 7,5%`,
    wa: waLink(`Halo Graha, saya tertarik tipe ${t.name} di ${project.name}.`),
  }))
  return (
    <Section id="tipe" tone="light" style={anchorStyle} className="wrap pt-24 lg:pt-[176px]">
      <UnitTypeTabs tabs={tabs} />
    </Section>
  )
}
