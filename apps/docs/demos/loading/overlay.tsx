import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Card, Loading } from 'varlet-react'
import type { LoadingType } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const LOADING_TYPES: readonly LoadingType[] = ['circle', 'cube', 'wave', 'rect', 'disappear']

const ZH = {
  title: '包裹内容',
  open: '打开',
  close: '关闭',
  description: 'LOADING',
  cardTitle: '介绍',
  cardDesc:
    'Varlet React 是一个基于 React 19、Base UI 与 Tailwind CSS v4 的 Material Design 3 风格移动端组件库。',
}

const EN = {
  title: 'Wrap Content',
  open: 'Open',
  close: 'Close',
  description: 'LOADING',
  cardTitle: 'Intro',
  cardDesc:
    'Varlet React is a Material Design 3 mobile component library built with React 19, Base UI, and Tailwind CSS v4.',
}

export default function LoadingOverlayDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [loading, setLoading] = useState(false)
  const [type, setType] = useState<LoadingType>('circle')

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="mb-2.5 flex flex-wrap items-center gap-2">
        <Button color="primary" size="small" onClick={() => setLoading((prev) => !prev)}>
          {loading ? t.close : t.open}
        </Button>
      </div>
      <div className="mb-3 flex flex-wrap gap-1.5">
        {LOADING_TYPES.map((item) => (
          <Button
            key={item}
            size="mini"
            variant={type === item ? 'filled' : 'tonal'}
            color={type === item ? 'primary' : 'default'}
            onClick={() => {
              setType(item)
              setLoading(true)
            }}
          >
            {item}
          </Button>
        ))}
      </div>
      <Loading type={type} description={t.description} loading={loading} color="primary">
        <Card title={t.cardTitle} description={t.cardDesc} />
      </Loading>
    </section>
  )
}
