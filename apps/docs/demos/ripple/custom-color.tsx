import type { ReactNode } from 'react'
import { Space, useRipple } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  custom: '自定义波纹颜色',
  disabled: '禁用状态',
  warning: '警告色波纹',
  primary: '主色波纹',
  off: '已禁用水波纹',
}

const EN = {
  custom: 'Custom Ripple Color',
  disabled: 'Disabled Ripple',
  warning: 'Warning Ripple',
  primary: 'Primary Ripple',
  off: 'Ripple Disabled',
}

export default function RippleCustomColorDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const warningRef = useRipple({ color: 'var(--color-warning)' })
  const primaryRef = useRipple({ color: 'var(--color-primary)' })
  const disabledRef = useRipple({ disabled: true })

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.custom}</h3>
        <Space direction="column" size={12}>
          <div
            ref={warningRef}
            role="button"
            tabIndex={0}
            className="var-elevation-2 flex h-20 cursor-pointer select-none items-center justify-center rounded-lg bg-surface-container-highest text-sm text-on-surface"
          >
            {t.warning}
          </div>
          <div
            ref={primaryRef}
            role="button"
            tabIndex={0}
            className="var-elevation-2 flex h-20 cursor-pointer select-none items-center justify-center rounded-lg bg-surface-container-highest text-sm text-on-surface"
          >
            {t.primary}
          </div>
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.disabled}</h3>
        <div
          ref={disabledRef}
          role="button"
          tabIndex={0}
          className="var-elevation-2 flex h-20 cursor-pointer select-none items-center justify-center rounded-lg bg-surface-container-highest text-sm text-on-surface-variant"
        >
          {t.off}
        </div>
      </section>
    </div>
  )
}
