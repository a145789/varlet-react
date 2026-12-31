import { useState } from 'react'
import type { ReactNode } from 'react'
import { Switch } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basicUsage: '基本使用',
  lazyChange: '异步变更',
}

const EN = {
  basicUsage: 'Basic Usage',
  lazyChange: 'Asynchronous Change',
}

export default function SwitchBasicDemo(): ReactNode {
  const [checked, setChecked] = useState(true)
  const [lazyChecked, setLazyChecked] = useState(true)
  const t = useDemoLocale(ZH, EN)

  function handleBeforeChange(): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(true)
      }, 500)
    })
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.basicUsage}</h3>
      <Switch checked={checked} onCheckedChange={setChecked} />

      <h3 className="demo-title">{t.lazyChange}</h3>
      <Switch
        checked={lazyChecked}
        beforeChange={handleBeforeChange}
        onCheckedChange={setLazyChecked}
      />
    </section>
  )
}
