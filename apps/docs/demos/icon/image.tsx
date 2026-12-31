import type { ReactNode } from 'react'
import { Icon, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '使用图片',
  altSmall: '品牌图标',
  altLarge: '圆形品牌图标',
}

const EN = {
  title: 'Use Image',
  altSmall: 'Brand logo',
  altLarge: 'Rounded brand logo',
}

export default function IconImageDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Space align="center" size={[16, 16]}>
        <Icon name="/logo.svg" size={36} alt={t.altSmall} className="rounded-xl object-cover" />
        <Icon name="/logo.svg" size={52} alt={t.altLarge} className="rounded-full object-cover" />
      </Space>
    </section>
  )
}
