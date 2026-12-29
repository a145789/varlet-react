import type { ReactNode } from 'react'
import { Loading, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '颜色',
  custom: '自定义颜色',
}

const EN = {
  title: 'Color',
  custom: 'Custom Color',
}

export default function LoadingColorsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.title}</h3>
        <Space align="center" justify="space-between" className="w-full py-2">
          <Loading color="default" />
          <Loading color="primary" />
          <Loading color="info" />
          <Loading color="success" />
          <Loading color="warning" />
          <Loading color="danger" />
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.custom}</h3>
        <Space align="center" size={[24, 16]}>
          <Loading type="circle" color="var(--color-info)" />
          <Loading type="wave" color="#ff5722" />
          <Loading type="dots" color="#009688" />
        </Space>
      </section>
    </div>
  )
}
