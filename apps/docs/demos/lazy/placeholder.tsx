import type { ReactNode } from 'react'
import { Skeleton, useInView } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '配合 Skeleton 骨架屏（可重复观测）',
  inView: '当前可见',
  outView: '已离开视口',
  content: '当元素进入或离开视口时，useInView({ once: false }) 会实时更新状态。',
}

const EN = {
  title: 'With Skeleton & once={false}',
  inView: 'In View',
  outView: 'Out of View',
  content:
    'useInView({ once: false }) reacts continuously as the element enters and leaves the viewport.',
}

export default function LazyPlaceholderDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const { ref, isInView } = useInView({ once: false, threshold: 0.2 })

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div ref={ref} className="rounded-xl border border-outline/40 bg-surface-container-low p-4">
        <div className="mb-2 text-xs font-medium text-primary">
          {isInView ? t.inView : t.outView}
        </div>
        {isInView ? (
          <p className="m-0 text-sm leading-relaxed text-on-surface">{t.content}</p>
        ) : (
          <Skeleton rows={2} />
        )}
      </div>
    </section>
  )
}
