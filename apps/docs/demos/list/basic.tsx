import { useState } from 'react'
import type { ReactNode } from 'react'
import { Cell, List } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '基本使用',
  itemPrefix: '列表项 ',
  finished: '已加载全部数据',
}

const en = {
  sectionTitle: 'Basic Usage',
  itemPrefix: 'List Item ',
  finished: 'All items loaded',
}

export default function ListBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [items, setItems] = useState<number[]>(() => Array.from({ length: 6 }, (_, i) => i + 1))
  const [loading, setLoading] = useState(false)
  const [finished, setFinished] = useState(false)

  const handleLoad = (): void => {
    setLoading(true)
    window.setTimeout(() => {
      setItems((prev) => {
        const nextLen = prev.length + 4
        const next = Array.from({ length: nextLen }, (_, i) => i + 1)
        if (nextLen >= 18) {
          setFinished(true)
        }
        return next
      })
      setLoading(false)
    }, 600)
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <div className="h-64 overflow-y-auto rounded-xl border border-outline/40 bg-surface-container-low">
        <List
          loading={loading}
          finished={finished}
          finishedText={t.finished}
          offset={40}
          onLoad={handleLoad}
        >
          {items.map((num) => (
            <Cell key={num} title={`${t.itemPrefix}${num}`} border />
          ))}
        </List>
      </div>
    </section>
  )
}
