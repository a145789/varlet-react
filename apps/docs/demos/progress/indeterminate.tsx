import type { ReactNode } from 'react'
import { Progress, Space } from 'varlet-react'

export default function ProgressIndeterminateDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Indeterminate</h3>
      <Space direction="column" size="normal">
        <Progress indeterminate color="primary" />
        <Progress indeterminate color="success" lineWidth={6} />
        <div className="demo-row">
          <Progress mode="circle" indeterminate color="primary" />
          <Progress mode="circle" indeterminate color="info" size={48} lineWidth={5} />
          <Progress mode="circle" indeterminate color="warning" size={56} lineWidth={6} />
        </div>
      </Space>
    </section>
  )
}
