import type { ReactNode } from 'react'
import { Image, Space } from 'varlet-react'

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
  return (
    <section className="demo-section">
      <h3 className="demo-title">Basic, Radius &amp; Ripple</h3>
      <Space wrap size="small">
        <Image src={SAMPLE_SVG} alt="Mountain landscape" width={120} height={84} />
        <Image src={SAMPLE_SVG} alt="Rounded landscape" width={120} height={84} radius={16} />
        <Image
          src={SAMPLE_SVG}
          alt="Circular landscape with ripple"
          width={84}
          height={84}
          radius="50%"
          fit="cover"
          ripple
        />
      </Space>
    </section>
  )
}
