import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Space, TimePicker } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basicUsage: '基本使用',
  hour24: '24小时格式',
  showSecond: '显示秒',
  readonly: '只读',
  timeLimit: '时间限制',
  actions: '操作栏',
  action: '操作',
}

const EN = {
  basicUsage: 'Basic Usage',
  hour24: '24hr Format',
  showSecond: 'Show Seconds',
  readonly: 'Readonly',
  timeLimit: 'Time Limit',
  actions: 'Actions Slots',
  action: 'ACTION',
}

const allowedTime = {
  hours: (hour: number): boolean => hour % 2 === 0,
  minutes: (minute: number): boolean => minute % 15 !== 0,
  seconds: (second: number): boolean => second % 2 !== 0,
}

export default function TimePickerBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [time1, setTime1] = useState('11:20')
  const [time2, setTime2] = useState('15:10')
  const [time3, setTime3] = useState('17:36:22')
  const [time4, setTime4] = useState('07:10:12')
  const [time5, setTime5] = useState('17:36:22')

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.basicUsage}</h3>
      <TimePicker value={time1} onValueChange={setTime1} />

      <h3 className="demo-title">{t.hour24}</h3>
      <TimePicker format="24hr" value={time2} onValueChange={setTime2} />

      <h3 className="demo-title">{t.showSecond}</h3>
      <TimePicker format="24hr" useSeconds value={time3} onValueChange={setTime3} />

      <h3 className="demo-title">{t.readonly}</h3>
      <TimePicker defaultValue="07:10" readonly />

      <h3 className="demo-title">{t.timeLimit}</h3>
      <TimePicker
        format="24hr"
        useSeconds
        min="2:28:38"
        max="19:40:22"
        allowedTime={allowedTime}
        value={time4}
        onValueChange={setTime4}
      />

      <h3 className="demo-title">{t.actions}</h3>
      <TimePicker
        value={time5}
        onValueChange={setTime5}
        actions={
          <Space size={8}>
            <Button variant="text" color="primary" onClick={() => setTime5('09:00')}>
              {t.action}
            </Button>
            <Button variant="text" color="primary" onClick={() => setTime5('18:00')}>
              {t.action}
            </Button>
          </Space>
        }
      />
    </section>
  )
}
