import { useState } from 'react'
import type { ReactNode } from 'react'
import { Alert, Button } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '允许关闭',
  alertTitle: '傲慢与偏见',
  alertText:
    '我也说不准是在什么时间，什么地点，看见你的什么神情，听见你的什么言语，便开始爱上了你。',
  reset: '重新显示',
}

const en = {
  sectionTitle: 'Allow To Close',
  alertTitle: 'Pride And Prejudice',
  alertText:
    "I can't say exactly when, where, what expression I saw on your face, or what words I heard, that made me fall in love with you.",
  reset: 'Show Again',
}

export default function AlertClosableDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [visible, setVisible] = useState(true)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      {visible ? (
        <Alert
          title={t.alertTitle}
          message={t.alertText}
          closable
          onClose={() => setVisible(false)}
        />
      ) : (
        <Button variant="outlined" color="primary" block onClick={() => setVisible(true)}>
          {t.reset}
        </Button>
      )}
    </section>
  )
}
