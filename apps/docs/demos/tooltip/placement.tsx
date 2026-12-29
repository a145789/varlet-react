import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Icon, Select, Space, Tooltip } from 'varlet-react'
import type { TooltipAlign, TooltipSide } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '弹出位置与偏移量',
  offsetTitle: '偏移量（sideOffset）',
  offsetBtn: 'sideOffset: 18',
  tooltipText: 'Tooltip',
}

const en = {
  sectionTitle: 'Placement & Offset',
  offsetTitle: 'Offset (sideOffset)',
  offsetBtn: 'sideOffset: 18',
  tooltipText: 'Tooltip',
}

const PLACEMENTS = [
  'top',
  'top-start',
  'top-end',
  'bottom',
  'bottom-start',
  'bottom-end',
  'right',
  'right-start',
  'right-end',
  'left',
  'left-start',
  'left-end',
] as const

type Placement = (typeof PLACEMENTS)[number]

const PLACEMENT_OPTIONS = PLACEMENTS.map((value) => ({ label: value, value }))

function splitPlacement(placement: Placement): { side: TooltipSide; align: TooltipAlign } {
  const [side, align] = placement.split('-') as [TooltipSide, TooltipAlign | undefined]
  return { side, align: align ?? 'center' }
}

export default function TooltipPlacementDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [placement, setPlacement] = useState<Placement>('top')
  const { side, align } = splitPlacement(placement)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Select
        variant="outlined"
        size="small"
        value={placement}
        options={PLACEMENT_OPTIONS}
        onValueChange={(next) => {
          if (typeof next === 'string') {
            setPlacement(next as Placement)
          }
        }}
      />
      <div className="mt-3 flex h-[180px] items-center justify-center rounded-xl bg-surface-container-low">
        <Tooltip content={placement} side={side} align={align} defaultOpen={false}>
          <Button color="primary" aria-label={placement}>
            <Icon name="star" size={18} />
          </Button>
        </Tooltip>
      </div>

      <h3 className="demo-title mt-4">{t.offsetTitle}</h3>
      <Space wrap size="small">
        <Tooltip content={t.tooltipText} sideOffset={18}>
          <Button variant="tonal" color="primary">
            {t.offsetBtn}
          </Button>
        </Tooltip>
      </Space>
    </section>
  )
}
