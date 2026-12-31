import { useRef } from 'react'
import type { ReactNode } from 'react'
import { Button, Countdown, snackbar } from '@clencat/varlet-react'
import type { CountdownHandle } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  basic: '基本使用',
  customFormat: '自定义格式',
  formatPattern: 'DD 天 HH 时 mm 分 ss 秒',
  millisecond: '显示毫秒',
  customStyle: '自定义样式',
  manual: '手动控制',
  start: '开始',
  pause: '暂停',
  reset: '重置',
}

const en = {
  basic: 'Basic Usage',
  customFormat: 'Custom Format',
  formatPattern: 'DD Day, HH:mm:ss',
  millisecond: 'Show Millisecond',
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
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.basic}</h3>
        <div className="text-lg font-medium">
          <Countdown time={108000000} />
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.customFormat}</h3>
        <div className="text-lg font-medium">
          <Countdown time={108000000} format={t.formatPattern} />
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.millisecond}</h3>
        <div className="text-lg font-medium tabular-nums">
          <Countdown time={108000000} format="HH : mm : ss : SS" />
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.customStyle}</h3>
        <Countdown time={108000000}>
          {({ hours, minutes, seconds }) => (
            <div className="inline-flex items-center">
              {[hours, minutes, seconds].map((unit, idx) => (
                <span key={idx} className="inline-flex items-center">
                  {idx > 0 && <span className="mx-1.5 text-lg font-medium">:</span>}
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-medium text-on-primary tabular-nums">
                    {unit}
                  </span>
                </span>
              ))}
            </div>
          )}
        </Countdown>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.manual}</h3>
        <div className="text-lg font-medium tabular-nums">
          <Countdown
            ref={countdownRef}
            time={3000}
            format="ss : SSS"
            autoStart={false}
            onEnd={() => snackbar.info('end!')}
          />
        </div>
        <div className="flex items-center justify-between">
          <Button color="primary" size="small" onClick={() => countdownRef.current?.start()}>
            {t.start}
          </Button>
          <Button size="small" onClick={() => countdownRef.current?.pause()}>
            {t.pause}
          </Button>
          <Button size="small" onClick={() => countdownRef.current?.reset()}>
            {t.reset}
          </Button>
        </div>
      </section>
    </div>
  )
}
