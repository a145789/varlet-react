import { useState } from 'react'
import type { ReactNode } from 'react'
import { Cell, PullRefresh } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function PullRefreshBasicDemo(): ReactNode {
  const [refreshing, setRefreshing] = useState(false)
  const [count, setCount] = useState(0)
  const t = useDemoLocale(
    {
      title: '下拉刷新',
      pulling: '下拉即可刷新...',
      loosing: '释放立即刷新...',
      loading: '正在刷新...',
      success: '刷新成功',
      count: '刷新次数',
      row: '动态内容',
    },
    {
      title: 'Pull to Refresh',
      pulling: 'Pull down to refresh...',
      loosing: 'Release to refresh...',
      loading: 'Refreshing...',
      success: 'Refreshed!',
      count: 'Refresh count',
      row: 'Feed item',
    },
  )

  const handleRefresh = (): void => {
    setRefreshing(true)
    window.setTimeout(() => {
      setCount((prev) => prev + 1)
      setRefreshing(false)
    }, 900)
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="overflow-hidden rounded-2xl border border-outline/30 bg-surface">
        <PullRefresh
          refreshing={refreshing}
          onRefresh={handleRefresh}
          pullingText={t.pulling}
          loosingText={t.loosing}
          loadingText={t.loading}
          successText={t.success}
        >
          <div className="min-h-[240px]">
            <Cell title={`${t.count}: ${count}`} border />
            {Array.from({ length: 5 }, (_, idx) => (
              <Cell key={idx} title={`${t.row} ${idx + 1}`} border />
            ))}
          </div>
        </PullRefresh>
      </div>
    </section>
  )
}
