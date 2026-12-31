import { useState } from 'react'
import type { ReactNode } from 'react'
import { Paper } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  ripple: '水波效果',
  hoverable: '悬停高亮',
  customInteraction: '自定义水波效果/悬停效果',
  interactionState: '交互状态',
  active: '激活状态',
  inactive: '未激活状态',
}

const EN = {
  ripple: 'Ripple Effect',
  hoverable: 'Hoverable',
  customInteraction: 'Custom Ripple / Hover Effect',
  interactionState: 'Interactive States',
  active: 'Active',
  inactive: 'Inactive',
}

export default function PaperInteractionsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [active, setActive] = useState(false)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.ripple}</h3>
        <Paper elevation={2} ripple width={88} height={88} />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.hoverable}</h3>
        <Paper elevation={2} hoverable width={88} height={88} />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.customInteraction}</h3>
        <Paper
          elevation={2}
          width={88}
          height={88}
          ripple={{ color: 'var(--color-primary)' }}
          hoverable={{ color: 'var(--color-primary)' }}
        />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.interactionState}</h3>
        <Paper
          active={active}
          hoverable
          ripple
          elevation={2}
          width={88}
          height={88}
          inline
          className="cursor-pointer items-center justify-center text-xs"
          onClick={() => setActive((prev) => !prev)}
        >
          {active ? t.active : t.inactive}
        </Paper>
      </section>
    </div>
  )
}
