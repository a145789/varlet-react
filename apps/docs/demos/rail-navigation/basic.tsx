import { useState } from 'react'
import type { ReactNode } from 'react'
import { Icon, RailNavigation, RailNavigationItem, Switch, Tooltip } from '@clencat/varlet-react'
import type { RailNavigationValue } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basicUsage: '基本使用',
  ripple: '水波效果',
  showLabel: '显示标签',
  home: '首页',
  search: '搜索',
  favorite: '收藏',
  account: '我的',
}

const EN = {
  basicUsage: 'Basic Usage',
  ripple: 'Ripple',
  showLabel: 'Show Label',
  home: 'Home',
  search: 'Search',
  favorite: 'Favorite',
  account: 'Account',
}

export default function RailNavigationBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [basicVal, setBasicVal] = useState<RailNavigationValue>(0)
  const [rippleVal, setRippleVal] = useState<RailNavigationValue>(0)
  const [labelVal, setLabelVal] = useState<RailNavigationValue>(0)
  const [showLabel, setShowLabel] = useState(false)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.basicUsage}</h3>
        <RailNavigation value={basicVal} onValueChange={setBasicVal}>
          <RailNavigationItem value={0} label={t.home} icon={<Icon name="home" size={20} />} />
          <RailNavigationItem value={1} label={t.search} icon={<Icon name="magnify" size={20} />} />
          <RailNavigationItem value={2} label={t.favorite} icon={<Icon name="heart" size={20} />} />
          <RailNavigationItem
            value={3}
            label={t.account}
            icon={<Icon name="account-circle" size={20} />}
          />
        </RailNavigation>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.ripple}</h3>
        <RailNavigation value={rippleVal} onValueChange={setRippleVal} ripple>
          <RailNavigationItem value={0} label={t.home} icon={<Icon name="home" size={20} />} />
          <RailNavigationItem value={1} label={t.search} icon={<Icon name="magnify" size={20} />} />
          <RailNavigationItem value={2} label={t.favorite} icon={<Icon name="heart" size={20} />} />
          <RailNavigationItem
            value={3}
            label={t.account}
            icon={<Icon name="account-circle" size={20} />}
          />
        </RailNavigation>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.showLabel}</h3>
        <div className="inline-flex flex-col items-start gap-3">
          <Switch checked={showLabel} onCheckedChange={setShowLabel} variant="md3" />
          <RailNavigation value={labelVal} onValueChange={setLabelVal} showLabel={showLabel}>
            <Tooltip content={t.home} side="right" disabled={showLabel}>
              <RailNavigationItem value={0} label={t.home} icon={<Icon name="home" size={20} />} />
            </Tooltip>
            <Tooltip content={t.search} side="right" disabled={showLabel}>
              <RailNavigationItem
                value={1}
                label={t.search}
                icon={<Icon name="magnify" size={20} />}
              />
            </Tooltip>
            <Tooltip content={t.favorite} side="right" disabled={showLabel}>
              <RailNavigationItem
                value={2}
                label={t.favorite}
                icon={<Icon name="heart" size={20} />}
              />
            </Tooltip>
            <Tooltip content={t.account} side="right" disabled={showLabel}>
              <RailNavigationItem
                value={3}
                label={t.account}
                icon={<Icon name="account-circle" size={20} />}
              />
            </Tooltip>
          </RailNavigation>
        </div>
      </section>
    </div>
  )
}
