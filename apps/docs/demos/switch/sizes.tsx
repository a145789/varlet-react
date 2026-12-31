import type { ReactNode } from 'react'
import { Switch } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  size: '不同大小',
}

const EN = {
  size: 'Size',
}

export default function SwitchSizesDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.size}</h3>
      <div className="demo-row items-center gap-5">
        <Switch defaultChecked size="small" />
        <Switch defaultChecked size="normal" />
        <Switch defaultChecked size="large" />
      </div>
    </section>
  )
}
