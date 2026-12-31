import type { ReactNode } from 'react'
import { Badge, Chip, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  positionTitle: '不同定位徽标',
  offsetTitle: '自定义偏移量',
  rightTop: '右上',
  rightBottom: '右下',
  leftTop: '左上',
  leftBottom: '左下',
  badge: '徽标',
}

const EN = {
  positionTitle: 'Different Positioning Badges',
  offsetTitle: 'Custom Offset',
  rightTop: 'The Upper Right',
  rightBottom: 'The Lower Right',
  leftTop: 'The Upper Left',
  leftBottom: 'The Lower Left',
  badge: 'Badge',
}

export default function BadgePositionDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.positionTitle}</h3>
        <Space size={[16, 24]}>
          <Badge color="danger" value={0} position="right-top">
            <Chip>{t.rightTop}</Chip>
          </Badge>
          <Badge color="danger" value={0} position="right-bottom">
            <Chip>{t.rightBottom}</Chip>
          </Badge>
          <Badge color="danger" value={0} position="left-top">
            <Chip>{t.leftTop}</Chip>
          </Badge>
          <Badge color="danger" value={0} position="left-bottom">
            <Chip>{t.leftBottom}</Chip>
          </Badge>
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.offsetTitle}</h3>
        <Space size={[16, 24]}>
          <Badge color="danger" value={0} offsetX={6} offsetY={6} position="right-top">
            <Chip>{t.badge}</Chip>
          </Badge>
          <Badge color="danger" value={0} offsetX={6} offsetY={6} position="right-bottom">
            <Chip>{t.badge}</Chip>
          </Badge>
          <Badge color="danger" value={0} offsetX={6} offsetY={6} position="left-top">
            <Chip>{t.badge}</Chip>
          </Badge>
          <Badge color="danger" value={0} offsetX={6} offsetY={6} position="left-bottom">
            <Chip>{t.badge}</Chip>
          </Badge>
        </Space>
      </section>
    </div>
  )
}
