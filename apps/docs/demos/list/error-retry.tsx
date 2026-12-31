import { useState } from 'react'
import type { ReactNode } from 'react'
import { Cell, List } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '加载失败',
  itemPrefix: '列表项: ',
  loadingText: '正在努力输出',
  errorHint: '出错了出错了',
  done: '一滴都没有了',
}

const en = {
  sectionTitle: 'Load Fail',
  itemPrefix: 'List Item: ',
  loadingText: 'loading QAQ',
  errorHint: 'error TNT',
  done: 'finished ORZ',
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
      <div className="h-56 overflow-y-auto border-y border-outline-variant/60">
        <List
          loading={loading}
          error={error}
          finished={finished}
          loadingText={t.loadingText}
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
