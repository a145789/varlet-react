import type { ReactNode } from 'react'
import { Button, Space, snackbar } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '弹出位置',
  top: '顶部',
  center: '居中',
  bottom: '底部',
  topText: '顶部位置消息条',
  centerText: '居中位置消息条',
  bottomText: '底部位置消息条',
}

const en = {
  sectionTitle: 'Positions',
  top: 'Top',
  center: 'Center',
  bottom: 'Bottom',
  topText: 'Top position snackbar',
  centerText: 'Center position snackbar',
  bottomText: 'Bottom position snackbar',
}

export default function SnackbarPositionsDemo(): ReactNode {
  const t = useDemoLocale(zh, en)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Space wrap size="small">
        <Button
          variant="tonal"
          color="primary"
          onClick={() => snackbar.open({ content: t.topText, position: 'top' })}
        >
          {t.top}
        </Button>
        <Button
          variant="tonal"
          color="primary"
          onClick={() => snackbar.open({ content: t.centerText, position: 'center' })}
        >
          {t.center}
        </Button>
        <Button
          variant="tonal"
          color="primary"
          onClick={() => snackbar.open({ content: t.bottomText, position: 'bottom' })}
        >
          {t.bottom}
        </Button>
      </Space>
    </section>
  )
}
