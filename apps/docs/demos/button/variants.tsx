import type { ReactNode } from 'react'
import { Button, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const COLORS = ['default', 'primary', 'info', 'success', 'warning', 'danger'] as const

const ZH = {
  elevated: 'Elevated 按钮',
  filled: 'Filled 按钮',
  tonal: 'Tonal 按钮',
  outlined: '外边框按钮',
  text: '文字按钮',
  disabled: '禁用状态',
  default: '默认按钮',
  primary: '主要按钮',
  info: '信息按钮',
  success: '成功按钮',
  warning: '警告按钮',
  danger: '危险按钮',
}

const EN = {
  elevated: 'Elevated Button',
  filled: 'Filled Button',
  tonal: 'Tonal Button',
  outlined: 'Outlined Button',
  text: 'Text Button',
  disabled: 'Disabled Status',
  default: 'Default',
  primary: 'Primary',
  info: 'Info',
  success: 'Success',
  warning: 'Warning',
  danger: 'Danger',
}

export default function ButtonVariantsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  const variants = [
    { key: 'elevated', title: t.elevated },
    { key: 'filled', title: t.filled },
    { key: 'tonal', title: t.tonal },
    { key: 'outlined', title: t.outlined },
    { key: 'text', title: t.text },
  ] as const

  return (
    <div className="flex flex-col gap-5">
      {variants.map(({ key, title }) => (
        <section key={key} className="demo-section">
          <h3 className="demo-title">{title}</h3>
          <Space size={[10, 10]}>
            {COLORS.map((color) => (
              <Button key={color} variant={key} color={color}>
                {t[color]}
              </Button>
            ))}
          </Space>
        </section>
      ))}

      <section className="demo-section">
        <h3 className="demo-title">{t.disabled}</h3>
        <Space size={[10, 10]}>
          <Button disabled>{t.disabled}</Button>
          <Button variant="outlined" disabled>
            {t.disabled}
          </Button>
          <Button variant="text" disabled>
            {t.disabled}
          </Button>
        </Space>
      </section>
    </div>
  )
}
