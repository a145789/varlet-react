import type { ReactNode } from 'react'
import { Button, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '加载状态',
  loading: '加载状态',
}

const EN = {
  title: 'Loading Status',
  loading: 'Loading Status',
}

export default function ButtonLoadingDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Space size={[10, 10]}>
        <Button loading color="primary">
          {t.loading}
        </Button>
        <Button loading color="info" loadingType="rect">
          {t.loading}
        </Button>
        <Button loading color="success" loadingType="disappear">
          {t.loading}
        </Button>
        <Button loading color="danger" loadingType="cube">
          {t.loading}
        </Button>
        <Button loading color="warning" loadingType="wave">
          {t.loading}
        </Button>
      </Space>
    </section>
  )
}
