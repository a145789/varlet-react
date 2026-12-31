import type { ReactNode } from 'react'
import { Skeleton, useInView } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '配合 Skeleton 骨架屏',
  content: '进入视口时展示真实内容，离开视口时恢复骨架屏占位。',
}

const EN = {
  title: 'With Skeleton',
  content: 'Renders content while in view and falls back to Skeleton outside the viewport.',
}

export default function LazyPlaceholderDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const { ref, isInView } = useInView({ once: false, threshold: 0.2 })

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div ref={ref} className="min-h-14 py-2">
        {isInView ? (
          <p className="m-0 text-sm text-on-surface">{t.content}</p>
        ) : (
          <Skeleton rows={2} />
        )}
      </div>
    </section>
  )
}
