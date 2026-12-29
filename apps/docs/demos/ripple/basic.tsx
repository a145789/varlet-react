import type { ReactNode } from 'react'
import { useRipple } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '基础用法',
  hint: '点击或按 Enter / Space 触发水波纹',
}

const EN = {
  title: 'Basic Usage',
  hint: 'Click or press Enter / Space for ripple',
}

export default function RippleBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const rippleRef = useRipple()

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div
        ref={rippleRef}
        role="button"
        tabIndex={0}
        className="var-elevation-2 flex h-24 cursor-pointer select-none items-center justify-center rounded-lg bg-surface-container-highest text-sm font-medium text-on-surface"
      >
        {t.hint}
      </div>
    </section>
  )
}
