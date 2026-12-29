import type { ReactNode } from 'react'
import { Progress, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '其他样式与轨道',
}

const en = {
  sectionTitle: 'Other Style & Track',
}

export default function ProgressColorsAndTrackDemo(): ReactNode {
  const t = useDemoLocale(zh, en)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Space direction="column" size={18}>
        <Progress value={40} color="linear-gradient(131.53deg, #3fecff 0%, #6149f6 100%)" />
        <Progress value={40} color="info" />
        <Progress value={60} color="success" />
        <Progress value={70} color="warning" />
        <Progress value={85} color="danger" />
        <Progress value={80} lineWidth={8} color="#ff9f00" trackColor="#f5cb90" />
      </Space>
    </section>
  )
}
