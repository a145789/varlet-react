import type { ReactNode } from 'react'
import { Badge, Space } from '@clencat/varlet-react'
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
        <Badge color="default" value={0} />
        <Badge color="primary" value={0} />
        <Badge color="info" value={0} />
        <Badge color="success" value={0} />
        <Badge color="warning" value={0} />
        <Badge color="danger" value={0} />
      </Space>
    </section>
  )
}
