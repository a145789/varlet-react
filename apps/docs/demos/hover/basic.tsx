import type { ReactNode } from 'react'
import { Paper, cn, useHover, useRipple } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  styleBinding: '样式绑定',
}

const EN = {
  styleBinding: 'Style Binding',
}

export default function HoverBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const { ref: hoverRef, isHovered } = useHover()
  const rippleRef = useRipple()

  function setRefs(el: HTMLDivElement | null): (() => void) | undefined {
    const cleanHover = hoverRef(el)
    const cleanRipple = rippleRef(el)
    return () => {
      cleanHover?.()
      cleanRipple?.()
    }
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.styleBinding}</h3>
      <Paper
        ref={setRefs}
        elevation={2}
        width={100}
        height={100}
        className={cn(
          'flex cursor-pointer select-none items-center justify-center text-sm transition-colors duration-250',
          isHovered && 'bg-primary text-on-primary',
        )}
      >
        HOVER
      </Paper>
    </section>
  )
}
