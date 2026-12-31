import type { ReactNode } from 'react'
import { Button, Icon, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ROUND_ITEMS = [
  { color: 'default', icon: 'bookmark' },
  { color: 'primary', icon: 'plus' },
  { color: 'info', icon: 'information' },
  { color: 'success', icon: 'check' },
  { color: 'warning', icon: 'warning' },
  { color: 'danger', icon: 'window-close' },
] as const

const ZH = {
  blockTitle: '块级按钮',
  blockBtn: '块级按钮',
  tonalRound: 'Tonal 圆形按钮',
  textRound: '透明圆形按钮',
  fabTitle: 'FAB 按钮',
}

const EN = {
  blockTitle: 'Block Button',
  blockBtn: 'Block Button',
  tonalRound: 'Tonal Round Button',
  textRound: 'Text Round Button',
  fabTitle: 'FAB Button',
}

export default function ButtonShapesDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.blockTitle}</h3>
        <Button block color="primary">
          {t.blockBtn}
        </Button>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.tonalRound}</h3>
        <Space size={[10, 10]}>
          {ROUND_ITEMS.map(({ color, icon }) => (
            <Button key={color} color={color} shape="round" variant="tonal" aria-label={icon}>
              <Icon name={icon} />
            </Button>
          ))}
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.textRound}</h3>
        <Space size={[10, 10]}>
          {ROUND_ITEMS.map(({ color, icon }) => (
            <Button key={color} color={color} shape="round" variant="text" aria-label={icon}>
              <Icon name={icon} />
            </Button>
          ))}
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.fabTitle}</h3>
        <Space size={[10, 10]}>
          <Button color="primary" shape="fab" variant="tonal" aria-label="plus">
            <Icon name="plus" size={24} />
          </Button>
          <Button color="info" shape="fab" variant="tonal" aria-label="information">
            <Icon name="information" size={24} />
          </Button>
          <Button color="success" shape="fab" variant="tonal" aria-label="check">
            <Icon name="check" size={24} />
          </Button>
        </Space>
      </section>
    </div>
  )
}
