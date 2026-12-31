import type { ReactNode } from 'react'
import { Loading } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '颜色',
}

const EN = {
  title: 'Color',
}

export default function LoadingColorsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex items-center justify-between py-2">
        <Loading color="var(--color-info)" />
        <Loading type="cube" color="var(--color-success)" />
        <Loading type="wave" color="var(--color-warning)" />
        <Loading type="rect" color="var(--color-danger)" />
        <Loading type="disappear" color="var(--color-text-disabled)" />
      </div>
    </section>
  )
}
