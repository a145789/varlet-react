import type { ReactNode } from 'react'
import { Button, Sticky } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basicUsage: '基本使用',
  localSticky: '局部吸顶',
}

const EN = {
  basicUsage: 'Basic Usage',
  localSticky: 'Local Sticky',
}

export default function StickyBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex min-h-[160vh] flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.basicUsage}</h3>
        <Sticky offsetTop={54}>
          <Button color="primary">{t.basicUsage}</Button>
        </Sticky>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.localSticky}</h3>
        <div className="h-[200px] overflow-auto rounded bg-surface-container">
          <Sticky cssMode>
            <Button color="success">{t.localSticky}</Button>
          </Sticky>
          <div className="h-[600px] w-full bg-surface-container-highest/60" />
        </div>
      </section>
    </div>
  )
}
