import { useState } from 'react'
import type { ReactNode } from 'react'
import { Badge, Icon, RailNavigation, RailNavigationItem } from '@clencat/varlet-react'
import type { RailNavigationValue } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  matchByName: '通过名称匹配',
  disabled: '禁用选项',
  badge: '徽标提示',
  home: '首页',
  search: '搜索',
  favorite: '收藏',
  account: '我的',
}

const EN = {
  matchByName: 'Match By Name',
  disabled: 'Disabled',
  badge: 'Badge',
  home: 'Home',
  search: 'Search',
  favorite: 'Favorite',
  account: 'Account',
}

export default function RailNavigationStatesAndBadgesDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [nameVal, setNameVal] = useState<RailNavigationValue>('home')
  const [disabledVal, setDisabledVal] = useState<RailNavigationValue>(0)
  const [badgeVal, setBadgeVal] = useState<RailNavigationValue>(0)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.matchByName}</h3>
        <RailNavigation value={nameVal} onValueChange={setNameVal}>
          <RailNavigationItem value="home" label={t.home} icon={<Icon name="home" size={20} />} />
          <RailNavigationItem
            value="search"
            label={t.search}
            icon={<Icon name="magnify" size={20} />}
          />
          <RailNavigationItem
            value="favorite"
            label={t.favorite}
            icon={<Icon name="heart" size={20} />}
          />
          <RailNavigationItem
            value="account"
            label={t.account}
            icon={<Icon name="account-circle" size={20} />}
          />
        </RailNavigation>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.disabled}</h3>
        <RailNavigation value={disabledVal} onValueChange={setDisabledVal}>
          <RailNavigationItem value={0} label={t.home} icon={<Icon name="home" size={20} />} />
          <RailNavigationItem
            value={1}
            label={t.search}
            icon={<Icon name="magnify" size={20} />}
            disabled
          />
          <RailNavigationItem value={2} label={t.favorite} icon={<Icon name="heart" size={20} />} />
          <RailNavigationItem
            value={3}
            label={t.account}
            icon={<Icon name="account-circle" size={20} />}
          />
        </RailNavigation>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.badge}</h3>
        <RailNavigation value={badgeVal} onValueChange={setBadgeVal}>
          <RailNavigationItem value={0} label={t.home} icon={<Icon name="home" size={20} />} />
          <RailNavigationItem
            value={1}
            label={t.search}
            icon={<Icon name="magnify" size={20} />}
            badge
          />
          <RailNavigationItem
            value={2}
            label={t.favorite}
            icon={<Icon name="heart" size={20} />}
            badge={<Badge color="primary" value={6} />}
          />
          <RailNavigationItem
            value={3}
            label={t.account}
            icon={<Icon name="account-circle" size={20} />}
          />
        </RailNavigation>
      </section>
    </div>
  )
}
