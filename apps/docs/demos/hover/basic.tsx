import type { ReactNode } from 'react'
import { cn, useHover } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '基础悬停样式切换',
  idle: '将鼠标移到此处',
  hovered: '悬停中',
}

const EN = {
  title: 'Basic Hover Styling',
  idle: 'Hover over this card',
  hovered: 'Hovering!',
}

export default function HoverBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const { ref, isHovered } = useHover()

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div
        ref={ref}
        className={cn(
          'var-elevation-2 flex h-28 cursor-pointer select-none items-center justify-center rounded-xl text-sm font-medium transition-colors duration-200',
          isHovered ? 'bg-primary text-on-primary' : 'bg-surface-container-highest text-on-surface',
        )}
      >
        {isHovered ? t.hovered : t.idle}
      </div>
    </section>
  )
}
