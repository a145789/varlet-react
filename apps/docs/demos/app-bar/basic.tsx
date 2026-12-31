import type { ReactNode } from 'react'
import { AppBar, Button, Icon, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basic: '基本使用',
  slots: '添加左右插槽',
  centered: '标题居中',
  rightAligned: '标题靠右',
  largeSize: '大尺寸',
  title: '标题',
  centerTitle: '居中标题',
  rightTitle: '靠右标题',
  largeTitle: '大尺寸标题',
}

const EN = {
  basic: 'Basic Usage',
  slots: 'Add Left And Right Slot',
  centered: 'Centered Title',
  rightAligned: 'Right-Aligned Title',
  largeSize: 'Large Size',
  title: 'Title',
  centerTitle: 'Centered Title',
  rightTitle: 'Right Title',
  largeTitle: 'Large Title',
}

export default function AppBarBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  const leftBack = (
    <Button variant="text" shape="round" size="small" className="text-inherit" aria-label="Back">
      <Icon name="arrow-left" size={22} />
    </Button>
  )

  const rightActions = (
    <div className="flex items-center">
      <Button
        variant="text"
        shape="round"
        size="small"
        className="text-inherit"
        aria-label="Search"
      >
        <Icon name="magnify" size={20} />
      </Button>
      <Button
        variant="text"
        shape="round"
        size="small"
        className="text-inherit"
        aria-label="Favorite"
      >
        <Icon name="heart" size={20} />
      </Button>
      <Button variant="text" shape="round" size="small" className="text-inherit" aria-label="More">
        <Icon name="dots-vertical" size={20} />
      </Button>
    </div>
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.basic}</h3>
      <Space direction="column" size="normal">
        <AppBar title={t.title} />

        <h3 className="demo-title">{t.slots}</h3>
        <AppBar title={t.title} left={leftBack} right={rightActions} />

        <h3 className="demo-title">{t.centered}</h3>
        <AppBar
          title={t.centerTitle}
          titlePosition="center"
          left={
            <Button
              variant="text"
              shape="round"
              size="small"
              className="text-inherit"
              aria-label="Menu"
            >
              <Icon name="menu" size={20} />
            </Button>
          }
          right={
            <Button
              variant="text"
              shape="round"
              size="small"
              className="text-inherit"
              aria-label="Search"
            >
              <Icon name="magnify" size={20} />
            </Button>
          }
        />

        <h3 className="demo-title">{t.rightAligned}</h3>
        <AppBar
          title={t.rightTitle}
          titlePosition="right"
          left={leftBack}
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

        <h3 className="demo-title">{t.largeSize}</h3>
        <AppBar size="large" title={t.largeTitle} left={leftBack} right={rightActions} />
      </Space>
    </section>
  )
}
