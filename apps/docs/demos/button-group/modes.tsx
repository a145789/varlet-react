import type { ReactNode } from 'react'
import { Button, ButtonGroup, Icon, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  textMode: '文本模式',
  iconMode: '图标容器模式',
  opt1: '选项一',
  opt2: '选项二',
  opt3: '选项三',
}

const EN = {
  textMode: 'Text Mode',
  iconMode: 'Icon Container Mode',
  opt1: 'Option 1',
  opt2: 'Option 2',
  opt3: 'Option 3',
}

export default function ButtonGroupModesDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.textMode}</h3>
        <Space direction="column" size={12}>
          <ButtonGroup mode="text" color="primary">
            <Button>{t.opt1}</Button>
            <Button>{t.opt2}</Button>
            <Button>{t.opt3}</Button>
          </ButtonGroup>
          <ButtonGroup mode="text" color="default">
            <Button>{t.opt1}</Button>
            <Button>{t.opt2}</Button>
            <Button>{t.opt3}</Button>
          </ButtonGroup>
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.iconMode}</h3>
        <ButtonGroup mode="icon-container" variant="tonal" color="primary">
          <Button aria-label="Home">
            <Icon name="home" />
          </Button>
          <Button aria-label="Heart">
            <Icon name="heart" />
          </Button>
          <Button aria-label="Star">
            <Icon name="star" />
          </Button>
        </ButtonGroup>
      </section>
    </div>
  )
}
