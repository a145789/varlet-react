import type { ReactNode } from 'react'
import { SegmentedButton, SegmentedButtons } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function SegmentedButtonsVariantsDemo(): ReactNode {
  const t = useDemoLocale(
    {
      title: '尺寸、颜色与垂直方向',
      small: '小尺寸',
      large: '大尺寸（成功色）',
      vertical: '垂直布局',
      top: '顶部',
      middle: '居中',
      bottom: '底部',
    },
    {
      title: 'Sizes, Colors & Direction',
      small: 'Small',
      large: 'Large (success)',
      vertical: 'Vertical',
      top: 'Top',
      middle: 'Middle',
      bottom: 'Bottom',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col items-start gap-4">
        <SegmentedButtons size="small" defaultValue="a" aria-label={t.small}>
          <SegmentedButton value="a">A</SegmentedButton>
          <SegmentedButton value="b">B</SegmentedButton>
          <SegmentedButton value="c">C</SegmentedButton>
        </SegmentedButtons>
        <SegmentedButtons size="large" color="success" defaultValue="b" aria-label={t.large}>
          <SegmentedButton value="a">S</SegmentedButton>
          <SegmentedButton value="b">M</SegmentedButton>
          <SegmentedButton value="c">L</SegmentedButton>
        </SegmentedButtons>
        <SegmentedButtons direction="vertical" defaultValue="middle" aria-label={t.vertical}>
          <SegmentedButton value="top">{t.top}</SegmentedButton>
          <SegmentedButton value="middle">{t.middle}</SegmentedButton>
          <SegmentedButton value="bottom">{t.bottom}</SegmentedButton>
        </SegmentedButtons>
      </div>
    </section>
  )
}
