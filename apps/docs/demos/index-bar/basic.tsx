import type { ReactNode } from 'react'
import { Cell, IndexAnchor, IndexBar } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const LETTERS = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i))

export default function IndexBarBasicDemo(): ReactNode {
  const t = useDemoLocale(
    {
      title: '基本使用',
      anchorTitle: '标题',
      text: '文本',
    },
    {
      title: 'Basic Usage',
      anchorTitle: 'Title',
      text: 'Text',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="relative h-[520px] overflow-y-auto bg-surface">
        <IndexBar duration={300} listPosition="absolute">
          {LETTERS.map((letter) => (
            <div key={letter}>
              <IndexAnchor
                index={letter}
                className="flex h-[42px] items-center bg-primary-container px-3 text-on-primary-container transition-colors"
              >
                {t.anchorTitle} {letter}
              </IndexAnchor>
              <Cell title={`${letter} ${t.text}`} />
              <Cell title={`${letter} ${t.text}`} />
            </div>
          ))}
        </IndexBar>
      </div>
    </section>
  )
}
