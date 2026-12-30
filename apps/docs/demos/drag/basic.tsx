import { useRef } from 'react'
import type { ReactNode } from 'react'
import { Button, Drag } from 'varlet-react'
import type { DragHandle } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function DragBasicDemo(): ReactNode {
  const dragBasicRef = useRef<DragHandle | null>(null)
  const dragDirectionRef = useRef<DragHandle | null>(null)
  const dragAttractXRef = useRef<DragHandle | null>(null)
  const dragAttractYRef = useRef<DragHandle | null>(null)
  const dragAttractXYRef = useRef<DragHandle | null>(null)
  const dragBoundaryRef = useRef<DragHandle | null>(null)

  const t = useDemoLocale(
    {
      basicTitle: '基本使用',
      basic: '自由拖拽',
      directionTitle: '拖拽方向（direction）',
      dirX: '仅 X 轴',
      dirY: '仅 Y 轴',
      attractionTitle: '吸附方向（attraction）',
      attractX: 'X 轴吸附',
      attractY: 'Y 轴吸附',
      attractXY: 'XY 轴吸附',
      disabledTitle: '禁用状态',
      disabled: '不可拖拽',
      boundaryTitle: '拖拽边界（boundary）',
      boundary: '内缩 16px',
      resetTitle: '重置位置',
      reset: '重置全部',
    },
    {
      basicTitle: 'Basic Use',
      basic: 'Drag Me',
      directionTitle: 'Direction',
      dirX: 'X Axis',
      dirY: 'Y Axis',
      attractionTitle: 'Attraction',
      attractX: 'Attract X',
      attractY: 'Attract Y',
      attractXY: 'Attract XY',
      disabledTitle: 'Disabled',
      disabled: 'Disabled',
      boundaryTitle: 'Boundary',
      boundary: 'Inset 16px',
      resetTitle: 'Reset',
      reset: 'Reset All',
    },
  )

  function resetAll(): void {
    dragBasicRef.current?.reset()
    dragDirectionRef.current?.reset()
    dragAttractXRef.current?.reset()
    dragAttractYRef.current?.reset()
    dragAttractXYRef.current?.reset()
    dragBoundaryRef.current?.reset()
  }

  return (
    <section className="demo-section">
      <div className="flex flex-col gap-5">
        <div>
          <h3 className="demo-title">{t.basicTitle}</h3>
          <div className="relative h-[120px] w-full overflow-hidden rounded-2xl border border-dashed border-outline bg-surface-container-low p-3">
            <Drag ref={dragBasicRef} direction="xy">
              <Button color="primary" size="small">
                {t.basic}
              </Button>
            </Drag>
          </div>
        </div>

        <div>
          <h3 className="demo-title">{t.directionTitle}</h3>
          <div className="relative flex h-[120px] w-full items-start gap-3 overflow-hidden rounded-2xl border border-dashed border-outline bg-surface-container-low p-3">
            <Drag ref={dragDirectionRef} direction="x">
              <Button color="primary" size="small">
                {t.dirX}
              </Button>
            </Drag>
            <Drag direction="y">
              <Button variant="tonal" color="primary" size="small">
                {t.dirY}
              </Button>
            </Drag>
          </div>
        </div>

        <div>
          <h3 className="demo-title">{t.attractionTitle}</h3>
          <div className="relative flex h-[140px] w-full flex-wrap items-start gap-3 overflow-hidden rounded-2xl border border-dashed border-outline bg-surface-container-low p-3">
            <Drag ref={dragAttractXRef} attraction="x">
              <Button color="primary" size="small">
                {t.attractX}
              </Button>
            </Drag>
            <Drag ref={dragAttractYRef} attraction="y">
              <Button variant="tonal" color="primary" size="small">
                {t.attractY}
              </Button>
            </Drag>
            <Drag ref={dragAttractXYRef} attraction="xy">
              <Button variant="outlined" color="primary" size="small">
                {t.attractXY}
              </Button>
            </Drag>
          </div>
        </div>

        <div>
          <h3 className="demo-title">{t.disabledTitle}</h3>
          <div className="relative h-[80px] w-full overflow-hidden rounded-2xl border border-dashed border-outline bg-surface-container-low p-3">
            <Drag disabled attraction="x">
              <Button color="primary" size="small" disabled>
                {t.disabled}
              </Button>
            </Drag>
          </div>
        </div>

        <div>
          <h3 className="demo-title">{t.boundaryTitle}</h3>
          <div className="relative h-[140px] w-full overflow-hidden rounded-2xl border border-dashed border-outline bg-surface-container-low p-4">
            <Drag
              ref={dragBoundaryRef}
              attraction="x"
              boundary={{ top: 16, right: 16, bottom: 16, left: 16 }}
            >
              <Button color="primary" size="small">
                {t.boundary}
              </Button>
            </Drag>
          </div>
        </div>

        <div>
          <h3 className="demo-title">{t.resetTitle}</h3>
          <Button color="primary" onClick={resetAll}>
            {t.reset}
          </Button>
        </div>
      </div>
    </section>
  )
}
