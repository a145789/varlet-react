import type { ReactNode } from 'react'
import { Button, ButtonGroup, Icon, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  sizes: '按钮组尺寸',
  vertical: '按钮组竖直排列',
  button: '按钮',
}

const EN = {
  sizes: 'Button Group Size',
  vertical: 'Vertical Button Group',
  button: 'Button',
}

export default function ButtonGroupDirectionSizeDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.sizes}</h3>
        <Space size={[10, 10]}>
          <ButtonGroup size="normal" color="primary" elevation={2}>
            <Button>{t.button}</Button>
            <Button>{t.button}</Button>
            <Button>{t.button}</Button>
          </ButtonGroup>

          <ButtonGroup size="large" color="primary" elevation={2}>
            <Button>{t.button}</Button>
            <Button>{t.button}</Button>
            <Button>{t.button}</Button>
          </ButtonGroup>
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.vertical}</h3>
        <Space size={[16, 16]}>
          <ButtonGroup color="primary" mode="text" direction="column">
            <Button>{t.button}</Button>
            <Button>{t.button}</Button>
            <Button>{t.button}</Button>
          </ButtonGroup>

          <ButtonGroup color="primary" mode="outline" direction="column">
            <Button>{t.button}</Button>
            <Button>{t.button}</Button>
            <Button>{t.button}</Button>
          </ButtonGroup>

          <ButtonGroup mode="tonal" direction="column">
            <Button color="warning" aria-label="Warning">
              <Icon name="warning" />
            </Button>
            <Button color="info" aria-label="Information">
              <Icon name="information" />
            </Button>
            <Button color="success" aria-label="Check">
              <Icon name="check" />
            </Button>
          </ButtonGroup>

          <ButtonGroup color="primary" direction="column" elevation={2}>
            <Button>{t.button}</Button>
            <Button>{t.button}</Button>
            <Button>{t.button}</Button>
          </ButtonGroup>
        </Space>
      </section>
    </div>
  )
}
