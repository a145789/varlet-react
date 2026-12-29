import type { ReactNode } from 'react'
import { Image } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

function makeBanner(title: string, from: string, to: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 160">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${from}" />
          <stop offset="100%" stop-color="${to}" />
        </linearGradient>
      </defs>
      <rect width="360" height="160" fill="url(#g)" />
      <text x="180" y="88" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="24" font-weight="600">${title}</text>
    </svg>`,
  )}`
}

const ITEMS = [
  { id: 1, label: 'Image 1', src: makeBanner('Image 1', '#6750a4', '#9a82db') },
  { id: 2, label: 'Image 2', src: makeBanner('Image 2', '#0061a4', '#53a2e6') },
  { id: 3, label: 'Image 3', src: makeBanner('Image 3', '#146c2e', '#6dd58c') },
  { id: 4, label: 'Image 4', src: makeBanner('Image 4', '#8e4e00', '#ffb951') },
]

export default function ImageLazyDemo(): ReactNode {
  const t = useDemoLocale(
    {
      title: '开启懒加载（在容器内滚动）',
    },
    {
      title: 'Lazy Loading (Scroll Inside Box)',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="h-56 overflow-y-auto rounded-xl border border-outline/40 bg-surface-container-low p-3">
        <div className="flex flex-col gap-3">
          {ITEMS.map((item) => (
            <Image
              key={item.id}
              src={item.src}
              alt={item.label}
              width="100%"
              height={120}
              radius={10}
              fit="cover"
              lazy
            />
          ))}
        </div>
      </div>
    </section>
  )
}
