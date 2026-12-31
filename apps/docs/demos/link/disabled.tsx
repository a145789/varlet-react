import type { ReactNode } from 'react'
import { Link, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '禁用状态',
  disabled: '禁用链接',
  disabledAlways: '禁用（始终下划线）',
}

const EN = {
  title: 'Disabled Status',
  disabled: 'Disabled Link',
  disabledAlways: 'Disabled (always underline)',
}

export default function LinkDisabledDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Space size={[12, 16]}>
        <Link disabled href="#disabled">
          {t.disabled}
        </Link>
        <Link disabled underline="always" href="#disabled-always">
          {t.disabledAlways}
        </Link>
      </Space>
    </section>
  )
}
