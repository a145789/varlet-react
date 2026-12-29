import { useState } from 'react'
import type { ReactNode } from 'react'
import { Icon, Snackbar, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  sizeTitle: '图标尺寸',
  colorTitle: '图标颜色',
  clickTitle: '点击事件',
  clickHint: '点击图标触发提示',
  clickSuccess: '点击成功',
}

const EN = {
  sizeTitle: 'Icon Size',
  colorTitle: 'Icon Color',
  clickTitle: 'Click Event',
  clickHint: 'Tap the icon to trigger feedback',
  clickSuccess: 'Click success',
}

export default function IconSizesAndColorsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [open, setOpen] = useState(false)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.sizeTitle}</h3>
        <Space align="center" size={[12, 12]}>
          <Icon name="checkbox-marked-circle" size={18} />
          <Icon name="checkbox-marked-circle" size={24} />
          <Icon name="checkbox-marked-circle" size={28} />
          <Icon name="checkbox-marked-circle" size={34} />
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.colorTitle}</h3>
        <Space align="center" size={[12, 12]}>
          <Icon name="checkbox-marked-circle" size={28} color="var(--color-primary)" />
          <Icon name="information" size={28} color="var(--color-info)" />
          <Icon name="check" size={28} color="var(--color-success)" />
          <Icon name="warning" size={28} color="var(--color-warning)" />
          <Icon name="error" size={28} color="var(--color-danger)" />
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.clickTitle}</h3>
        <Space align="center" size={[10, 10]}>
          <Icon
            name="checkbox-marked-circle"
            size={30}
            color="var(--color-primary)"
            role="button"
            tabIndex={0}
            aria-label={t.clickTitle}
            className="cursor-pointer"
            onClick={() => setOpen(true)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setOpen(true)
              }
            }}
          />
          <span className="demo-status">{t.clickHint}</span>
        </Space>
      </section>

      <Snackbar open={open} onOpenChange={setOpen} type="success" content={t.clickSuccess} />
    </div>
  )
}
