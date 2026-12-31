import type { ReactNode } from 'react'
import { AppBar, Button, Icon, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function AppBarColorsAndStyleDemo(): ReactNode {
  const t = useDemoLocale(
    {
      title: '圆角与弱背景色',
      defaultColor: '默认颜色',
      surface: '弱背景色',
      round: '开启圆角',
      gradient: '自定义渐变背景',
    },
    {
      title: 'Round & Surface App Bar',
      defaultColor: 'Default Color',
      surface: 'Surface App Bar',
      round: 'Use Border Radius',
      gradient: 'Custom Gradient',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Space direction="column" size="normal">
        <AppBar title={t.defaultColor} color="default" />
        <AppBar
          title={t.surface}
          color="surface"
          elevation={false}
          left={
            <Button
              variant="text"
              shape="round"
              size="small"
              className="text-inherit"
              aria-label="Back"
            >
              <Icon name="arrow-left" size={20} />
            </Button>
          }
          right={
            <Button
              variant="text"
              shape="round"
              size="small"
              className="text-inherit"
              aria-label="More"
            >
              <Icon name="dots-vertical" size={20} />
            </Button>
          }
        />
        <AppBar title={t.round} color="primary" round elevation={4} />
        <AppBar
          title={t.gradient}
          color="linear-gradient(to right top, rgba(29, 68, 147, 0.85) 0%, rgba(74, 198, 170, 0.95) 100%)"
          textColor="#ffffff"
          round
        />
      </Space>
    </section>
  )
}
