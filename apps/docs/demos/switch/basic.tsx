import { useState } from 'react'
import type { ReactNode } from 'react'
import { Switch } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function SwitchBasicDemo(): ReactNode {
  const [checked, setChecked] = useState(true)
  const [asyncChecked, setAsyncChecked] = useState(true)
  const [asyncLoading, setAsyncLoading] = useState(false)
  const t = useDemoLocale(
    {
      basic: '基础用法',
      status: '受控状态',
      on: '开启',
      off: '关闭',
      asyncTitle: '异步切换',
      asyncHint: '模拟 500ms 异步确认后切换',
    },
    {
      basic: 'Basic Usage',
      status: 'Controlled state',
      on: 'ON',
      off: 'OFF',
      asyncTitle: 'Async Toggle',
      asyncHint: 'Simulates a 500ms async confirmation before toggling',
    },
  )

  function handleAsyncChange(next: boolean): void {
    setAsyncLoading(true)
    setTimeout(() => {
      setAsyncChecked(next)
      setAsyncLoading(false)
    }, 500)
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.basic}</h3>
      <div className="demo-row gap-4">
        <Switch checked={checked} onCheckedChange={setChecked} />
        <Switch defaultChecked={false} />
      </div>
      <p className="demo-status">
        {t.status}: {checked ? t.on : t.off}
      </p>

      <h3 className="demo-title">{t.asyncTitle}</h3>
      <div className="demo-row gap-3">
        <Switch checked={asyncChecked} loading={asyncLoading} onCheckedChange={handleAsyncChange} />
        <span className="text-xs text-on-surface-variant">{t.asyncHint}</span>
      </div>
    </section>
  )
}
