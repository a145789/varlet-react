import { useRef } from 'react'
import type { ReactNode } from 'react'
import { Button, CountTo, Space } from 'varlet-react'
import type { CountToHandle } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  basic: '基本使用',
  precision: '小数精度与千分位',
  customEase: '自定义缓动曲线',
  manual: '手动控制',
  start: '开始',
  pause: '暂停',
  reset: '重置',
}

const en = {
  basic: 'Basic Usage',
  precision: 'Precision & Separator',
  customEase: 'Custom Easing',
  manual: 'Manual Control',
  start: 'Start',
  pause: 'Pause',
  reset: 'Reset',
}

export default function CountToBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const countRef = useRef<CountToHandle | null>(null)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.basic}</h3>
      <div className="text-2xl font-semibold">
        <CountTo to={123456} />
      </div>

      <h3 className="demo-title mt-5">{t.precision}</h3>
      <div className="text-2xl font-semibold text-primary">
        <CountTo to={123456.78} precision={2} separator="," duration={1800} />
      </div>

      <h3 className="demo-title mt-5">{t.customEase}</h3>
      <div className="text-2xl font-semibold">
        <CountTo to={98765} duration={2000} timingFunction={(v) => 1 - (1 - v) ** 3} />
      </div>

      <h3 className="demo-title mt-5">{t.manual}</h3>
      <div className="mb-3 text-2xl font-semibold">
        <CountTo
          ref={countRef}
          from={0}
          to={50000}
          duration={2500}
          separator=","
          autoStart={false}
        />
      </div>
      <Space size={10}>
        <Button color="primary" size="small" onClick={() => countRef.current?.start()}>
          {t.start}
        </Button>
        <Button variant="tonal" size="small" onClick={() => countRef.current?.pause()}>
          {t.pause}
        </Button>
        <Button variant="outlined" size="small" onClick={() => countRef.current?.reset()}>
          {t.reset}
        </Button>
      </Space>
    </section>
  )
}
