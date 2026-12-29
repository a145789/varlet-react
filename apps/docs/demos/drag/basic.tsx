import { useRef } from 'react'
import type { ReactNode } from 'react'
import { Button, Drag } from 'varlet-react'
import type { DragHandle } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function DragBasicDemo(): ReactNode {
  const dragRef = useRef<DragHandle | null>(null)
  const t = useDemoLocale(
    {
      title: '边界拖拽与边缘吸附',
      free: '自由拖拽',
      snap: 'X 轴吸附',
      reset: '重置位置',
    },
    {
      title: 'Bounded Drag & Edge Attraction',
      free: 'Drag Me',
      snap: 'Snap X',
      reset: 'Reset',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="mb-3">
        <Button size="small" variant="tonal" onClick={() => dragRef.current?.reset()}>
          {t.reset}
        </Button>
      </div>
      <div className="relative h-[220px] w-full overflow-hidden rounded-2xl border border-dashed border-outline bg-surface-container-low p-3">
        <Drag
          ref={dragRef}
          boundary={{ top: 12, right: 12, bottom: 12, left: 12 }}
          className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-on-primary shadow-md"
        >
          {t.free}
        </Drag>
        <div className="mt-4">
          <Drag
            direction="x"
            attraction="x"
            boundary={{ top: 12, right: 12, bottom: 12, left: 12 }}
            className="rounded-full bg-primary-container px-4 py-2 text-sm font-medium text-on-primary-container shadow-sm"
          >
            {t.snap}
          </Drag>
        </div>
      </div>
    </section>
  )
}
