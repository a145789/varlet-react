import { useState } from 'react'
import type { ReactNode } from 'react'
import { Switch } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function SwitchVariantsDemo(): ReactNode {
  const [classicOn, setClassicOn] = useState(true)
  const [md3On, setMd3On] = useState(true)
  const t = useDemoLocale(
    {
      classic: 'Classic 变体（默认）',
      md3: 'MD3 胶囊变体（variant="md3"）',
    },
    {
      classic: 'Classic Variant (Default)',
      md3: 'MD3 Capsule Variant (variant="md3")',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.classic}</h3>
      <div className="demo-row items-center gap-5">
        <Switch checked={classicOn} onCheckedChange={setClassicOn} variant="classic" />
        <Switch defaultChecked={false} variant="classic" />
        <Switch defaultChecked variant="classic" color="success" />
      </div>

      <h3 className="demo-title">{t.md3}</h3>
      <div className="demo-row items-center gap-5">
        <Switch checked={md3On} onCheckedChange={setMd3On} variant="md3" />
        <Switch defaultChecked={false} variant="md3" />
        <Switch defaultChecked variant="md3" color="success" />
      </div>
    </section>
  )
}
