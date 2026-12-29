import type { ReactNode } from 'react'
import { Switch } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function SwitchColorsDemo(): ReactNode {
  const t = useDemoLocale(
    {
      title: '自定义颜色',
    },
    {
      title: 'Colors',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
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
