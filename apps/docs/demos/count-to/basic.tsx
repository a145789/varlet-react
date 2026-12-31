import { useRef } from 'react'
import type { ReactNode } from 'react'
import { Button, CountTo } from '@clencat/varlet-react'
import type { CountToHandle } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  basic: '基本使用',
  precision: '精度',
  duration: '自定义时长',
  customStyle: '自定义样式',
  customEase: '自定义动画曲线',
  manual: '手动控制',
  start: '开始',
  pause: '暂停',
  reset: '重置',
}

const en = {
  basic: 'Basic Usage',
  precision: 'Precision',
  duration: 'Custom Duration',
  customStyle: 'Custom Style',
  customEase: 'Custom Animation Curve',
  manual: 'Manual Control',
  start: 'Start',
  pause: 'Pause',
  reset: 'Reset',
}

export default function CountToBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const countRef = useRef<CountToHandle | null>(null)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.basic}</h3>
        <div className="text-xl font-medium">
          <CountTo to={123456} />
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.precision}</h3>
        <div className="text-xl font-medium">
          <CountTo to={123456} precision={2} />
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.duration}</h3>
        <div className="text-xl font-medium">
          <CountTo to={123456} duration={10000} />
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.customStyle}</h3>
        <div className="text-xl font-medium">
          <CountTo to={123456}>{(value) => value.toLocaleString()}</CountTo>
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.customEase}</h3>
        <div className="text-xl font-medium">
          <CountTo to={123456} timingFunction={(v) => 1 - (1 - v) ** 3} />
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.manual}</h3>
        <div className="text-xl font-medium">
          <CountTo ref={countRef} to={123456} autoStart={false} />
        </div>
        <div className="flex items-center justify-between">
          <Button color="primary" size="small" onClick={() => countRef.current?.start()}>
            {t.start}
          </Button>
          <Button size="small" onClick={() => countRef.current?.pause()}>
            {t.pause}
          </Button>
          <Button size="small" onClick={() => countRef.current?.reset()}>
            {t.reset}
          </Button>
        </div>
      </section>
    </div>
  )
}
