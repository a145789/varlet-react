import type { ReactNode } from 'react'
import { Alert, Space } from '@clencat/varlet-react'
import type { AlertColor } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '类型',
  alertTitle: '傲慢与偏见',
  alertText:
    '我也说不准是在什么时间，什么地点，看见你的什么神情，听见你的什么言语，便开始爱上了你。',
}

const en = {
  sectionTitle: 'Type',
  alertTitle: 'Pride And Prejudice',
  alertText:
    "I can't say exactly when, where, what expression I saw on your face, or what words I heard, that made me fall in love with you.",
}

const COLORS: readonly AlertColor[] = ['info', 'success', 'warning', 'danger']

export default function AlertColorsDemo(): ReactNode {
  const t = useDemoLocale(zh, en)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Space direction="column" size={12}>
        {COLORS.map((color) => (
          <Alert key={color} color={color} title={t.alertTitle} message={t.alertText} />
        ))}
      </Space>
    </section>
  )
}
