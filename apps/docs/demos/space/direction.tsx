import type { ReactNode } from 'react'
import { Button, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '垂直排列',
  button: '按钮',
}

const EN = {
  title: 'Vertical',
  button: 'Button',
}

export default function SpaceDirectionDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Space direction="column" size="large">
        <Button color="primary">{t.button}1</Button>
        <Button color="primary">{t.button}2</Button>
        <Button color="primary">{t.button}3</Button>
      </Space>
    </section>
  )
}
