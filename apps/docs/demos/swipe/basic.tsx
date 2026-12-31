import { useRef } from 'react'
import type { ReactNode } from 'react'
import { Button, Space, Swipe, SwipeItem, snackbar } from '@clencat/varlet-react'
import type { SwipeHandle } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basicUsage: '基本使用',
  forbidLoop: '禁止循环轮播',
  autoplay: '开启自动播放',
  vertical: '垂直轮播',
  handleChange: '监听切换',
  customIndicator: '自定义指示器',
  imperative: '命令式控制',
  prev: '上一页',
  next: '下一页',
}

const EN = {
  basicUsage: 'Basic Usage',
  forbidLoop: 'Forbid Loop',
  autoplay: 'Autoplay',
  vertical: 'Vertical Swipe',
  handleChange: 'Handle Change',
  customIndicator: 'Custom Indicator',
  imperative: 'Imperative Control',
  prev: 'Prev',
  next: 'Next',
}

function makeSlideUri(title: string, c1: string, c2: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="200" viewBox="0 0 480 200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="480" height="200" fill="url(#g)"/><circle cx="390" cy="48" r="54" fill="rgba(255,255,255,0.16)"/><circle cx="80" cy="170" r="78" fill="rgba(255,255,255,0.12)"/><text x="240" y="108" text-anchor="middle" fill="#fff" font-family="sans-serif" font-size="24" font-weight="600">${title}</text></svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

const SLIDES = [
  makeSlideUri('Slide 1', '#3a7afe', '#6366f1'),
  makeSlideUri('Slide 2', '#00c48f', '#0ea5e9'),
  makeSlideUri('Slide 3', '#f59e0b', '#ec4899'),
]

function SlideItems(): ReactNode {
  return SLIDES.map((src, index) => (
    <SwipeItem key={src}>
      <img
        src={src}
        alt={`Slide ${index + 1}`}
        className="pointer-events-none h-full w-full object-cover"
      />
    </SwipeItem>
  ))
}

export default function SwipeBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const swipeRef = useRef<SwipeHandle | null>(null)

  return (
    <div className="space-y-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.basicUsage}</h3>
        <Swipe className="h-[160px]">{SlideItems()}</Swipe>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.forbidLoop}</h3>
        <Swipe loop={false} className="h-[160px]">
          {SlideItems()}
        </Swipe>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.autoplay}</h3>
        <Swipe autoplay={2000} className="h-[160px]">
          {SlideItems()}
        </Swipe>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.vertical}</h3>
        <Swipe vertical className="h-[160px]">
          {SlideItems()}
        </Swipe>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.handleChange}</h3>
        <Swipe className="h-[160px]" onChange={(index) => snackbar.open(String(index))}>
          {SlideItems()}
        </Swipe>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.customIndicator}</h3>
        <Swipe
          className="h-[160px]"
          indicator={({ index, length, to }) => (
            <div className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2">
              {Array.from({ length }, (_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => to(idx)}
                  className={`mx-1 h-2 w-2 cursor-pointer border-0 bg-white p-0 transition-opacity duration-300 ${
                    idx === index ? 'opacity-100' : 'opacity-30'
                  }`}
                />
              ))}
            </div>
          )}
        >
          {SlideItems()}
        </Swipe>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.imperative}</h3>
        <Swipe ref={swipeRef} className="h-[160px]">
          {SlideItems()}
        </Swipe>
        <Space className="mt-3">
          <Button size="small" color="primary" onClick={() => swipeRef.current?.prev()}>
            {t.prev}
          </Button>
          <Button size="small" color="primary" onClick={() => swipeRef.current?.next()}>
            {t.next}
          </Button>
        </Space>
      </section>
    </div>
  )
}
