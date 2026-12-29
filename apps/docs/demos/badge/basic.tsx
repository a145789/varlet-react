import type { ReactNode } from 'react'
import { Badge, Chip, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  contentTitle: '自定义徽标内容',
  maxTitle: '最大值截断',
  customColorTitle: '自定义徽标样式',
  badgeLabel: '徽标',
}

const EN = {
  contentTitle: 'Custom Badge Content',
  maxTitle: 'Maximum Value',
  customColorTitle: 'Custom Badge Style',
  badgeLabel: 'Badge',
}

export default function BadgeBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.contentTitle}</h3>
        <Space align="center" size={[12, 16]}>
          <Badge color="danger" value="badge" />
          <Badge color="danger" value="hot" />
          <Badge color="danger" value={66} />
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.maxTitle}</h3>
        <Space align="center" size={[12, 16]}>
          <Badge color="danger" value={88} maxValue={99} />
          <Badge color="danger" value={188} maxValue={99} />
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.customColorTitle}</h3>
        <Space align="center" size={[12, 20]}>
          <Badge value="NEW" classNames={{ content: 'bg-[#6200ea] text-white' }}>
            <Chip>{t.badgeLabel}</Chip>
          </Badge>
          <Badge value="999+" color="primary" classNames={{ content: 'max-w-[44px] truncate' }}>
            <Chip>{t.badgeLabel}</Chip>
          </Badge>
        </Space>
      </section>
    </div>
  )
}
