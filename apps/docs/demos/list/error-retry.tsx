import { useState } from 'react'
import type { ReactNode } from 'react'
import { Cell, List } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '错误重试',
  itemPrefix: '条目 ',
  errorHint: '加载失败，点击重试',
  done: '加载完毕',
}

const en = {
  sectionTitle: 'Error Retry',
  itemPrefix: 'Item ',
  errorHint: 'Failed to load. Click to retry.',
  done: 'Finished loading',
}

export default function ListErrorRetryDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [items, setItems] = useState<number[]>([1, 2, 3, 4])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const [finished, setFinished] = useState(false)
  const [failedOnce, setFailedOnce] = useState(false)

  const handleLoad = (): void => {
    setLoading(true)
    window.setTimeout(() => {
      if (!failedOnce) {
        setFailedOnce(true)
        setError(true)
        setLoading(false)
        return
      }
      setItems([1, 2, 3, 4, 5, 6, 7, 8])
      setFinished(true)
      setLoading(false)
    }, 500)
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <div className="h-56 overflow-y-auto rounded-xl border border-outline/40 bg-surface-container-low">
        <List
          loading={loading}
          error={error}
          finished={finished}
          errorText={t.errorHint}
          finishedText={t.done}
          onLoad={handleLoad}
          onErrorRetry={() => {
            setError(false)
            handleLoad()
          }}
        >
          {items.map((num) => (
            <Cell key={num} title={`${t.itemPrefix}${num}`} border />
          ))}
        </List>
      </div>
    </section>
  )
}
