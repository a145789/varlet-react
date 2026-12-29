import { useState } from 'react'
import type { ReactNode } from 'react'
import { Paper, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '水波纹、悬停与激活态',
  ripple: '点击水波纹',
  hover: '悬停高亮',
  active: '已激活',
  inactive: '点击切换',
}

const EN = {
  title: 'Ripple, Hover & Active',
  ripple: 'Ripple',
  hover: 'Hoverable',
  active: 'Active',
  inactive: 'Tap to toggle',
}

export default function PaperInteractionsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [active, setActive] = useState(false)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Space size={12}>
        <Paper
          elevation={2}
          ripple
          width={92}
          height={76}
          inline
          className="items-center justify-center px-2 text-center text-xs"
        >
          {t.ripple}
        </Paper>
        <Paper
          elevation={2}
          hoverable={{ color: 'var(--color-primary)' }}
          ripple={{ color: 'var(--color-primary)' }}
          width={92}
          height={76}
          inline
          className="items-center justify-center px-2 text-center text-xs"
        >
          {t.hover}
        </Paper>
        <Paper
          elevation={2}
          hoverable
          ripple
          active={active}
          onClick={() => setActive((prev) => !prev)}
          width={92}
          height={76}
          inline
          className="items-center justify-center px-2 text-center text-xs font-medium"
        >
          {active ? t.active : t.inactive}
        </Paper>
      </Space>
    </section>
  )
}
