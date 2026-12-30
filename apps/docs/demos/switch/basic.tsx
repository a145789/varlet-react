import { useState } from 'react'
import type { ReactNode } from 'react'
import { Switch } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function SwitchBasicDemo(): ReactNode {
  const [checked, setChecked] = useState(true)
  const [lazyChecked, setLazyChecked] = useState(true)
  const t = useDemoLocale(
    {
      basic: '基础用法',
      status: '受控状态',
      on: '开启',
      off: '关闭',
      lazyTitle: '异步变更（beforeChange）',
      lazyHint: '模拟 500ms 异步确认后切换',
    },
    {
      basic: 'Basic Usage',
      status: 'Controlled state',
      on: 'ON',
      off: 'OFF',
      lazyTitle: 'Lazy Change (beforeChange)',
      lazyHint: 'Simulates a 500ms async confirmation before toggling',
    },
  )

  function handleBeforeChange(): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(true)
      }, 500)
    })
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.basic}</h3>
      <div className="demo-row gap-5">
        <Switch checked={checked} onCheckedChange={setChecked} />
        <Switch defaultChecked={false} />
      </div>
      <p className="demo-status">
        {t.status}: {checked ? t.on : t.off}
      </p>

      <h3 className="demo-title">{t.lazyTitle}</h3>
      <div className="demo-row gap-3">
        <Switch
          checked={lazyChecked}
          beforeChange={handleBeforeChange}
          onCheckedChange={setLazyChecked}
        />
        <span className="text-xs text-on-surface-variant">{t.lazyHint}</span>
      </div>
    </section>
  )
}
