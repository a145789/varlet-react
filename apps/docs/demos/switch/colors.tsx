import { useState } from 'react'
import type { ReactNode } from 'react'
import { Switch } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  customColor: '自定义颜色',
  semantic: '语义色彩',
}

const EN = {
  customColor: 'Custom Color',
  semantic: 'Semantic Colors',
}

export default function SwitchColorsDemo(): ReactNode {
  const [custom, setCustom] = useState(true)
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.customColor}</h3>
      <Switch
        checked={custom}
        onCheckedChange={setCustom}
        activeColor="var(--color-warning)"
        inactiveColor="var(--color-info)"
      />

      <h3 className="demo-title">{t.semantic}</h3>
      <div className="demo-row gap-4">
        <Switch defaultChecked color="primary" />
        <Switch defaultChecked color="info" />
        <Switch defaultChecked color="success" />
        <Switch defaultChecked color="warning" />
        <Switch defaultChecked color="danger" />
      </div>
    </section>
  )
}
