import type { ReactNode } from 'react'
import { AppBar, Button, Icon, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function AppBarColorsAndStyleDemo(): ReactNode {
  const t = useDemoLocale(
    {
      title: '圆角、表面色与阴影',
      defaultColor: '默认颜色',
      surface: '表面色（无阴影）',
      round: '圆角导航栏',
      gradient: '自定义渐变背景',
    },
    {
      title: 'Round, Surface & Elevation',
      defaultColor: 'Default Color',
      surface: 'Surface (No Elevation)',
      round: 'Round AppBar',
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
            <Button variant="text" shape="round" size="small" className="text-inherit">
              <Icon name="arrow-left" size={20} />
            </Button>
          }
          right={
            <Button variant="text" shape="round" size="small" className="text-inherit">
              <Icon name="dots-vertical" size={20} />
            </Button>
          }
        />
        <AppBar title={t.round} color="primary" round elevation={4} />
        <AppBar
          title={t.gradient}
          color="linear-gradient(90deg, rgba(29,68,147,0.92) 0%, rgba(74,198,170,0.92) 100%)"
          textColor="#ffffff"
          round
        />
      </Space>
    </section>
  )
}
