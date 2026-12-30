import { useState } from 'react'
import type { ReactNode } from 'react'
import { Badge, Icon, RailNavigation, RailNavigationItem } from 'varlet-react'
import type { RailNavigationValue } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  matchByName: '通过名称匹配',
  disabled: '禁用选项',
  badge: '徽标提示',
  home: '首页',
  search: '搜索',
  favorite: '收藏',
  account: '我的',
  active: '当前选中',
}

const EN = {
  matchByName: 'Match by Name',
  disabled: 'Disabled',
  badge: 'Badge',
  home: 'Home',
  search: 'Search',
  favorite: 'Favorite',
  account: 'Account',
  active: 'Active item',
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
        <div className="flex h-[280px] overflow-hidden rounded-2xl border border-outline/30 bg-surface">
          <RailNavigation value={nameVal} onValueChange={setNameVal} border>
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
          <div className="flex flex-1 items-center justify-center p-4 text-sm text-on-surface-variant">
            {t.active}: <strong className="ml-1 text-on-surface">{String(nameVal)}</strong>
          </div>
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.disabled}</h3>
        <div className="flex h-[280px] overflow-hidden rounded-2xl border border-outline/30 bg-surface">
          <RailNavigation value={disabledVal} onValueChange={setDisabledVal} border>
            <RailNavigationItem value={0} label={t.home} icon={<Icon name="home" size={20} />} />
            <RailNavigationItem
              value={1}
              label={t.search}
              icon={<Icon name="magnify" size={20} />}
              disabled
            />
            <RailNavigationItem
              value={2}
              label={t.favorite}
              icon={<Icon name="heart" size={20} />}
            />
            <RailNavigationItem
              value={3}
              label={t.account}
              icon={<Icon name="account-circle" size={20} />}
            />
          </RailNavigation>
          <div className="flex flex-1 items-center justify-center p-4 text-sm text-on-surface-variant">
            {t.active}: <strong className="ml-1 text-on-surface">{String(disabledVal)}</strong>
          </div>
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.badge}</h3>
        <div className="flex h-[280px] overflow-hidden rounded-2xl border border-outline/30 bg-surface">
          <RailNavigation value={badgeVal} onValueChange={setBadgeVal} border>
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
              badge={12}
            />
          </RailNavigation>
          <div className="flex flex-1 items-center justify-center p-4 text-sm text-on-surface-variant">
            {t.active}: <strong className="ml-1 text-on-surface">{String(badgeVal)}</strong>
          </div>
        </div>
      </section>
    </div>
  )
}
