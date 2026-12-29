import { useRef } from 'react'
import type { ReactNode } from 'react'
import { BackTop, Cell } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function BackTopBasicDemo(): ReactNode {
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const t = useDemoLocale(
    {
      title: '回到顶部',
      hint: '向下滚动列表超过 120px 后右下角会出现回到顶部按钮',
      item: '滚动内容',
    },
    {
      title: 'Back to Top',
      hint: 'Scroll past 120px inside this box to reveal the BackTop button',
      item: 'Scroll item',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <p className="demo-status mb-2">{t.hint}</p>
      <div
        ref={scrollRef}
        className="relative h-[280px] overflow-y-auto rounded-2xl border border-outline/30 bg-surface"
      >
        {Array.from({ length: 20 }, (_, idx) => (
          <Cell key={idx} title={`${t.item} #${idx + 1}`} border />
        ))}
        <div className="flex justify-end pr-4 pb-4 sticky bottom-0 pointer-events-none">
          <BackTop
            fixed={false}
            target={() => scrollRef.current}
            visibilityHeight={120}
            duration={300}
            right={0}
            bottom={0}
          />
        </div>
      </div>
    </section>
  )
}
