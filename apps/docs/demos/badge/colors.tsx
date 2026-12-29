import type { ReactNode } from 'react'
import { Badge, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '主题色徽标',
}

const EN = {
  title: 'Theme Color Badge',
}

export default function BadgeColorsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Space align="center" size={[12, 16]}>
        <Badge color="default" value={1} />
        <Badge color="primary" value={2} />
        <Badge color="info" value={3} />
        <Badge color="success" value={4} />
        <Badge color="warning" value={5} />
        <Badge color="danger" value={6} />
      </Space>
    </section>
  )
}
