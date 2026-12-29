import { useState } from 'react'
import type { ReactNode } from 'react'
import { BottomNavigation, Icon, snackbar } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function BottomNavigationBasicDemo(): ReactNode {
  const [indexVal, setIndexVal] = useState<string | number>(0)
  const [namedVal, setNamedVal] = useState<string | number>('home')
  const t = useDemoLocale(
    {
      basic: '基础用法',
      matchByName: '通过名称匹配',
      events: '切换与点击事件',
      home: '首页',
      search: '搜索',
      saved: '收藏',
      profile: '我的',
      activeTab: '当前激活项',
      changedTo: '切换至',
      clicked: '点击了',
    },
    {
      basic: 'Basic Usage',
      matchByName: 'Match by Name',
      events: 'Change & Click Events',
      home: 'Home',
      search: 'Search',
      saved: 'Saved',
      profile: 'Profile',
      activeTab: 'Active tab',
      changedTo: 'Changed to',
      clicked: 'Clicked',
    },
  )

  return (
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

      <h3 className="demo-title">{t.matchByName}</h3>
      <div className="overflow-hidden rounded-2xl border border-outline/30">
        <BottomNavigation.Root
          value={namedVal}
          onValueChange={(next) => {
            setNamedVal(next)
            snackbar.info(`${t.changedTo} ${String(next)}`)
          }}
        >
          <BottomNavigation.Item
            value="home"
            label={t.home}
            icon={<Icon name="home" size={22} />}
            onClick={() => snackbar.success(`${t.clicked} ${t.home}`)}
          />
          <BottomNavigation.Item
            value="search"
            label={t.search}
            icon={<Icon name="magnify" size={22} />}
            onClick={() => snackbar.success(`${t.clicked} ${t.search}`)}
          />
          <BottomNavigation.Item
            value="saved"
            label={t.saved}
            icon={<Icon name="heart-outline" size={22} />}
            onClick={() => snackbar.success(`${t.clicked} ${t.saved}`)}
          />
          <BottomNavigation.Item
            value="profile"
            label={t.profile}
            icon={<Icon name="account-circle" size={22} />}
            onClick={() => snackbar.success(`${t.clicked} ${t.profile}`)}
          />
        </BottomNavigation.Root>
      </div>
      <p className="demo-status">
        {t.events}: {String(namedVal)}
      </p>
    </section>
  )
}
