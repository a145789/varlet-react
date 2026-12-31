import type { ReactNode } from 'react'
import { Badge, Chip, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  contentTitle: '自定义徽标内容',
  maxTitle: '最大值',
  customColorTitle: '自定义徽标颜色',
  customValueTitle: '自定义徽标值',
  badgeLabel: '徽标',
}

const EN = {
  contentTitle: 'Custom Badge Content',
  maxTitle: 'Maximum',
  customColorTitle: 'Custom Badge Color',
  customValueTitle: 'Custom Badge Value',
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
        <Badge value={0} classNames={{ content: 'bg-[#6200ea] text-white' }}>
          <Chip>{t.badgeLabel}</Chip>
        </Badge>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.customValueTitle}</h3>
        <Badge value="100000000" classNames={{ content: 'max-w-[44px] truncate' }}>
          <Chip>{t.badgeLabel}</Chip>
        </Badge>
      </section>
    </div>
  )
}
