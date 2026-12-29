import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Chip, Icon, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const INITIAL_TAGS = ['React 19', 'Base UI', 'Tailwind v4']

const ZH = {
  closableTitle: '可关闭纸片',
  reset: '重置标签',
  slotTitle: '图标插槽',
  leftSlot: '左侧插槽',
  rightSlot: '右侧插槽',
  bothSlots: '左右两侧插槽',
}

const EN = {
  closableTitle: 'Closable Chip',
  reset: 'Reset tags',
  slotTitle: 'Icon Slots',
  leftSlot: 'Left Slot',
  rightSlot: 'Right Slot',
  bothSlots: 'Left & Right Slots',
}

export default function ChipIconsAndClosableDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [tags, setTags] = useState<string[]>(INITIAL_TAGS)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.closableTitle}</h3>
        <Space align="center" size={[10, 10]}>
          {tags.map((tag) => (
            <Chip
              key={tag}
              color="primary"
              variant="tonal"
              closable
              onClose={() => setTags((prev) => prev.filter((item) => item !== tag))}
            >
              {tag}
            </Chip>
          ))}
          {tags.length === 0 && (
            <Button size="mini" variant="outlined" onClick={() => setTags(INITIAL_TAGS)}>
              {t.reset}
            </Button>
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
