import type { ReactNode } from 'react'
import { Button, ButtonGroup, Icon, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  modes: '按钮组模式',
  button: '按钮',
}

const EN = {
  modes: 'Button Group Mode',
  button: 'Button',
}

export default function ButtonGroupModesDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.modes}</h3>
      <Space direction="column" size={14}>
        <ButtonGroup color="primary" mode="text">
          <Button>{t.button}</Button>
          <Button>{t.button}</Button>
          <Button>{t.button}</Button>
        </ButtonGroup>

        <ButtonGroup color="primary" mode="outline">
          <Button>{t.button}</Button>
          <Button>{t.button}</Button>
          <Button>{t.button}</Button>
        </ButtonGroup>

        <ButtonGroup mode="tonal">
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

        <ButtonGroup color="primary" elevation={2}>
          <Button>{t.button}</Button>
          <Button>{t.button}</Button>
          <Button>{t.button}</Button>
        </ButtonGroup>
      </Space>
    </section>
  )
}
