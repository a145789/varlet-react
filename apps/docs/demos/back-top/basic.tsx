import type { ReactNode } from 'react'
import { BackTop, Cell } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ITEMS = Array.from({ length: 60 }, (_, idx) => idx)

export default function BackTopBasicDemo(): ReactNode {
  const t = useDemoLocale({ title: '基本使用' }, { title: 'Basic Usage' })

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div>
        {ITEMS.map((item) => (
          <Cell key={item} title={`Scroll to bottom ${item}`} />
        ))}
        <BackTop duration={300} />
      </div>
    </section>
  )
}
