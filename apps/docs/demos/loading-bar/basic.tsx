import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Space, loadingBar } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  title: '基本使用',
  start: '开始',
  finish: '结束',
  error: '错误',
  custom: '自定义样式',
  reset: '重置样式',
}

const en = {
  title: 'Basic Usage',
  start: 'Start',
  finish: 'Finish',
  error: 'Error',
  custom: 'Custom Style',
  reset: 'Reset Style',
}

export default function LoadingBarBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [customStyle, setCustomStyle] = useState(false)

  function toggleStyle(): void {
    if (customStyle) {
      loadingBar.resetConfig()
    } else {
      loadingBar.setConfig({
        color: '#10afef',
        errorColor: '#ff8800',
        height: 5,
      })
    }
    setCustomStyle(!customStyle)
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Space direction="column" size={12}>
        <Button color="primary" block onClick={() => loadingBar.start()}>
          {t.start}
        </Button>
        <Button color="success" block onClick={() => loadingBar.finish()}>
          {t.finish}
        </Button>
        <Button color="danger" block onClick={() => loadingBar.error()}>
          {t.error}
        </Button>
        <Button variant="tonal" color="primary" block onClick={toggleStyle}>
          {customStyle ? t.reset : t.custom}
        </Button>
      </Space>
    </section>
  )
}
