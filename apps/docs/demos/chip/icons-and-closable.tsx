import { useState } from 'react'
import type { ReactNode } from 'react'
import { Chip, Icon, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  closableTitle: '可关闭纸片',
  slotTitle: '添加插槽',
  leftSlot: '左侧插槽',
  rightSlot: '右侧插槽',
  bothSlots: '左右两侧插槽',
}

const EN = {
  closableTitle: 'Can Close Chip',
  slotTitle: 'Add Slot',
  leftSlot: 'Left Slot',
  rightSlot: 'Right Slot',
  bothSlots: 'Left And Right Slot',
}

export default function ChipIconsAndClosableDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [show, setShow] = useState(true)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.closableTitle}</h3>
        <Space align="center" size={[10, 10]}>
          {show && (
            <Chip closable onClose={() => setShow(false)}>
              {t.closableTitle}
            </Chip>
          )}
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.slotTitle}</h3>
        <Space size={[10, 10]}>
          <Chip startIcon={<Icon name="star" size={14} />}>{t.leftSlot}</Chip>
          <Chip endIcon={<Icon name="fire" size={14} />}>{t.rightSlot}</Chip>
          <Chip
            startIcon={<Icon name="account-circle" size={14} />}
            endIcon={<Icon name="cake-variant" size={14} />}
          >
            {t.bothSlots}
          </Chip>
        </Space>
      </section>
    </div>
  )
}
