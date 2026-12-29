import type { ReactNode } from 'react'
import { Button, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '基本使用',
  button: '按钮',
}

const EN = {
  title: 'Basic Use',
  button: 'Button',
}

export default function SpaceBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Space>
        <Button color="primary">{t.button}1</Button>
        <Button color="primary">{t.button}2</Button>
        <Button color="primary">{t.button}3</Button>
      </Space>
    </section>
  )
}
