import type { ReactNode } from 'react'
import { Watermark } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  textWatermark: '文字水印',
  customGap: '自定义间距',
  customOffset: '自定义偏移量',
  customRotate: '自定义旋转角度',
}

const EN = {
  textWatermark: 'Text Watermark',
  customGap: 'Custom Gap',
  customOffset: 'Custom Offset',
  customRotate: 'Custom Rotate',
}

export default function WatermarkBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="space-y-6">
      <section className="demo-section">
        <h3 className="demo-title">{t.textWatermark}</h3>
        <Watermark content="Varlet">
          <div className="h-[200px] w-full" />
        </Watermark>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.customGap}</h3>
        <Watermark content="Varlet" gap={[40, 40]}>
          <div className="h-[200px] w-full" />
        </Watermark>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.customOffset}</h3>
        <Watermark content="Varlet" offset={[20, 20]}>
          <div className="h-[200px] w-full" />
        </Watermark>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.customRotate}</h3>
        <Watermark content="Varlet" rotate={22} offset={[0, 20]}>
          <div className="h-[200px] w-full" />
        </Watermark>
      </section>
    </div>
  )
}
