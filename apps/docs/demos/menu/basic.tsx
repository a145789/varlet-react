import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Icon, Menu, Select } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  basicUsage: '基本使用',
  placementTitle: '弹出位置',
  menuOption: '菜单项',
}

const en = {
  basicUsage: 'Basic Usage',
  placementTitle: 'Placement',
  menuOption: 'Menu Option',
}

type Side = 'top' | 'bottom' | 'left' | 'right'
type Align = 'start' | 'center' | 'end'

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

function splitPlacement(placement: Placement): { side: Side; align: Align } {
  const [side, align] = placement.split('-') as [Side, Align | undefined]
  return { side, align: align ?? 'center' }
}

export default function MenuBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [placement, setPlacement] = useState<Placement>('bottom-start')
  const { side, align } = splitPlacement(placement)

  return (
    <div className="flex flex-col gap-4">
      <section className="demo-section">
        <h3 className="demo-title">{t.basicUsage}</h3>
        <div>
          <Menu.Root>
            <Menu.Trigger render={<Button color="primary">{t.basicUsage}</Button>} />
            <Menu.Portal>
              <Menu.Positioner align="start">
                <Menu.Popup>
                  <Menu.Item>{t.menuOption}</Menu.Item>
                  <Menu.Item>{t.menuOption}</Menu.Item>
                  <Menu.Item>{t.menuOption}</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.placementTitle}</h3>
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
          <Menu.Root>
            <Menu.Trigger
              render={
                <Button color="primary" aria-label={placement}>
                  <Icon name="star" size={18} />
                </Button>
              }
            />
            <Menu.Portal>
              <Menu.Positioner side={side} align={align}>
                <Menu.Popup>
                  <Menu.Item>{t.menuOption}</Menu.Item>
                  <Menu.Item>{t.menuOption}</Menu.Item>
                  <Menu.Item>{t.menuOption}</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        </div>
      </section>
    </div>
  )
}
