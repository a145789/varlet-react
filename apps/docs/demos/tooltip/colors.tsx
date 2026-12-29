import type { ReactNode } from 'react'
import { Button, Space, Tooltip } from 'varlet-react'
import type { TooltipColor } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '主题色与自定义颜色',
  defaultLabel: '默认',
  primaryLabel: '主要',
  infoLabel: '信息',
  successLabel: '成功',
  warningLabel: '警告',
  dangerLabel: '危险',
  customLabel: '自定义颜色',
  tooltipText: 'Tooltip',
}

const en = {
  sectionTitle: 'Theme Color & Custom Color',
  defaultLabel: 'Default',
  primaryLabel: 'Primary',
  infoLabel: 'Info',
  successLabel: 'Success',
  warningLabel: 'Warning',
  dangerLabel: 'Danger',
  customLabel: 'Custom Color',
  tooltipText: 'Tooltip',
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
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Space wrap size="small">
        {COLORS.map((color) => (
          <Tooltip key={color} color={color} content={labels[color]}>
            <Button color={color}>{labels[color]}</Button>
          </Tooltip>
        ))}
        <Tooltip content={t.tooltipText} arrow={false} className="bg-[#d81b60] text-white">
          <Button variant="outlined" color="primary">
            {t.customLabel}
          </Button>
        </Tooltip>
      </Space>
    </section>
  )
}
