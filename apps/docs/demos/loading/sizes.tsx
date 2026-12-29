import type { ReactNode } from 'react'
import { Loading, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '大小',
}

const EN = {
  title: 'Size',
}

export default function LoadingSizesDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-4 py-1">
        <Space align="center" justify="space-between" className="w-full">
          <Loading type="circle" size="mini" />
          <Loading type="circle" size="small" />
          <Loading type="circle" size="normal" />
          <Loading type="circle" size="large" />
        </Space>
        <Space align="center" justify="space-between" className="w-full">
          <Loading type="wave" size="mini" />
          <Loading type="wave" size="small" />
          <Loading type="wave" size="normal" />
          <Loading type="wave" size="large" />
        </Space>
        <Space align="center" justify="space-between" className="w-full">
          <Loading type="dots" size="mini" />
          <Loading type="dots" size="small" />
          <Loading type="dots" size="normal" />
          <Loading type="dots" size="large" />
        </Space>
      </div>
    </section>
  )
}
