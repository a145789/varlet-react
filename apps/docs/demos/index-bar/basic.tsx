import { useState } from 'react'
import type { ReactNode } from 'react'
import { Cell, IndexAnchor, IndexBar } from 'varlet-react'
import type { IndexBarValue } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const SECTIONS: { index: string; items: string[] }[] = [
  { index: 'A', items: ['Apple', 'Apricot', 'Avocado'] },
  { index: 'B', items: ['Banana', 'Blackberry', 'Blueberry'] },
  { index: 'C', items: ['Cherry', 'Coconut', 'Cranberry'] },
  { index: 'D', items: ['Date', 'Dragonfruit', 'Durian'] },
  { index: 'E', items: ['Elderberry', 'Entawak'] },
]

export default function IndexBarBasicDemo(): ReactNode {
  const [active, setActive] = useState<IndexBarValue>('A')
  const t = useDemoLocale(
    {
      title: '基础用法与拖拽索引',
      activeIndex: '当前索引',
      hint: '滚动列表或拖拽右侧索引栏快速定位',
    },
    {
      title: 'Basic Usage & Rail Scrubbing',
      activeIndex: 'Active index',
      hint: 'Scroll the list or scrub the right index rail to jump',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <p className="demo-status mb-2">
        {t.activeIndex}: {String(active)} · {t.hint}
      </p>
      <div className="relative h-[320px] overflow-y-auto rounded-2xl border border-outline/30 bg-surface">
        <IndexBar listPosition="absolute" onChange={setActive}>
          {SECTIONS.map((section) => (
            <div key={section.index}>
              <IndexAnchor index={section.index}>{section.index}</IndexAnchor>
              {section.items.map((item) => (
                <Cell key={item} title={item} border />
              ))}
            </div>
          ))}
        </IndexBar>
      </div>
    </section>
  )
}
