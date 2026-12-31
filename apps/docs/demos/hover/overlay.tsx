import type { ReactNode } from 'react'
import { cn, useHover } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  functionBinding: '函数绑定',
}

const EN = {
  functionBinding: 'Function Binding',
}

const CARD_SVG = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="240" viewBox="0 0 480 240"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0ea5e9"/><stop offset="100%" stop-color="#6366f1"/></linearGradient></defs><rect width="480" height="240" fill="url(#bg)"/><circle cx="110" cy="70" r="64" fill="rgba(255,255,255,0.16)"/><circle cx="380" cy="180" r="88" fill="rgba(255,255,255,0.12)"/></svg>',
)}`

export default function HoverOverlayDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const { ref, isHovered } = useHover()

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.functionBinding}</h3>
      <div ref={ref} className="relative h-44 cursor-pointer overflow-hidden rounded-md">
        <img src={CARD_SVG} alt="Hover demo" className="h-full w-full object-cover" />
        <div
          className={cn(
            'absolute inset-0 flex items-center justify-center bg-primary text-[50px] text-on-primary transition-transform duration-300',
            isHovered ? '[transform:translateY(0)]' : '[transform:translateY(100%)]',
          )}
        >
          HOVER
        </div>
      </div>
    </section>
  )
}
