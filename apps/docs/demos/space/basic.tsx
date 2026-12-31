import type { ReactNode } from 'react'
import { Button, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '基本使用',
}

const EN = {
  title: 'Basic Use',
}

export default function SpaceBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Space>
        <Button>Button1</Button>
        <Button>Button2</Button>
        <Button>Button3</Button>
      </Space>
    </section>
  )
}
