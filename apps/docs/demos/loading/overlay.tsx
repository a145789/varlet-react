import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Card, Loading } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '包裹内容',
  open: '打开',
  close: '关闭',
  cardTitle: '介绍',
  cardDesc: 'Varlet React 是一个基于 React 19 开发的 Material 风格移动端组件库。',
}

const EN = {
  title: 'Wrap',
  open: 'Open',
  close: 'Close',
  cardTitle: 'Intro',
  cardDesc: 'Varlet React is a Material design mobile component library built with React 19.',
}

export default function LoadingOverlayDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [loading, setLoading] = useState(false)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div>
        <Button onClick={() => setLoading((prev) => !prev)}>{loading ? t.close : t.open}</Button>
      </div>
      <Loading className="w-fit" description="LOADING" loading={loading}>
        <Card title={t.cardTitle} description={t.cardDesc} />
      </Loading>
    </section>
  )
}
