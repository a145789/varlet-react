import { useState } from 'react'
import type { ReactNode } from 'react'
import { Alert, Select, Space } from '@clencat/varlet-react'
import type { AlertColor } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  titleOnly: '标题',
  messageOnly: '信息',
  variantTitle: '变体',
  alertTitle: '傲慢与偏见',
  alertText:
    '我也说不准是在什么时间，什么地点，看见你的什么神情，听见你的什么言语，便开始爱上了你。',
}

const en = {
  titleOnly: 'Title',
  messageOnly: 'Message',
  variantTitle: 'Variant',
  alertTitle: 'Pride And Prejudice',
  alertText:
    "I can't say exactly when, where, what expression I saw on your face, or what words I heard, that made me fall in love with you.",
}

const COLOR_OPTIONS = [
  { label: 'info', value: 'info' },
  { label: 'success', value: 'success' },
  { label: 'warning', value: 'warning' },
  { label: 'danger', value: 'danger' },
]

export default function AlertVariantsDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [color, setColor] = useState<AlertColor>('info')

  return (
    <div className="flex flex-col gap-4">
      <section className="demo-section">
        <h3 className="demo-title">{t.titleOnly}</h3>
        <Alert title={t.alertTitle} />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.messageOnly}</h3>
        <Alert message={t.alertText} />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.variantTitle}</h3>
        <Space direction="column" size={12}>
          <Select
            variant="outlined"
            size="small"
            value={color}
            options={COLOR_OPTIONS}
            onValueChange={(next) => {
              if (typeof next === 'string') {
                setColor(next as AlertColor)
              }
            }}
          />
          <Alert variant="filled" color={color} title={t.alertTitle} message={t.alertText} />
          <Alert variant="tonal" color={color} title={t.alertTitle} message={t.alertText} />
          <Alert variant="outlined" color={color} title={t.alertTitle} message={t.alertText} />
        </Space>
      </section>
    </div>
  )
}
