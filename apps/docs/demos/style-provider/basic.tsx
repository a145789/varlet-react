import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Space, StyleProvider, Switch } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '局部主题变量覆盖',
  toggle: '切换成功色主题',
  reset: '恢复默认主题',
  label: '启用新主题',
  status: '当前主题：',
  active: '自定义（Success）',
  normal: '默认（Primary）',
  action: '主操作按钮',
}

const EN = {
  title: 'Scoped Theme Variable Override',
  toggle: 'Apply Success Theme',
  reset: 'Reset Default Theme',
  label: 'Enable Theme',
  status: 'Current theme: ',
  active: 'Custom (Success)',
  normal: 'Default (Primary)',
  action: 'Primary Action',
}

const SUCCESS_VARS = {
  '--color-primary': 'var(--color-success)',
  '--color-on-primary': 'var(--color-on-success)',
  '--color-primary-container': 'var(--color-success-container)',
  '--color-on-primary-container': 'var(--color-on-success-container)',
}

export default function StyleProviderBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [customTheme, setCustomTheme] = useState(false)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <StyleProvider styleVars={customTheme ? SUCCESS_VARS : null}>
        <Space direction="column" size={12}>
          <div className="flex items-center justify-between text-sm text-on-surface-variant">
            <span>{t.label}</span>
            <Switch checked={customTheme} onCheckedChange={setCustomTheme} />
          </div>
          <div className="text-xs text-on-surface-variant">
            {t.status}
            <strong className="text-primary">{customTheme ? t.active : t.normal}</strong>
          </div>
          <Button color="primary" block onClick={() => setCustomTheme((prev) => !prev)}>
            {customTheme ? t.reset : t.toggle}
          </Button>
          <Button variant="tonal" color="primary" block>
            {t.action}
          </Button>
        </Space>
      </StyleProvider>
    </section>
  )
}
