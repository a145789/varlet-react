import { useState } from 'react'
import type { ReactNode } from 'react'
import { TimePicker } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  basic: '基本使用（AM/PM）',
  hour24: '24 小时制',
  seconds: '显示秒数',
  readonly: '只读状态',
}

const en = {
  basic: 'Basic Usage (AM/PM)',
  hour24: '24-Hour Format',
  seconds: 'With Seconds',
  readonly: 'Readonly',
}

export default function TimePickerBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [time1, setTime1] = useState('11:20')
  const [time2, setTime2] = useState('15:10')
  const [time3, setTime3] = useState('17:36:22')

  return (
    <section className="demo-section space-y-6">
      <div>
        <h3 className="demo-title">{t.basic}</h3>
        <TimePicker value={time1} onValueChange={setTime1} />
      </div>

      <div>
        <h3 className="demo-title">{t.hour24}</h3>
        <TimePicker format="24hr" value={time2} onValueChange={setTime2} />
      </div>

      <div>
        <h3 className="demo-title">{t.seconds}</h3>
        <TimePicker format="24hr" useSeconds value={time3} onValueChange={setTime3} />
      </div>

      <div>
        <h3 className="demo-title">{t.readonly}</h3>
        <TimePicker defaultValue="07:10" readonly />
      </div>
    </section>
  )
}
