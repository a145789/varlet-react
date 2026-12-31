import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Rate, StyleProvider, Switch } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  componentCall: '组件调用',
  toggleTheme: '切换样式变量',
}

const EN = {
  componentCall: 'Component Call',
  toggleTheme: 'Toggle Theme',
}

const SUCCESS_THEME = {
  '--color-primary': 'var(--color-success)',
  '--color-on-primary': 'var(--color-on-success)',
  '--color-primary-container': 'var(--color-success-container)',
  '--color-on-primary-container': 'var(--color-on-success-container)',
}

export default function StyleProviderBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [score, setScore] = useState(5)
  const [license, setLicense] = useState(true)
  const [styleVars, setStyleVars] = useState<typeof SUCCESS_THEME | null>(null)

  function toggleTheme(): void {
    setStyleVars((prev) => (prev ? null : SUCCESS_THEME))
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.componentCall}</h3>
      <StyleProvider styleVars={styleVars}>
        <div className="flex flex-col items-start gap-2.5">
          <Rate value={score} onValueChange={setScore} />
          <Switch checked={license} onCheckedChange={setLicense} />
          <Button color="primary" block onClick={toggleTheme}>
            {t.toggleTheme}
          </Button>
        </div>
      </StyleProvider>
    </section>
  )
}
