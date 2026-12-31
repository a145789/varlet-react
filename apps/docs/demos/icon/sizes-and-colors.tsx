import type { ReactNode } from 'react'
import { Icon, Space, snackbar } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  sizeTitle: '图标尺寸',
  colorTitle: '图标颜色',
  clickTitle: '点击事件',
  clickSuccess: '点击成功',
}

const EN = {
  sizeTitle: 'Icon Size',
  colorTitle: 'Icon Color',
  clickTitle: 'Click Event',
  clickSuccess: 'Click success',
}

export default function IconSizesAndColorsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.sizeTitle}</h3>
        <Space align="center" size={[12, 12]}>
          <Icon name="checkbox-marked-circle" />
          <Icon name="checkbox-marked-circle" size={26} />
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.colorTitle}</h3>
        <Space align="center" size={[12, 12]}>
          <Icon name="checkbox-marked-circle" color="var(--color-primary)" />
          <Icon name="checkbox-marked-circle" color="var(--color-success)" />
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.clickTitle}</h3>
        <div>
          <Icon
            name="checkbox-marked-circle"
            color="var(--color-primary)"
            role="button"
            tabIndex={0}
            aria-label={t.clickTitle}
            className="cursor-pointer"
            onClick={() => snackbar.success(t.clickSuccess)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                snackbar.success(t.clickSuccess)
              }
            }}
          />
        </div>
      </section>
    </div>
  )
}
