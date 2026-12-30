import { useState } from 'react'
import type { ReactNode } from 'react'
import { Switch } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function SwitchColorsDemo(): ReactNode {
  const [custom, setCustom] = useState(true)
  const t = useDemoLocale(
    {
      semantic: '语义色彩',
      custom: '自定义颜色（activeColor / inactiveColor）',
    },
    {
      semantic: 'Semantic Colors',
      custom: 'Custom Color (activeColor / inactiveColor)',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.semantic}</h3>
      <div className="demo-row gap-4">
        <Switch defaultChecked color="primary" />
        <Switch defaultChecked color="info" />
        <Switch defaultChecked color="success" />
        <Switch defaultChecked color="warning" />
        <Switch defaultChecked color="danger" />
      </div>

      <h3 className="demo-title">{t.custom}</h3>
      <div className="demo-row gap-4">
        <Switch
          checked={custom}
          onCheckedChange={setCustom}
          activeColor="var(--color-warning)"
          inactiveColor="var(--color-info)"
        />
        <Switch
          defaultChecked={false}
          activeColor="var(--color-warning)"
          inactiveColor="var(--color-info)"
        />
      </div>
    </section>
  )
}
