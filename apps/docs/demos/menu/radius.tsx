import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Menu, Space, snackbar } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  radiusTitle: '圆角规格（radius）',
  normalRadius: '常规圆角（4px）',
  largeRadius: '大圆角（12px）',
  offsetTitle: '偏移量',
  offsetBtn: 'sideOffset: 16',
  sameWidthTitle: '与触发器同宽',
  sameWidthBtn: '与触发器同宽',
  eventsTitle: '事件监听',
  eventsBtn: '打开/关闭事件',
  disabledTitle: '禁用状态',
  disabledBtn: '禁用菜单',
  controlledTitle: '受控开关',
  controlledBtn: '受控菜单',
  option: '菜单选项',
  opened: '菜单已打开',
  closed: '菜单已关闭',
}

const en = {
  radiusTitle: 'Border Radius',
  normalRadius: 'Normal (4px)',
  largeRadius: 'Large (12px)',
  offsetTitle: 'Offset',
  offsetBtn: 'sideOffset: 16',
  sameWidthTitle: 'Same Width',
  sameWidthBtn: 'Same Width Trigger',
  eventsTitle: 'Events',
  eventsBtn: 'Open / Close Events',
  disabledTitle: 'Disabled',
  disabledBtn: 'Disabled Menu',
  controlledTitle: 'Controlled State',
  controlledBtn: 'Controlled Menu',
  option: 'Menu Option',
  opened: 'Menu opened',
  closed: 'Menu closed',
}

export default function MenuRadiusDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [open, setOpen] = useState(false)

  return (
    <section className="demo-section">
      <div className="flex flex-col gap-4">
        <div>
          <h3 className="demo-title">{t.radiusTitle}</h3>
          <Space wrap size="small">
            <Menu.Root>
              <Menu.Trigger render={<Button color="primary">{t.normalRadius}</Button>} />
              <Menu.Portal>
                <Menu.Positioner align="start">
                  <Menu.Popup radius="normal">
                    <Menu.Item>{t.option} 1</Menu.Item>
                    <Menu.Item>{t.option} 2</Menu.Item>
                    <Menu.Item>{t.option} 3</Menu.Item>
                  </Menu.Popup>
                </Menu.Positioner>
              </Menu.Portal>
            </Menu.Root>

            <Menu.Root>
              <Menu.Trigger render={<Button color="primary">{t.largeRadius}</Button>} />
              <Menu.Portal>
                <Menu.Positioner align="start">
                  <Menu.Popup radius="large">
                    <Menu.Item>{t.option} 1</Menu.Item>
                    <Menu.Item>{t.option} 2</Menu.Item>
                    <Menu.Item>{t.option} 3</Menu.Item>
                  </Menu.Popup>
                </Menu.Positioner>
              </Menu.Portal>
            </Menu.Root>
          </Space>
        </div>

        <div>
          <h3 className="demo-title">{t.offsetTitle}</h3>
          <Menu.Root>
            <Menu.Trigger
              render={
                <Button variant="tonal" color="primary">
                  {t.offsetBtn}
                </Button>
              }
            />
            <Menu.Portal>
              <Menu.Positioner side="bottom" align="start" sideOffset={16}>
                <Menu.Popup radius="large">
                  <Menu.Item>{t.option} 1</Menu.Item>
                  <Menu.Item>{t.option} 2</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        </div>

        <div>
          <h3 className="demo-title">{t.sameWidthTitle}</h3>
          <Menu.Root>
            <Menu.Trigger render={<Button color="primary">{t.sameWidthBtn}</Button>} />
            <Menu.Portal>
              <Menu.Positioner side="bottom" align="start">
                <Menu.Popup className="min-w-[var(--anchor-width)]">
                  <Menu.Item>{t.option} 1</Menu.Item>
                  <Menu.Item>{t.option} 2</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        </div>

        <div>
          <h3 className="demo-title">{t.eventsTitle}</h3>
          <Menu.Root
            onOpenChange={(nextOpen) => {
              if (nextOpen) {
                snackbar.info(t.opened)
              } else {
                snackbar.warning(t.closed)
              }
            }}
          >
            <Menu.Trigger render={<Button variant="outlined">{t.eventsBtn}</Button>} />
            <Menu.Portal>
              <Menu.Positioner align="start">
                <Menu.Popup>
                  <Menu.Item>{t.option} 1</Menu.Item>
                  <Menu.Item>{t.option} 2</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        </div>

        <div>
          <h3 className="demo-title">{t.disabledTitle}</h3>
          <Menu.Root disabled>
            <Menu.Trigger render={<Button disabled>{t.disabledBtn}</Button>} />
            <Menu.Portal>
              <Menu.Positioner align="start">
                <Menu.Popup>
                  <Menu.Item>{t.option}</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        </div>

        <div>
          <h3 className="demo-title">{t.controlledTitle}</h3>
          <Menu.Root open={open} onOpenChange={setOpen}>
            <Menu.Trigger render={<Button color="primary">{t.controlledBtn}</Button>} />
            <Menu.Portal>
              <Menu.Positioner align="start">
                <Menu.Popup radius="large">
                  <Menu.Item onClick={() => setOpen(false)}>{t.option} 1</Menu.Item>
                  <Menu.Item onClick={() => setOpen(false)}>{t.option} 2</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        </div>
      </div>
    </section>
  )
}
