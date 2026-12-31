import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Menu, Space, snackbar } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  radiusTitle: '圆角',
  normalRadius: '常规圆角',
  largeRadius: '大圆角',
  offsetTitle: '偏移量',
  sameWidthTitle: '与触发元素同宽',
  eventsTitle: '注册事件',
  disabledTitle: '禁用菜单',
  controlledTitle: '受控状态',
  option: '菜单项',
}

const en = {
  radiusTitle: 'Radius',
  normalRadius: 'Normal Radius',
  largeRadius: 'Large Radius',
  offsetTitle: 'Offset',
  sameWidthTitle: 'Same Width As Trigger Element',
  eventsTitle: 'Events',
  disabledTitle: 'Disabled',
  controlledTitle: 'Controlled',
  option: 'Menu Option',
}

export default function MenuRadiusDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [open, setOpen] = useState(false)

  return (
    <div className="flex flex-col gap-4">
      <section className="demo-section">
        <h3 className="demo-title">{t.radiusTitle}</h3>
        <Space wrap size="small">
          <Menu.Root>
            <Menu.Trigger render={<Button color="primary">{t.normalRadius}</Button>} />
            <Menu.Portal>
              <Menu.Positioner align="start">
                <Menu.Popup radius="normal">
                  <Menu.Item>{t.option}</Menu.Item>
                  <Menu.Item>{t.option}</Menu.Item>
                  <Menu.Item>{t.option}</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>

          <Menu.Root>
            <Menu.Trigger render={<Button color="primary">{t.largeRadius}</Button>} />
            <Menu.Portal>
              <Menu.Positioner align="start">
                <Menu.Popup radius="large">
                  <Menu.Item>{t.option}</Menu.Item>
                  <Menu.Item>{t.option}</Menu.Item>
                  <Menu.Item>{t.option}</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.offsetTitle}</h3>
        <div>
          <Menu.Root>
            <Menu.Trigger render={<Button color="primary">{t.offsetTitle}</Button>} />
            <Menu.Portal>
              <Menu.Positioner side="bottom" align="start" sideOffset={16}>
                <Menu.Popup radius="large">
                  <Menu.Item>{t.option}</Menu.Item>
                  <Menu.Item>{t.option}</Menu.Item>
                  <Menu.Item>{t.option}</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.sameWidthTitle}</h3>
        <div>
          <Menu.Root>
            <Menu.Trigger render={<Button color="primary">{t.sameWidthTitle}</Button>} />
            <Menu.Portal>
              <Menu.Positioner side="bottom" align="start">
                <Menu.Popup className="min-w-[var(--anchor-width)]">
                  <Menu.Item>{t.option}</Menu.Item>
                  <Menu.Item>{t.option}</Menu.Item>
                  <Menu.Item>{t.option}</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.eventsTitle}</h3>
        <div>
          <Menu.Root
            onOpenChange={(nextOpen) => {
              if (nextOpen) {
                snackbar.info('open')
              } else {
                snackbar.warning('close')
              }
            }}
          >
            <Menu.Trigger render={<Button color="primary">{t.eventsTitle}</Button>} />
            <Menu.Portal>
              <Menu.Positioner align="start">
                <Menu.Popup>
                  <Menu.Item>{t.option}</Menu.Item>
                  <Menu.Item>{t.option}</Menu.Item>
                  <Menu.Item>{t.option}</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.disabledTitle}</h3>
        <div>
          <Menu.Root disabled>
            <Menu.Trigger render={<Button disabled>{t.disabledTitle}</Button>} />
            <Menu.Portal>
              <Menu.Positioner align="start">
                <Menu.Popup>
                  <Menu.Item>{t.option}</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.controlledTitle}</h3>
        <div>
          <Menu.Root open={open} onOpenChange={setOpen}>
            <Menu.Trigger render={<Button color="primary">{t.controlledTitle}</Button>} />
            <Menu.Portal>
              <Menu.Positioner align="start">
                <Menu.Popup radius="large">
                  <Menu.Item onClick={() => setOpen(false)}>{t.option}</Menu.Item>
                  <Menu.Item onClick={() => setOpen(false)}>{t.option}</Menu.Item>
                  <Menu.Item onClick={() => setOpen(false)}>{t.option}</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        </div>
      </section>
    </div>
  )
}
