import type { ReactNode } from 'react'
import { Chip, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const COLORS = ['default', 'primary', 'success', 'danger', 'warning', 'info'] as const

const ZH = {
  filled: '填充纸片',
  tonal: '柔和纸片 (Tonal)',
  outlined: '空心纸片 (Outlined)',
  default: '默认纸片',
  primary: '主要纸片',
  success: '成功纸片',
  danger: '危险纸片',
  warning: '警告纸片',
  info: '信息纸片',
}

const EN = {
  filled: 'Filled Chip',
  tonal: 'Tonal Chip',
  outlined: 'Outlined Chip',
  default: 'Default',
  primary: 'Primary',
  success: 'Success',
  danger: 'Danger',
  warning: 'Warning',
  info: 'Info',
}

export default function ChipVariantsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  const variants = [
    { key: 'filled', title: t.filled },
    { key: 'tonal', title: t.tonal },
    { key: 'outlined', title: t.outlined },
  ] as const

  return (
    <div className="flex flex-col gap-5">
      {variants.map(({ key, title }) => (
        <section key={key} className="demo-section">
          <h3 className="demo-title">{title}</h3>
          <Space size={[10, 10]}>
            {COLORS.map((color) => (
              <Chip key={color} variant={key} color={color}>
                {t[color]}
              </Chip>
            ))}
          </Space>
        </section>
      ))}
    </div>
  )
}
