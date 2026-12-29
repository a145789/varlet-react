import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Snackbar, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '加载状态',
  loading: '加载中',
  submitting: '提交中',
  autoLoading: '自动加载 (2s)',
  done: '请求已完成',
}

const EN = {
  title: 'Loading Status',
  loading: 'Loading',
  submitting: 'Submitting',
  autoLoading: 'Auto Loading (2s)',
  done: 'Request completed',
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

export default function ButtonLoadingDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [toastOpen, setToastOpen] = useState(false)

  async function handleAutoLoading(): Promise<void> {
    await wait(2000)
    setToastOpen(true)
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Space size={[10, 10]}>
        <Button color="primary" loading>
          {t.loading}
        </Button>
        <Button variant="outlined" color="info" loading>
          {t.submitting}
        </Button>
        <Button color="success" autoLoading onClick={handleAutoLoading}>
          {t.autoLoading}
        </Button>
      </Space>
      <Snackbar open={toastOpen} onOpenChange={setToastOpen} type="success" content={t.done} />
    </section>
  )
}
