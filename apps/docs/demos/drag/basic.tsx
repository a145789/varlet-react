import { useRef } from 'react'
import type { ReactNode } from 'react'
import { Button, Drag } from '@clencat/varlet-react'
import type { DragHandle } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basicUse: '基本使用',
  direction: '拖拽方向',
  attraction: '吸附方向',
  xAttraction: '水平吸附',
  yAttraction: '垂直吸附',
  disabled: '禁用',
  boundary: '拖拽区域',
  reset: '重置位置',
}

const EN = {
  basicUse: 'Basic Use',
  direction: 'Direction',
  attraction: 'Attraction Direction',
  xAttraction: 'X Attraction',
  yAttraction: 'Y Attraction',
  disabled: 'Disabled',
  boundary: 'Boundary',
  reset: 'Reset Position',
}

export default function DragBasicDemo(): ReactNode {
  const dragRef = useRef<DragHandle | null>(null)
  const drag2Ref = useRef<DragHandle | null>(null)
  const drag3Ref = useRef<DragHandle | null>(null)
  const drag4Ref = useRef<DragHandle | null>(null)
  const drag5Ref = useRef<DragHandle | null>(null)
  const t = useDemoLocale(ZH, EN)

  function resetAll(): void {
    dragRef.current?.reset()
    drag2Ref.current?.reset()
    drag3Ref.current?.reset()
    drag4Ref.current?.reset()
    drag5Ref.current?.reset()
  }

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.basicUse}</h3>
        <div className="relative h-[108px] w-full overflow-hidden rounded-lg border border-dashed border-outline-variant bg-surface-container-low p-3">
          <Drag ref={dragRef}>
            <Button color="primary">{t.basicUse}</Button>
          </Drag>
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.direction}</h3>
        <div className="relative h-[96px] w-full overflow-hidden rounded-lg border border-dashed border-outline-variant bg-surface-container-low p-3">
          <Drag ref={drag2Ref} direction="x">
            <Button color="primary">{t.direction}</Button>
          </Drag>
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.attraction}</h3>
        <div className="relative flex h-[120px] w-full items-start gap-3 overflow-hidden rounded-lg border border-dashed border-outline-variant bg-surface-container-low p-3">
          <Drag ref={drag3Ref} attraction="x">
            <Button color="primary">{t.xAttraction}</Button>
          </Drag>
          <Drag ref={drag4Ref} attraction="y">
            <Button color="primary">{t.yAttraction}</Button>
          </Drag>
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.disabled}</h3>
        <div className="relative h-[80px] w-full overflow-hidden rounded-lg border border-dashed border-outline-variant bg-surface-container-low p-3">
          <Drag disabled attraction="x">
            <Button color="primary" disabled>
              {t.disabled}
            </Button>
          </Drag>
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.boundary}</h3>
        <div className="relative h-[128px] w-full overflow-hidden rounded-lg border border-dashed border-outline-variant bg-surface-container-low p-4">
          <Drag
            ref={drag5Ref}
            attraction="x"
            boundary={{ top: 15, right: 15, bottom: 15, left: 15 }}
          >
            <Button color="primary">{t.boundary}</Button>
          </Drag>
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.reset}</h3>
        <Button color="primary" onClick={resetAll}>
          {t.reset}
        </Button>
      </section>
    </div>
  )
}
