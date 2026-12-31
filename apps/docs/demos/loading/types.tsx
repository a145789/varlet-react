import type { ReactNode } from 'react'
import { Loading } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '类型',
}

const EN = {
  title: 'Type',
}

export default function LoadingTypesDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex items-center justify-between py-2">
        <Loading />
        <Loading type="cube" />
        <Loading type="wave" />
        <Loading type="rect" />
        <Loading type="disappear" />
      </div>
    </section>
  )
}
