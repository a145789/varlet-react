import type { ReactNode } from 'react'
import { cn, useHover } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '悬停遮罩动画',
  cardTitle: 'Material Design 3',
  overlay: '查看详情',
}

const EN = {
  title: 'Hover Mask Reveal',
  cardTitle: 'Material Design 3',
  overlay: 'View Details',
}

const CARD_SVG = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="220" viewBox="0 0 480 220"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0ea5e9"/><stop offset="100%" stop-color="#6366f1"/></linearGradient></defs><rect width="480" height="220" fill="url(#bg)"/><circle cx="110" cy="70" r="64" fill="rgba(255,255,255,0.16)"/><circle cx="380" cy="170" r="88" fill="rgba(255,255,255,0.12)"/></svg>',
)}`

export default function HoverOverlayDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const { ref, isHovered } = useHover()

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div ref={ref} className="relative h-40 cursor-pointer overflow-hidden rounded-xl">
        <img src={CARD_SVG} alt={t.cardTitle} className="h-full w-full object-cover" />
        <div
          className={cn(
            'absolute inset-0 flex items-center justify-center bg-primary/85 text-lg font-semibold text-on-primary transition-[transform,opacity] duration-300',
            isHovered
              ? '[transform:translate3d(0,0,0)] opacity-100'
              : '[transform:translate3d(0,100%,0)] opacity-0',
          )}
        >
          {t.overlay}
        </div>
      </div>
    </section>
  )
}
