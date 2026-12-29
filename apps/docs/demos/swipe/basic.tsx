import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Space, Swipe, SwipeItem } from 'varlet-react'
import type { SwipeHandle } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  basic: '基础用法',
  vertical: '垂直轮播',
  custom: '自定义指示器与控制',
  prev: '上一页',
  next: '下一页',
  slide: '滑块',
}

const en = {
  basic: 'Basic Usage',
  vertical: 'Vertical',
  custom: 'Custom Indicator & Imperative Control',
  prev: 'Prev',
  next: 'Next',
  slide: 'Slide',
}

const COLORS = ['bg-primary text-on-primary', 'bg-info text-on-info', 'bg-success text-on-success']

export default function SwipeBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const swipeRef = useRef<SwipeHandle>(null)
  const [index, setIndex] = useState(0)

  return (
    <section className="demo-section space-y-5">
      <div>
        <h3 className="demo-title">{t.basic}</h3>
        <Swipe autoplay={3000} className="h-36 rounded-xl">
          {COLORS.map((cls, idx) => (
            <SwipeItem
              key={idx}
              className={`flex items-center justify-center text-lg font-semibold ${cls}`}
            >
              {t.slide} {idx + 1}
            </SwipeItem>
          ))}
        </Swipe>
      </div>

      <div>
        <h3 className="demo-title">{t.vertical}</h3>
        <Swipe vertical loop className="h-36 rounded-xl">
          {COLORS.map((cls, idx) => (
            <SwipeItem
              key={idx}
              className={`flex items-center justify-center text-lg font-semibold ${cls}`}
            >
              {t.slide} {idx + 1}
            </SwipeItem>
          ))}
        </Swipe>
      </div>

      <div>
        <h3 className="demo-title">{t.custom}</h3>
        <Swipe
          ref={swipeRef}
          onChange={setIndex}
          className="h-36 rounded-xl"
          indicator={({ index: cur, length }) => (
            <span className="rounded-full bg-black/50 px-2.5 py-0.5 text-xs text-white">
              {cur + 1} / {length}
            </span>
          )}
        >
          {COLORS.map((cls, idx) => (
            <SwipeItem
              key={idx}
              className={`flex items-center justify-center text-lg font-semibold ${cls}`}
            >
              {t.slide} {idx + 1}
            </SwipeItem>
          ))}
        </Swipe>
        <Space className="mt-3" align="center">
          <Button size="small" variant="tonal" onClick={() => swipeRef.current?.prev()}>
            {t.prev}
          </Button>
          <Button size="small" variant="tonal" onClick={() => swipeRef.current?.next()}>
            {t.next}
          </Button>
          <span className="demo-status m-0">#{index + 1}</span>
        </Space>
      </div>
    </section>
  )
}
