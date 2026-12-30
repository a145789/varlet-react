import { useState } from 'react'
import type { ReactNode } from 'react'
import { AppBar, Button, Icon, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function AppBarBasicDemo(): ReactNode {
  const [action, setAction] = useState('')
  const t = useDemoLocale(
    {
      basic: '基础用法',
      slots: '添加左右插槽',
      centered: '标题居中',
      rightAligned: '标题靠右',
      largeSize: '大尺寸（MD3 Large）',
      title: '标题',
      centerTitle: '居中标题',
      rightTitle: '靠右标题',
      largeTitle: '大尺寸标题',
      back: '点击了返回',
      search: '点击了搜索',
      like: '点击了收藏',
      more: '点击了更多',
      menu: '点击了菜单',
    },
    {
      basic: 'Basic Usage',
      slots: 'Left & Right Slots',
      centered: 'Centered Title',
      rightAligned: 'Right-Aligned Title',
      largeSize: 'Large Size (MD3)',
      title: 'Title',
      centerTitle: 'Centered Title',
      rightTitle: 'Right Title',
      largeTitle: 'Large Title',
      back: 'Clicked Back',
      search: 'Clicked Search',
      like: 'Clicked Favorite',
      more: 'Clicked More',
      menu: 'Clicked Menu',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.basic}</h3>
      <Space direction="column" size="normal">
        <AppBar title={t.title} />

        <h3 className="demo-title">{t.slots}</h3>
        <AppBar
          title={t.title}
          left={
            <Button
              variant="text"
              shape="round"
              size="small"
              className="text-inherit"
              aria-label={t.back}
              onClick={() => setAction(t.back)}
            >
              <Icon name="arrow-left" size={22} />
            </Button>
          }
          right={
            <div className="flex items-center">
              <Button
                variant="text"
                shape="round"
                size="small"
                className="text-inherit"
                aria-label={t.search}
                onClick={() => setAction(t.search)}
              >
                <Icon name="magnify" size={20} />
              </Button>
              <Button
                variant="text"
                shape="round"
                size="small"
                className="text-inherit"
                aria-label={t.like}
                onClick={() => setAction(t.like)}
              >
                <Icon name="heart" size={20} />
              </Button>
              <Button
                variant="text"
                shape="round"
                size="small"
                className="text-inherit"
                aria-label={t.more}
                onClick={() => setAction(t.more)}
              >
                <Icon name="dots-vertical" size={20} />
              </Button>
            </div>
          }
        />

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
              aria-label={t.menu}
              onClick={() => setAction(t.menu)}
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
              aria-label={t.search}
              onClick={() => setAction(t.search)}
            >
              <Icon name="magnify" size={20} />
            </Button>
          }
        />

        <h3 className="demo-title">{t.rightAligned}</h3>
        <AppBar
          title={t.rightTitle}
          titlePosition="right"
          left={
            <Button
              variant="text"
              shape="round"
              size="small"
              className="text-inherit"
              aria-label={t.back}
              onClick={() => setAction(t.back)}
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
              aria-label={t.more}
              onClick={() => setAction(t.more)}
            >
              <Icon name="dots-vertical" size={20} />
            </Button>
          }
        />

        <h3 className="demo-title">{t.largeSize}</h3>
        <AppBar
          size="large"
          title={t.largeTitle}
          left={
            <Button
              variant="text"
              shape="round"
              size="small"
              className="text-inherit"
              aria-label={t.back}
              onClick={() => setAction(t.back)}
            >
              <Icon name="arrow-left" size={22} />
            </Button>
          }
          right={
            <div className="flex items-center">
              <Button
                variant="text"
                shape="round"
                size="small"
                className="text-inherit"
                aria-label={t.search}
                onClick={() => setAction(t.search)}
              >
                <Icon name="magnify" size={20} />
              </Button>
              <Button
                variant="text"
                shape="round"
                size="small"
                className="text-inherit"
                aria-label={t.like}
                onClick={() => setAction(t.like)}
              >
                <Icon name="heart" size={20} />
              </Button>
              <Button
                variant="text"
                shape="round"
                size="small"
                className="text-inherit"
                aria-label={t.more}
                onClick={() => setAction(t.more)}
              >
                <Icon name="dots-vertical" size={20} />
              </Button>
            </div>
          }
        />
      </Space>
      {action && <p className="demo-status">{action}</p>}
    </section>
  )
}
