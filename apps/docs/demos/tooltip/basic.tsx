import type { ReactNode } from 'react'
import { Button, Icon, Space, Tooltip } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '基本使用与内容插槽',
  basicUsage: '基本使用',
  contentSlot: '内容插槽',
  noArrow: '隐藏箭头',
  disabled: '禁用提示',
  tooltipText: '提示信息',
  noArrowText: '无指示箭头',
}

const en = {
  sectionTitle: 'Basic Usage & Content Slot',
  basicUsage: 'Basic Usage',
  contentSlot: 'Content Slot',
  noArrow: 'No Arrow',
  disabled: 'Disabled',
  tooltipText: 'Tooltip',
  noArrowText: 'Without arrow',
}

export default function TooltipBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Space wrap size="small">
        <Tooltip content={t.tooltipText}>
          <Button color="primary">{t.basicUsage}</Button>
        </Tooltip>
        <Tooltip
          content={
            <span className="inline-flex items-center gap-1">
              <Icon name="star" size={16} />
              <span>{t.tooltipText}</span>
            </span>
          }
        >
          <Button color="primary">{t.contentSlot}</Button>
        </Tooltip>
        <Tooltip content={t.noArrowText} arrow={false}>
          <Button variant="tonal" color="primary">
            {t.noArrow}
          </Button>
        </Tooltip>
        <Tooltip content={t.tooltipText} disabled>
          <Button variant="outlined" color="primary">
            {t.disabled}
          </Button>
        </Tooltip>
      </Space>
    </section>
  )
}
