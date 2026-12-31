import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Space, loadingBar } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  title: '基本使用',
  start: '开始',
  finish: '结束',
  error: '错误',
  custom: '设置样式',
  clear: '清除样式',
}

const en = {
  title: 'Basic Usage',
  start: 'Start',
  finish: 'Finish',
  error: 'Error',
  custom: 'Custom Style',
  clear: 'Clear Style',
}

export default function LoadingBarBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [hasCustomStyle, setHasCustomStyle] = useState(false)

  function toggleStyle(): void {
    if (hasCustomStyle) {
      loadingBar.resetConfig()
    } else {
      loadingBar.setConfig({
        errorColor: '#ff8800',
        color: '#10afef',
        height: 5,
      })
    }
    setHasCustomStyle(!hasCustomStyle)
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Space direction="column" size={12}>
        <Button color="primary" block onClick={() => loadingBar.start()}>
          {t.start}
        </Button>
        <Button color="primary" block onClick={() => loadingBar.finish()}>
          {t.finish}
        </Button>
        <Button color="primary" block onClick={() => loadingBar.error()}>
          {t.error}
        </Button>
        <Button color="primary" block onClick={toggleStyle}>
          {hasCustomStyle ? t.clear : t.custom}
        </Button>
      </Space>
    </section>
  )
}
