import type { ReactNode } from 'react'
import { Button, Space, StyleProvider } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '自定义标签与局部容器',
  warning: '警告色区域',
  danger: '危险色区域',
  btn: '区域主按钮',
}

const EN = {
  title: 'Custom Tag & Scoped Container',
  warning: 'Warning Scope',
  danger: 'Danger Scope',
  btn: 'Scoped Primary',
}

export default function StyleProviderCustomTagDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Space direction="column" size={12}>
        <StyleProvider
          tag="section"
          displayContents={false}
          styleVars={{
            '--color-primary': 'var(--color-warning)',
            '--color-on-primary': 'var(--color-on-warning)',
          }}
          className="rounded-xl border border-outline/40 bg-surface-container-low p-3"
        >
          <div className="mb-2 text-xs text-on-surface-variant">{t.warning}</div>
          <Button color="primary" size="small">
            {t.btn}
          </Button>
        </StyleProvider>

        <StyleProvider
          tag="section"
          displayContents={false}
          styleVars={{
            'color-primary': 'var(--color-danger)',
            'color-on-primary': 'var(--color-on-danger)',
          }}
          className="rounded-xl border border-outline/40 bg-surface-container-low p-3"
        >
          <div className="mb-2 text-xs text-on-surface-variant">{t.danger}</div>
          <Button color="primary" size="small">
            {t.btn}
          </Button>
        </StyleProvider>
      </Space>
    </section>
  )
}
