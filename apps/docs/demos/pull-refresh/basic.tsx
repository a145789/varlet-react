import { useState } from 'react'
import type { ReactNode } from 'react'
import { Cell, PullRefresh } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  item: '列表项',
  newItem: '这是新的列表项',
  pulling: '下拉即可刷新...',
  loosing: '释放立即刷新...',
  loading: '正在刷新...',
  success: '刷新成功',
}

const EN = {
  item: 'List Item',
  newItem: 'This is new List Item',
  pulling: 'Pull down to refresh...',
  loosing: 'Release to refresh...',
  loading: 'Refreshing...',
  success: 'Refreshed',
}

const INDICES = Array.from({ length: 30 }, (_, idx) => idx + 1)

export default function PullRefreshBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [refreshing, setRefreshing] = useState(false)
  const [isNew, setIsNew] = useState(false)

  const handleRefresh = (): void => {
    setRefreshing(true)
    window.setTimeout(() => {
      setIsNew((prev) => !prev)
      setRefreshing(false)
    }, 1500)
  }

  return (
    <section className="demo-section">
      <div className="h-[460px] overflow-auto bg-surface">
        <PullRefresh
          refreshing={refreshing}
          onRefresh={handleRefresh}
          successDuration={1500}
          pullingText={t.pulling}
          loosingText={t.loosing}
          loadingText={t.loading}
          successText={t.success}
        >
          {INDICES.map((index) => (
            <Cell key={index} border>
              {`${isNew ? t.newItem : t.item} ${index}`}
            </Cell>
          ))}
        </PullRefresh>
      </div>
    </section>
  )
}
