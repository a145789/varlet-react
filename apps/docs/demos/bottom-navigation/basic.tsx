import { useState } from 'react'
import type { ReactNode } from 'react'
import { BottomNavigation, Icon } from 'varlet-react'
import type { BottomNavigationValue } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basic: '基础用法（受控）',
  uncontrolled: '非受控模式',
  matchByName: '通过名称匹配',
  home: '首页',
  search: '搜索',
  saved: '收藏',
  profile: '我的',
  activeTab: '当前激活项',
}

const EN = {
  basic: 'Basic Usage (Controlled)',
  uncontrolled: 'Uncontrolled Mode',
  matchByName: 'Match by Name',
  home: 'Home',
  search: 'Search',
  saved: 'Saved',
  profile: 'Profile',
  activeTab: 'Active tab',
}

export default function BottomNavigationBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [indexVal, setIndexVal] = useState<BottomNavigationValue>(0)
  const [namedVal, setNamedVal] = useState<BottomNavigationValue>('home')

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.basic}</h3>
        <div className="overflow-hidden rounded-2xl border border-outline/30">
          <BottomNavigation.Root value={indexVal} onValueChange={setIndexVal}>
            <BottomNavigation.Item value={0} label={t.home} icon={<Icon name="home" size={22} />} />
            <BottomNavigation.Item
              value={1}
              label={t.search}
              icon={<Icon name="magnify" size={22} />}
            />
            <BottomNavigation.Item
              value={2}
              label={t.saved}
              icon={<Icon name="heart-outline" size={22} />}
            />
            <BottomNavigation.Item
              value={3}
              label={t.profile}
              icon={<Icon name="account-circle" size={22} />}
            />
          </BottomNavigation.Root>
        </div>
        <p className="demo-status">
          {t.activeTab}: {String(indexVal)}
        </p>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.uncontrolled}</h3>
        <div className="overflow-hidden rounded-2xl border border-outline/30">
          <BottomNavigation.Root defaultValue={1}>
            <BottomNavigation.Item value={0} label={t.home} icon={<Icon name="home" size={22} />} />
            <BottomNavigation.Item
              value={1}
              label={t.search}
              icon={<Icon name="magnify" size={22} />}
            />
            <BottomNavigation.Item
              value={2}
              label={t.saved}
              icon={<Icon name="heart-outline" size={22} />}
            />
            <BottomNavigation.Item
              value={3}
              label={t.profile}
              icon={<Icon name="account-circle" size={22} />}
            />
          </BottomNavigation.Root>
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.matchByName}</h3>
        <div className="overflow-hidden rounded-2xl border border-outline/30">
          <BottomNavigation.Root value={namedVal} onValueChange={setNamedVal}>
            <BottomNavigation.Item
              value="home"
              label={t.home}
              icon={<Icon name="home" size={22} />}
            />
            <BottomNavigation.Item
              value="search"
              label={t.search}
              icon={<Icon name="magnify" size={22} />}
            />
            <BottomNavigation.Item
              value="heart"
              label={t.saved}
              icon={<Icon name="heart" size={22} />}
            />
            <BottomNavigation.Item
              value="user"
              label={t.profile}
              icon={<Icon name="account-circle" size={22} />}
            />
          </BottomNavigation.Root>
        </div>
        <p className="demo-status">
          {t.activeTab}: {String(namedVal)}
        </p>
      </section>
    </div>
  )
}
