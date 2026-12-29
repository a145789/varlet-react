import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Icon, Image, Loading, Space } from 'varlet-react'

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

  return (
    <section className="demo-section">
      <h3 className="demo-title">Loading &amp; Error Slots</h3>
      <Space direction="column" size="normal">
        <div className="demo-row">
          <Image
            src={broken ? BROKEN_SRC : VALID_SVG}
            alt="Slot preview"
            width={160}
            height={110}
            radius={12}
            fit="cover"
            loadingSlot={
              <div className="flex h-full w-full items-center justify-center bg-surface-container">
                <Loading type="circle" size="small" />
              </div>
            }
            errorSlot={
              <div className="flex h-full w-full flex-col items-center justify-center gap-1 bg-surface-container text-xs text-on-surface-variant">
                <Icon name="image-outline" size={24} />
                <span>Failed to load</span>
              </div>
            }
          />
        </div>
        <Button variant="tonal" size="small" onClick={() => setBroken((prev) => !prev)}>
          {broken ? 'Switch to Valid Image' : 'Simulate Load Error'}
        </Button>
      </Space>
    </section>
  )
}
