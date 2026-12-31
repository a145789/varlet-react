import type { ReactNode } from 'react'
import { Button, Space, StyleProvider } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '自定义标签',
  warning: 'Warning',
  danger: 'Danger',
}

const EN = {
  title: 'Custom Tag',
  warning: 'Warning',
  danger: 'Danger',
}

export default function StyleProviderCustomTagDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Space size={12}>
        <StyleProvider
          tag="section"
          displayContents={false}
          styleVars={{
            '--color-primary': 'var(--color-warning)',
            '--color-on-primary': 'var(--color-on-warning)',
          }}
        >
          <Button color="primary">{t.warning}</Button>
        </StyleProvider>

        <StyleProvider
          tag="section"
          displayContents={false}
          styleVars={{
            'color-primary': 'var(--color-danger)',
            'color-on-primary': 'var(--color-on-danger)',
          }}
        >
          <Button color="primary">{t.danger}</Button>
        </StyleProvider>
      </Space>
    </section>
  )
}
