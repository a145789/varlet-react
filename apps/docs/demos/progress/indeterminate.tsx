import type { ReactNode } from 'react'
import { Progress, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '不间断动画',
}

const en = {
  sectionTitle: 'Indeterminate Animation',
}

export default function ProgressIndeterminateDemo(): ReactNode {
  const t = useDemoLocale(zh, en)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Space direction="column" size={18}>
        <Progress indeterminate />
        <Progress indeterminate color="info" />
        <Space justify="space-between" align="center" size={20}>
          <Progress mode="circle" indeterminate size={68} />
          <Progress mode="circle" color="info" indeterminate size={68} />
        </Space>
      </Space>
    </section>
  )
}
