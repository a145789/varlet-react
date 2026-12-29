import { useState } from 'react'
import type { ReactNode } from 'react'
import { Badge, Button, Chip, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  dotTitle: '圆点徽标',
  hiddenTitle: '隐藏徽标',
  badge: '徽标',
  toggle: '点击改变状态',
}

const EN = {
  dotTitle: 'Dot Badge',
  hiddenTitle: 'Hidden Badge',
  badge: 'Badge',
  toggle: 'Toggle Hidden',
}

export default function BadgeDotAndHiddenDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [hidden, setHidden] = useState(false)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.dotTitle}</h3>
        <Space align="center" size={[12, 20]}>
          <Badge dot color="danger" />
          <Badge dot color="danger">
            <Chip>{t.badge}</Chip>
          </Badge>
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.hiddenTitle}</h3>
        <Space align="center" size={[12, 16]}>
          <Badge color="danger" value={12} hidden={hidden}>
            <Chip>{t.badge}</Chip>
          </Badge>
          <Button color="success" size="small" onClick={() => setHidden((prev) => !prev)}>
            {t.toggle}
          </Button>
        </Space>
      </section>
    </div>
  )
}
