import type { ReactNode } from 'react'
import { Button, ButtonGroup, Icon, Menu, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  themeColor: '按钮组主题色',
  splitButton: '按钮拆分',
  customColor: '自定义按钮组颜色',
  button: '按钮',
}

const EN = {
  themeColor: 'Button Group Theme Color',
  splitButton: 'Split Button',
  customColor: 'Custom Button Group Color',
  button: 'Button',
}

export default function ButtonGroupBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.themeColor}</h3>
        <Space size={[10, 10]}>
          <ButtonGroup color="default" elevation={2}>
            <Button>{t.button}</Button>
            <Button>{t.button}</Button>
            <Button>{t.button}</Button>
          </ButtonGroup>

          <ButtonGroup color="primary" elevation={2}>
            <Button>{t.button}</Button>
            <Button>{t.button}</Button>
            <Button>{t.button}</Button>
          </ButtonGroup>
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.splitButton}</h3>
        <Menu.Root>
          <ButtonGroup color="primary" elevation={2}>
            <Button>{t.splitButton}</Button>
            <Menu.Trigger
              render={
                <Button className="px-1.5" aria-label={t.splitButton}>
                  <Icon name="menu-down" size={24} />
                </Button>
              }
            />
          </ButtonGroup>
          <Menu.Portal>
            <Menu.Positioner side="bottom" align="end" sideOffset={6}>
              <Menu.Popup>
                <Menu.Item>{t.splitButton} 1</Menu.Item>
                <Menu.Item>{t.splitButton} 2</Menu.Item>
                <Menu.Item>{t.splitButton} 3</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.customColor}</h3>
        <ButtonGroup
          color="primary"
          elevation={2}
          background="linear-gradient(to bottom right, #6750A4, #D0BCFF)"
          textColor="#fff"
        >
          <Button>{t.button}</Button>
          <Button>{t.button}</Button>
          <Button>{t.button}</Button>
        </ButtonGroup>
      </section>
    </div>
  )
}
