import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Icon, Image, Loading, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const VALID_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
    <rect width="240" height="160" fill="#6750a4" />
    <circle cx="120" cy="80" r="36" fill="#eaddff" />
    <text x="120" y="86" text-anchor="middle" fill="#381e72" font-family="sans-serif" font-size="18" font-weight="600">OK</text>
  </svg>`,
)}`

const BROKEN_SRC = 'data:image/png;base64,invalid'

export default function ImageSlotsDemo(): ReactNode {
  const [broken, setBroken] = useState(true)
  const [eventLog, setEventLog] = useState<string>('')
  const t = useDemoLocale(
    {
      title: '加载与失败插槽',
      failed: '加载失败',
      toValid: '切换为有效图片',
      toError: '模拟加载失败',
      alt: '插槽预览',
      onLoad: '已触发 onLoad',
      onError: '已触发 onError',
    },
    {
      title: 'Loading & Error Slots',
      failed: 'Failed to load',
      toValid: 'Switch to Valid Image',
      toError: 'Simulate Load Error',
      alt: 'Slot preview',
      onLoad: 'Triggered onLoad',
      onError: 'Triggered onError',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Space direction="column" size="normal">
        <div className="demo-row">
          <Image
            src={broken ? BROKEN_SRC : VALID_SVG}
            alt={t.alt}
            width={160}
            height={110}
            radius={12}
            fit="cover"
            onLoad={() => setEventLog(t.onLoad)}
            onError={() => setEventLog(t.onError)}
            loadingSlot={
              <div className="flex h-full w-full items-center justify-center bg-surface-container">
                <Loading type="circle" size="small" />
              </div>
            }
            errorSlot={
              <div className="flex h-full w-full flex-col items-center justify-center gap-1 bg-surface-container text-xs text-on-surface-variant">
                <Icon name="image-outline" size={24} />
                <span>{t.failed}</span>
              </div>
            }
          />
        </div>
        <div className="demo-row">
          <Button variant="tonal" size="small" onClick={() => setBroken((prev) => !prev)}>
            {broken ? t.toValid : t.toError}
          </Button>
        </div>
        {eventLog && <p className="demo-status">{eventLog}</p>}
      </Space>
    </section>
  )
}
