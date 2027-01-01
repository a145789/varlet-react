import type { ReactNode } from 'react'
import { useRipple } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  customColor: '自定义颜色',
  disabledStatus: '禁用状态',
  click: '点击',
}

const EN = {
  customColor: 'Custom Color',
  disabledStatus: 'Disabled Status',
  click: 'Click',
}

export default function RippleCustomColorDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const warningRef = useRipple({ color: 'var(--color-warning)' })
  const disabledRef = useRipple({ disabled: true })

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.customColor}</h3>
        <div
          ref={warningRef}
          role="button"
          tabIndex={0}
          className="shadow-elevation-2 flex h-[100px] cursor-pointer select-none items-center justify-center bg-surface-container-highest text-sm text-on-surface transition-colors duration-250 [-webkit-tap-highlight-color:transparent]"
        >
          {t.click}
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.disabledStatus}</h3>
        <div
          ref={disabledRef}
          role="button"
          tabIndex={0}
          className="shadow-elevation-2 flex h-[100px] cursor-pointer select-none items-center justify-center bg-surface-container-highest text-sm text-on-surface transition-colors duration-250 [-webkit-tap-highlight-color:transparent]"
        >
          {t.click}
        </div>
      </section>
    </div>
  )
}
