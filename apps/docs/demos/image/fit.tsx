import type { ReactNode } from 'react'
import { Image } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const FIT_MODES = ['fill', 'cover', 'none', 'contain', 'scale-down'] as const

const SAMPLE_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 140">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#4f378b" />
        <stop offset="100%" stop-color="#b69df8" />
      </linearGradient>
    </defs>
    <rect width="320" height="140" fill="url(#bg)" />
    <circle cx="70" cy="52" r="22" fill="#eaddff" />
    <rect x="116" y="34" width="150" height="72" rx="16" fill="rgba(255,255,255,0.22)" />
    <text x="191" y="76" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="22" font-weight="600">VARLET</text>
  </svg>`,
)}`

export default function ImageFitDemo(): ReactNode {
  const t = useDemoLocale(
    {
      title: '填充模式',
    },
    {
      title: 'Fit Mode',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="grid grid-cols-3 gap-3">
        {FIT_MODES.map((fit) => (
          <div key={fit} className="flex flex-col items-center gap-1.5">
            <div className="overflow-hidden rounded-lg border border-outline/40 bg-surface-container">
              <Image src={SAMPLE_SVG} alt={`fit ${fit}`} width={88} height={88} fit={fit} />
            </div>
            <span className="text-xs text-on-surface-variant">{fit}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
