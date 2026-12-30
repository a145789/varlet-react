import type { ReactNode } from 'react'
import { Switch } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function SwitchSizesDemo(): ReactNode {
  const t = useDemoLocale(
    {
      title: '不同尺寸',
    },
    {
      title: 'Sizes',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="demo-row items-center gap-5">
        <Switch defaultChecked size="small" />
        <Switch defaultChecked size="normal" />
        <Switch defaultChecked size="large" />
      </div>
    </section>
  )
}
