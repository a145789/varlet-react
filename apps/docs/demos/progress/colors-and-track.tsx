import type { ReactNode } from 'react'
import { Progress, Space } from 'varlet-react'

export default function ProgressColorsAndTrackDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Colors &amp; Track</h3>
      <Space direction="column" size="normal">
        <Progress value={25} color="primary" label />
        <Progress value={40} color="info" label />
        <Progress value={60} color="success" label />
        <Progress value={75} color="warning" label />
        <Progress value={90} color="danger" label />
        <Progress value={55} color="#009688" trackColor="#e0f2f1" lineWidth={8} label />
        <Progress value={50} color="primary" track={false} lineWidth={6} />
      </Space>
    </section>
  )
}
