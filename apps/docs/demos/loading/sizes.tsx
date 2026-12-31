import type { ReactNode } from 'react'
import { Loading } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '大小',
}

const EN = {
  title: 'Size',
}

export default function LoadingSizesDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex items-center justify-between py-2">
        <Loading size="small" />
        <Loading type="cube" size="small" />
        <Loading type="wave" size="small" />
        <Loading type="rect" size="small" />
        <Loading type="disappear" size="small" />
      </div>
    </section>
  )
}
