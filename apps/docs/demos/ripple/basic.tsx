import type { ReactNode } from 'react'
import { useRipple } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basicUsage: '基本使用',
  click: '点击',
}

const EN = {
  basicUsage: 'Basic Usage',
  click: 'Click',
}

export default function RippleBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const rippleRef = useRipple()

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.basicUsage}</h3>
      <div
        ref={rippleRef}
        role="button"
        tabIndex={0}
        className="shadow-elevation-2 flex h-[100px] cursor-pointer select-none items-center justify-center bg-surface-container-highest text-sm text-on-surface transition-colors duration-250 [-webkit-tap-highlight-color:transparent]"
      >
        {t.click}
      </div>
    </section>
  )
}
