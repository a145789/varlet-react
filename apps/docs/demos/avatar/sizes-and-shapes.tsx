import type { ReactNode } from 'react'
import { Avatar, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const AVATAR_IMAGE = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 100"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#3F51B5"/><stop offset="100%" stop-color="#7986CB"/></linearGradient></defs><rect width="160" height="100" fill="url(#g)"/><circle cx="52" cy="36" r="14" fill="#FFEB3B" fill-opacity="0.9"/><path d="M0 86 L46 44 L86 78 L118 52 L160 86 L160 100 L0 100 Z" fill="#fff" fill-opacity="0.85"/></svg>`,
)}`

const FITS = ['cover', 'fill', 'contain', 'none', 'scale-down'] as const

const ZH = {
  sizeTitle: '头像尺寸',
  shapeTitle: '头像形状',
  fitTitle: '填充模式',
}

const EN = {
  sizeTitle: 'Avatar Size',
  shapeTitle: 'Avatar Shape',
  fitTitle: 'Fit Mode',
}

export default function AvatarSizesAndShapesDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.sizeTitle}</h3>
        <Space align="center" size={[12, 12]}>
          <Avatar src={AVATAR_IMAGE} size="mini" alt="mini" />
          <Avatar src={AVATAR_IMAGE} size="small" alt="small" />
          <Avatar src={AVATAR_IMAGE} alt="normal" />
          <Avatar src={AVATAR_IMAGE} size="large" alt="large" />
          <Avatar src={AVATAR_IMAGE} size={76} alt="custom" />
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.shapeTitle}</h3>
        <Space align="center" size={[12, 12]}>
          <Avatar src={AVATAR_IMAGE} alt="round" />
          <Avatar src={AVATAR_IMAGE} round={false} alt="square" />
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.fitTitle}</h3>
        <Space size={[12, 12]}>
          {FITS.map((fit) => (
            <div key={fit} className="flex flex-col items-center gap-1.5">
              <Avatar
                src={AVATAR_IMAGE}
                fit={fit}
                size={52}
                className="bg-surface-container-high"
                alt={fit}
              />
              <span className="text-[11px] text-on-surface-variant">{fit}</span>
            </div>
          ))}
        </Space>
      </section>
    </div>
  )
}
