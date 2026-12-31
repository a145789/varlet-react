import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Icon, Select, Tooltip } from '@clencat/varlet-react'
import type { TooltipAlign, TooltipSide } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '弹出位置',
  offsetTitle: '偏移量',
}

const en = {
  sectionTitle: 'Placement',
  offsetTitle: 'Offset',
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
    <div className="flex flex-col gap-4">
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
        <div className="flex h-[200px] items-center justify-center">
          <Tooltip content="Tooltip" side={side} align={align}>
            <Button color="primary" aria-label={placement}>
              <Icon name="star" size={18} />
            </Button>
          </Tooltip>
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.offsetTitle}</h3>
        <div>
          <Tooltip content="Tooltip" sideOffset={18}>
            <Button color="primary">{t.offsetTitle}</Button>
          </Tooltip>
        </div>
      </section>
    </div>
  )
}
