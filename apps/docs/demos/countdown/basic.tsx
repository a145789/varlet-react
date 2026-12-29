import { useRef } from 'react'
import type { ReactNode } from 'react'
import { Button, Countdown, Space } from 'varlet-react'
import type { CountdownHandle } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  basic: '基本使用',
  format: '自定义格式',
  customStyle: '自定义样式',
  manual: '手动控制',
  start: '开始',
  pause: '暂停',
  reset: '重置',
}

const en = {
  basic: 'Basic Usage',
  format: 'Custom Format',
  customStyle: 'Custom Style',
  manual: 'Manual Control',
  start: 'Start',
  pause: 'Pause',
  reset: 'Reset',
}

export default function CountdownBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const countdownRef = useRef<CountdownHandle | null>(null)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.basic}</h3>
      <div className="text-xl font-medium">
        <Countdown time={108000000} />
      </div>

      <h3 className="demo-title mt-5">{t.format}</h3>
      <div className="text-xl font-medium">
        <Countdown time={108000000} format="DDd HH:mm:ss:SS" />
      </div>

      <h3 className="demo-title mt-5">{t.customStyle}</h3>
      <Countdown time={108000000}>
        {({ hours, minutes, seconds }) => (
          <div className="inline-flex items-center gap-1.5">
            {[hours, minutes, seconds].map((unit, idx) => (
              <span key={idx} className="inline-flex items-center gap-1.5">
                {idx > 0 && <span className="text-lg font-medium">:</span>}
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-medium text-on-primary tabular-nums">
                  {String(unit).padStart(2, '0')}
                </span>
              </span>
            ))}
          </div>
        )}
      </Countdown>

      <h3 className="demo-title mt-5">{t.manual}</h3>
      <div className="mb-3 text-xl font-medium tabular-nums">
        <Countdown ref={countdownRef} time={10000} format="ss : SSS" autoStart={false} />
      </div>
      <Space size={10}>
        <Button color="primary" size="small" onClick={() => countdownRef.current?.start()}>
          {t.start}
        </Button>
        <Button variant="tonal" size="small" onClick={() => countdownRef.current?.pause()}>
          {t.pause}
        </Button>
        <Button variant="outlined" size="small" onClick={() => countdownRef.current?.reset()}>
          {t.reset}
        </Button>
      </Space>
    </section>
  )
}
