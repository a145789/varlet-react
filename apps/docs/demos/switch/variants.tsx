import { useState } from 'react'
import type { ReactNode } from 'react'
import { Switch } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  variant: '变体',
  classic: '经典外观',
}

const EN = {
  variant: 'Variant',
  classic: 'Classic',
}

export default function SwitchVariantsDemo(): ReactNode {
  const [classicOn, setClassicOn] = useState(true)
  const [md3On, setMd3On] = useState(true)
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.variant}</h3>
      <div className="demo-row items-center gap-5">
        <Switch checked={md3On} onCheckedChange={setMd3On} variant="md3" />
        <Switch defaultChecked={false} variant="md3" />
        <Switch defaultChecked variant="md3" color="success" />
      </div>

      <h3 className="demo-title">{t.classic}</h3>
      <div className="demo-row items-center gap-5">
        <Switch checked={classicOn} onCheckedChange={setClassicOn} variant="classic" />
        <Switch defaultChecked={false} variant="classic" />
        <Switch defaultChecked variant="classic" color="success" />
      </div>
    </section>
  )
}
