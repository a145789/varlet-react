import type { ReactNode } from 'react'
import { useInView } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basicUsage: '基本使用',
  backgroundImageLazyLoad: '背景图懒加载',
}

const EN = {
  basicUsage: 'Basic Usage',
  backgroundImageLazyLoad: 'Background Image Lazy Load',
}

function makeBannerUri(label: string, colorA: string, colorB: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="240" viewBox="0 0 480 240"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${colorA}"/><stop offset="100%" stop-color="${colorB}"/></linearGradient></defs><rect width="480" height="240" fill="url(#g)"/><circle cx="385" cy="64" r="52" fill="rgba(255,255,255,0.18)"/><circle cx="96" cy="188" r="72" fill="rgba(255,255,255,0.12)"/><text x="240" y="130" text-anchor="middle" fill="#fff" font-family="sans-serif" font-size="28" font-weight="600">${label}</text></svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

const IMAGES = [
  makeBannerUri('Varlet 1', '#3a7afe', '#6366f1'),
  makeBannerUri('Varlet 2', '#00c48f', '#0ea5e9'),
  makeBannerUri('Varlet 3', '#f59e0b', '#ef4444'),
  makeBannerUri('Varlet 4', '#8b5cf6', '#ec4899'),
  makeBannerUri('Varlet 5', '#0ea5e9', '#14b8a6'),
]

function LazyImage({ src, alt }: { src: string; alt: string }): ReactNode {
  const { ref, isInView } = useInView({ rootMargin: '40px', once: true })

  return (
    <div ref={ref} className="h-[200px] w-full overflow-hidden bg-surface-container-high">
      {isInView ? <img src={src} alt={alt} className="h-full w-full object-cover" /> : null}
    </div>
  )
}

function LazyBackground({ src }: { src: string }): ReactNode {
  const { ref, isInView } = useInView({ rootMargin: '40px', once: true })

  return (
    <div
      ref={ref}
      className="h-[200px] w-full bg-surface-container-high bg-cover bg-center"
      style={isInView ? { backgroundImage: `url("${src}")` } : undefined}
    />
  )
}

export default function LazyBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="space-y-6">
      <section className="demo-section">
        <h3 className="demo-title">{t.basicUsage}</h3>
        <div className="flex flex-col gap-2">
          {IMAGES.map((src, index) => (
            <LazyImage key={src} src={src} alt={`Varlet ${index + 1}`} />
          ))}
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.backgroundImageLazyLoad}</h3>
        <LazyBackground src={IMAGES[0] ?? ''} />
      </section>
    </div>
  )
}
