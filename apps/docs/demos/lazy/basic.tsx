import type { ReactNode } from 'react'
import { useInView } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '滚动进入视口加载图片',
  cardLabel: '懒加载图片 #',
  waiting: '等待进入视口...',
  loaded: '已加载',
}

const EN = {
  title: 'Scroll Into View to Load Images',
  cardLabel: 'Lazy Image #',
  waiting: 'Waiting for viewport...',
  loaded: 'Loaded',
}

function makePosterUri(index: number, colorA: string, colorB: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="220" viewBox="0 0 480 220"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${colorA}"/><stop offset="100%" stop-color="${colorB}"/></linearGradient></defs><rect width="480" height="220" rx="16" fill="url(#g)"/><circle cx="390" cy="60" r="46" fill="rgba(255,255,255,0.18)"/><text x="32" y="122" fill="#fff" font-family="sans-serif" font-size="30" font-weight="700">Varlet #${index}</text></svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

const POSTERS = [
  { id: 1, src: makePosterUri(1, '#3a7afe', '#6366f1') },
  { id: 2, src: makePosterUri(2, '#00c48f', '#0ea5e9') },
  { id: 3, src: makePosterUri(3, '#f59e0b', '#ef4444') },
  { id: 4, src: makePosterUri(4, '#8b5cf6', '#ec4899') },
]

function LazyCard({
  id,
  src,
  waiting,
  loaded,
  cardLabel,
}: {
  id: number
  src: string
  waiting: string
  loaded: string
  cardLabel: string
}): ReactNode {
  const { ref, isInView } = useInView({ rootMargin: '40px', once: true })

  return (
    <div ref={ref} className="relative h-36 overflow-hidden rounded-xl bg-surface-container-high">
      {isInView ? (
        <img src={src} alt={`${cardLabel}${id}`} className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-xs text-on-surface-variant">
          {waiting}
        </div>
      )}
      <span className="absolute right-2 bottom-2 rounded-full bg-black/50 px-2 py-0.5 text-[11px] text-white">
        {isInView ? loaded : waiting}
      </span>
    </div>
  )
}

export default function LazyBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-3">
        {POSTERS.map((poster) => (
          <LazyCard
            key={poster.id}
            id={poster.id}
            src={poster.src}
            waiting={t.waiting}
            loaded={t.loaded}
            cardLabel={t.cardLabel}
          />
        ))}
      </div>
    </section>
  )
}
