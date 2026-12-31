import type { ReactNode } from 'react'
import { Link, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '下划线模式',
  always: '始终显示',
  hover: '悬停显示',
  none: '不显示',
}

const EN = {
  title: 'Underline',
  always: 'Always',
  hover: 'Hover',
  none: 'Never',
}

export default function LinkUnderlineDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Space size={[12, 16]}>
        <Link underline="always" href="#always" onClick={(e) => e.preventDefault()}>
          {t.always}
        </Link>
        <Link underline="hover" href="#hover" onClick={(e) => e.preventDefault()}>
          {t.hover}
        </Link>
        <Link underline="none" href="#none" onClick={(e) => e.preventDefault()}>
          {t.none}
        </Link>
      </Space>
    </section>
  )
}
