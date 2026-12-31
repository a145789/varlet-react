import type { ReactNode } from 'react'
import { Button, Space, Tooltip } from '@clencat/varlet-react'
import type { TooltipColor } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  themeColor: '主题色',
  defaultLabel: '默认',
  primaryLabel: '主要',
  infoLabel: '信息',
  successLabel: '成功',
  warningLabel: '警告',
  dangerLabel: '危险',
  customColor: '自定义颜色',
}

const en = {
  themeColor: 'Theme Color',
  defaultLabel: 'Default',
  primaryLabel: 'Primary',
  infoLabel: 'Info',
  successLabel: 'Success',
  warningLabel: 'Warning',
  dangerLabel: 'Danger',
  customColor: 'Custom Color',
}

const COLORS: readonly TooltipColor[] = [
  'default',
  'primary',
  'info',
  'success',
  'warning',
  'danger',
]

export default function TooltipColorsDemo(): ReactNode {
  const t = useDemoLocale(zh, en)

  const labels: Record<TooltipColor, string> = {
    default: t.defaultLabel,
    primary: t.primaryLabel,
    info: t.infoLabel,
    success: t.successLabel,
    warning: t.warningLabel,
    danger: t.dangerLabel,
  }

  return (
    <div className="flex flex-col gap-4">
      <section className="demo-section">
        <h3 className="demo-title">{t.themeColor}</h3>
        <Space wrap size="small">
          {COLORS.map((color) => (
            <Tooltip key={color} color={color} content="Tooltip">
              <Button color={color}>{labels[color]}</Button>
            </Tooltip>
          ))}
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.customColor}</h3>
        <div>
          <Tooltip content="Tooltip" arrow={false} className="bg-[#d81b60] text-white">
            <Button color="primary">{t.customColor}</Button>
          </Tooltip>
        </div>
      </section>
    </div>
  )
}
