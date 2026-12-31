import type { ReactNode } from 'react'
import { Divider } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '垂直分割线',
  text: '文字',
}

const EN = {
  title: 'Vertical Divider',
  text: 'Text',
}

export default function DividerVerticalDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex h-6 items-center justify-center gap-4 text-sm text-on-surface-variant">
        <span>{t.text}</span>
        <Divider orientation="vertical" />
        <span>{t.text}</span>
        <Divider orientation="vertical" />
        <span>{t.text}</span>
      </div>
    </section>
  )
}
