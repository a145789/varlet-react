import type { ReactNode } from 'react'
import { Skeleton, Space } from 'varlet-react'

export default function SkeletonBasicDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Basic &amp; Rows</h3>
      <Space direction="column" size="large">
        <Skeleton title rows={3} />
        <Skeleton title titleWidth="40%" rows={3} rowsWidth={['100%', '85%', '60%']} />
        <Skeleton title rows={2} animated={false} />
      </Space>
    </section>
  )
}
