import type { ReactNode } from 'react'
import { Image, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const SAMPLE_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#6750a4" />
        <stop offset="100%" stop-color="#d0bcff" />
      </linearGradient>
    </defs>
    <rect width="320" height="200" fill="url(#g)" />
    <circle cx="96" cy="72" r="24" fill="rgba(255,255,255,0.85)" />
    <path d="M0 165 L90 105 L160 150 L235 90 L320 155 L320 200 L0 200 Z" fill="rgba(255,255,255,0.28)" />
    <path d="M0 185 L120 120 L210 170 L280 125 L320 160 L320 200 L0 200 Z" fill="rgba(29,27,32,0.24)" />
  </svg>`,
)}`

export default function ImageBasicDemo(): ReactNode {
  const t = useDemoLocale(
    {
      basic: '基础用法',
      radius: '设置圆角',
      ripple: '开启水波纹',
      altBasic: '山景图片',
      altRounded: '圆角图片',
      altCircle: '圆形图片',
      altRipple: '带水波纹图片',
    },
    {
      basic: 'Basic Usage',
      radius: 'Set Radius',
      ripple: 'Use Ripple',
      altBasic: 'Mountain landscape',
      altRounded: 'Rounded landscape',
      altCircle: 'Circular landscape',
      altRipple: 'Landscape with ripple',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.basic}</h3>
      <Image src={SAMPLE_SVG} alt={t.altBasic} width="100%" height={140} fit="cover" />

      <h3 className="demo-title">{t.radius}</h3>
      <Space wrap size="normal">
        <Image src={SAMPLE_SVG} alt={t.altRounded} width={88} height={88} radius={10} fit="cover" />
        <Image src={SAMPLE_SVG} alt={t.altCircle} width={88} height={88} radius="50%" fit="cover" />
      </Space>

      <h3 className="demo-title">{t.ripple}</h3>
      <Image
        src={SAMPLE_SVG}
        alt={t.altRipple}
        width="100%"
        height={132}
        radius={12}
        fit="cover"
        ripple
      />
    </section>
  )
}
