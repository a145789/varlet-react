import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Watermark } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  imageWatermark: '图片水印',
  fullscreen: '全屏',
  customFont: '自定义字体',
  toggle: '切换',
}

const EN = {
  imageWatermark: 'Image Watermark',
  fullscreen: 'Fullscreen',
  customFont: 'Custom Font',
  toggle: 'Toggle',
}

const LOGO_DATA_URI = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 138 146"><defs><linearGradient id="a" x1="42.7%" y1="13.5%" x2="58.7%" y2="100%"><stop stop-color="#3999FF" offset="0%"/><stop stop-color="#8F28FB" offset="100%"/></linearGradient><linearGradient id="b" x1="40.4%" y1="0%" x2="61.1%" y2="100%"><stop stop-color="#54E7FA" offset="0%"/><stop stop-color="#3478FF" offset="100%"/></linearGradient></defs><path fill="url(#a)" d="M77 0h-20c-2.4 0-4.6 1.5-5.4 3.8L4.7 138.5c-1 3 .5 6.2 3.5 7.2.6.2 1.2.3 1.9.3h23.7L82 7.5c1-3-.5-6.2-3.5-7.2-.6-.2-1.2-.3-1.9-.3z"/><path fill="url(#b)" d="M8.1 0h19.6c2.4 0 4.5 1.5 5.3 3.7L84.8 146H57.1c-2.4 0-4.5-1.5-5.3-3.7L2.8 7.6c-1.1-2.9.4-6.2 3.4-7.3.6-.2 1.3-.3 1.9-.3z"/></svg>',
)}`

export default function WatermarkStyleDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [fullscreen, setFullscreen] = useState(false)

  return (
    <div className="space-y-6">
      <section className="demo-section">
        <h3 className="demo-title">{t.imageWatermark}</h3>
        <Watermark image={LOGO_DATA_URI} width={40} height={40} gap={[40, 40]} offset={[10, 10]}>
          <div className="h-[200px] w-full" />
        </Watermark>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.fullscreen}</h3>
        <Watermark content="Varlet UI" fullscreen={fullscreen} zIndex={99} offset={[10, 10]}>
          <div className="h-[200px] w-full">
            <Button color="primary" onClick={() => setFullscreen((prev) => !prev)}>
              {t.toggle}
            </Button>
          </div>
        </Watermark>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.customFont}</h3>
        <Watermark
          content={['Varlet UI', 'MD3']}
          offset={[10, 10]}
          font={{ color: '#7986cb', fontSize: 18, fontWeight: '500' }}
        >
          <div className="h-[200px] w-full" />
        </Watermark>
      </section>
    </div>
  )
}
