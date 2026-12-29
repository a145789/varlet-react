import { useState } from 'react'
import type { ReactNode } from 'react'
import { Alert, Button, Space, snackbar } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '允许关闭',
  alertTitle: '傲慢与偏见',
  alertText:
    '我也说不准是在什么时间，什么地点，看见你的什么神情，听见你的什么言语，便开始爱上了你。',
  closedNotice: '已关闭警告提示',
  reset: '重新显示',
}

const en = {
  sectionTitle: 'Allow To Close',
  alertTitle: 'Pride And Prejudice',
  alertText:
    "I can't say exactly when, where, what expression I saw on your face, or what words I heard, that made me fall in love with you.",
  closedNotice: 'Alert closed',
  reset: 'Show Again',
}

export default function AlertClosableDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [visible, setVisible] = useState(true)
  const [instanceKey, setInstanceKey] = useState(0)

  function handleRestore(): void {
    setInstanceKey((prev) => prev + 1)
    setVisible(true)
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Space direction="column" size={12}>
        {visible ? (
          <Alert
            key={instanceKey}
            color="info"
            title={t.alertTitle}
            message={t.alertText}
            closable
            onClose={() => {
              setVisible(false)
              snackbar.info(t.closedNotice)
            }}
          />
        ) : (
          <Button variant="outlined" color="primary" block onClick={handleRestore}>
            {t.reset}
          </Button>
        )}
      </Space>
    </section>
  )
}
