import { useState } from 'react'
import type { ReactNode } from 'react'
import { Icon, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '图标切换动画 (点击切换)',
}

const EN = {
  title: 'Icon Animation',
}

export default function IconTransitionDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [checked, setChecked] = useState(false)
  const iconName = checked ? 'checkbox-marked-circle' : 'information'

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Space align="center" size={[12, 12]}>
        <Icon
          name={iconName}
          size={30}
          color="var(--color-primary)"
          transition={300}
          role="button"
          tabIndex={0}
          aria-label="Toggle icon"
          className="cursor-pointer"
          onClick={() => setChecked((prev) => !prev)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              setChecked((prev) => !prev)
            }
          }}
        />
        <Icon
          name={iconName}
          size={30}
          color="var(--color-primary)"
          transition={300}
          animationClassName="opacity-0 transition-opacity"
          role="button"
          tabIndex={0}
          aria-label="Toggle icon fade"
          className="cursor-pointer"
          onClick={() => setChecked((prev) => !prev)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              setChecked((prev) => !prev)
            }
          }}
        />
      </Space>
    </section>
  )
}
