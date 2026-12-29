import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Icon, RailNavigation, RailNavigationItem } from 'varlet-react'
import type { RailNavigationValue } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function RailNavigationBasicDemo(): ReactNode {
  const [value, setValue] = useState<RailNavigationValue>('home')
  const [expanded, setExpanded] = useState(false)
  const t = useDemoLocale(
    {
      title: '紧凑与展开模式',
      toggle: expanded ? '收起' : '展开',
      home: '首页',
      search: '搜索',
      saved: '收藏',
      profile: '我的',
      active: '当前选中',
    },
    {
      title: 'Compact & Expanded Modes',
      toggle: expanded ? 'Collapse' : 'Expand',
      home: 'Home',
      search: 'Search',
      saved: 'Saved',
      profile: 'Profile',
      active: 'Active item',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="mb-3">
        <Button size="small" variant="tonal" onClick={() => setExpanded((prev) => !prev)}>
          {t.toggle}
        </Button>
      </div>
      <div className="flex h-[320px] overflow-hidden rounded-2xl border border-outline/30 bg-surface">
        <RailNavigation
          value={value}
          onValueChange={setValue}
          expanded={expanded}
          border
          start={
            <Button
              size="small"
              variant="text"
              onClick={() => setExpanded((prev) => !prev)}
              aria-label={t.toggle}
            >
              <Icon name="menu" size={20} />
            </Button>
          }
        >
          <RailNavigationItem value="home" label={t.home} icon={<Icon name="home" size={20} />} />
          <RailNavigationItem
            value="search"
            label={t.search}
            icon={<Icon name="magnify" size={20} />}
            badge
          />
          <RailNavigationItem
            value="saved"
            label={t.saved}
            icon={<Icon name="heart-outline" size={20} />}
            badge={12}
          />
          <RailNavigationItem
            value="profile"
            label={t.profile}
            icon={<Icon name="account-circle" size={20} />}
          />
        </RailNavigation>
        <div className="flex flex-1 items-center justify-center p-4 text-sm text-on-surface-variant">
          {t.active}: <strong className="ml-1 text-on-surface">{String(value)}</strong>
        </div>
      </div>
    </section>
  )
}
