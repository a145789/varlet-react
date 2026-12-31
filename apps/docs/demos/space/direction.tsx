import type { ReactNode } from 'react'
import { Button, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '垂直',
}

const EN = {
  title: 'Vertical',
}

export default function SpaceDirectionDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Space direction="column" size="large">
        <Button>Button1</Button>
        <Button>Button2</Button>
        <Button>Button3</Button>
      </Space>
    </section>
  )
}
