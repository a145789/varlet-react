import type { ReactNode } from 'react'
import { Skeleton, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  basicUsage: '基本使用',
  displayTitle: '显示标题',
  customRowsWidth: '自定义段落宽度',
  staticSkeleton: '关闭脉冲动画',
}

const en = {
  basicUsage: 'Basic Usage',
  displayTitle: 'Display Title',
  customRowsWidth: 'Custom Rows Width',
  staticSkeleton: 'Without Animation',
}

export default function SkeletonBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)

  return (
    <section className="demo-section">
      <Space direction="column" size={16}>
        <div>
          <h3 className="demo-title">{t.basicUsage}</h3>
          <Skeleton />
        </div>
        <div>
          <h3 className="demo-title">{t.displayTitle}</h3>
          <Skeleton title />
        </div>
        <div>
          <h3 className="demo-title">{t.customRowsWidth}</h3>
          <Skeleton title rows={3} rowsWidth={['200px', '100px', '50px']} />
        </div>
        <div>
          <h3 className="demo-title">{t.staticSkeleton}</h3>
          <Skeleton title rows={2} animated={false} />
        </div>
      </Space>
    </section>
  )
}
