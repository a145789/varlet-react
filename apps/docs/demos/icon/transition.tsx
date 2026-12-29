import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Icon, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '图标切换动画（点击切换）',
  shrink: '缩放切换',
  fade: '淡入淡出',
  toggle: '切换图标',
}

const EN = {
  title: 'Icon Animation (click to toggle)',
  shrink: 'Shrink',
  fade: 'Fade',
  toggle: 'Toggle Icon',
}

export default function IconTransitionDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [checked, setChecked] = useState(false)
  const iconName = checked ? 'checkbox-marked-circle' : 'information'

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Space align="center" size={[16, 16]}>
        <button
          type="button"
          className="flex cursor-pointer flex-col items-center gap-1 rounded-xl bg-surface-container-low px-4 py-2.5"
          onClick={() => setChecked((prev) => !prev)}
          aria-label={t.shrink}
        >
          <Icon name={iconName} size={30} color="var(--color-primary)" transition={300} />
          <span className="text-[11px] text-on-surface-variant">{t.shrink}</span>
        </button>

        <button
          type="button"
          className="flex cursor-pointer flex-col items-center gap-1 rounded-xl bg-surface-container-low px-4 py-2.5"
          onClick={() => setChecked((prev) => !prev)}
          aria-label={t.fade}
        >
          <Icon
            name={iconName}
            size={30}
            color="var(--color-primary)"
            transition={300}
            animationClassName="opacity-0 transition-opacity"
          />
          <span className="text-[11px] text-on-surface-variant">{t.fade}</span>
        </button>

        <Button
          variant="tonal"
          color="primary"
          size="small"
          onClick={() => setChecked((prev) => !prev)}
        >
          {t.toggle}
        </Button>
      </Space>
    </section>
  )
}
