import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Icon, Menu, Select, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '基本使用与弹出位置',
  openMenu: '打开菜单',
  offsetMenu: '偏移量（sideOffset: 16）',
  option1: '菜单项 1',
  option2: '菜单项 2',
  option3: '菜单项 3',
  selectedPrefix: '已选择：',
  none: '无',
  placementTitle: '弹出位置',
}

const en = {
  sectionTitle: 'Basic Usage & Placement',
  openMenu: 'Open Menu',
  offsetMenu: 'Offset (sideOffset: 16)',
  option1: 'Menu Option 1',
  option2: 'Menu Option 2',
  option3: 'Menu Option 3',
  selectedPrefix: 'Selected: ',
  none: 'None',
  placementTitle: 'Placement',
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
  const [selected, setSelected] = useState<string | null>(null)
  const [placement, setPlacement] = useState<Placement>('bottom-start')
  const { side, align } = splitPlacement(placement)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Space wrap size="small">
        <Menu.Root>
          <Menu.Trigger render={<Button color="primary">{t.openMenu}</Button>} />
          <Menu.Portal>
            <Menu.Positioner align="start">
              <Menu.Popup>
                <Menu.Item onClick={() => setSelected(t.option1)}>{t.option1}</Menu.Item>
                <Menu.Item onClick={() => setSelected(t.option2)}>{t.option2}</Menu.Item>
                <Menu.Item onClick={() => setSelected(t.option3)}>{t.option3}</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>

        <Menu.Root>
          <Menu.Trigger
            render={
              <Button variant="tonal" color="primary">
                {t.offsetMenu}
              </Button>
            }
          />
          <Menu.Portal>
            <Menu.Positioner side="bottom" align="start" sideOffset={16}>
              <Menu.Popup>
                <Menu.Item onClick={() => setSelected(t.option1)}>{t.option1}</Menu.Item>
                <Menu.Item onClick={() => setSelected(t.option2)}>{t.option2}</Menu.Item>
                <Menu.Item onClick={() => setSelected(t.option3)}>{t.option3}</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Space>

      <h3 className="demo-title mt-4">{t.placementTitle}</h3>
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
      <div className="mt-3 flex h-[170px] items-center justify-center rounded-xl bg-surface-container-low">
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
                <Menu.Item onClick={() => setSelected(t.option1)}>{t.option1}</Menu.Item>
                <Menu.Item onClick={() => setSelected(t.option2)}>{t.option2}</Menu.Item>
                <Menu.Item onClick={() => setSelected(t.option3)}>{t.option3}</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </div>

      <p className="demo-status">
        {t.selectedPrefix}
        {selected ?? t.none}
      </p>
    </section>
  )
}
