import { useState } from 'react'
import type { ReactNode } from 'react'
import { BottomNavigation, Icon, snackbar } from 'varlet-react'
import type { BottomNavigationValue } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  changeEvent: '监听切换事件',
  clickEvent: '监听点击事件',
  home: '首页',
  search: '搜索',
  saved: '收藏',
  profile: '我的',
  changedTo: '切换至',
  clicked: '点击了',
}

const EN = {
  changeEvent: 'Change Event',
  clickEvent: 'Click Event',
  home: 'Home',
  search: 'Search',
  saved: 'Saved',
  profile: 'Profile',
  changedTo: 'changed to',
  clicked: 'clicked',
}

export default function BottomNavigationEventsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [changeVal, setChangeVal] = useState<BottomNavigationValue>(0)
  const [clickVal, setClickVal] = useState<BottomNavigationValue>(0)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.changeEvent}</h3>
        <div className="overflow-hidden rounded-2xl border border-outline/30">
          <BottomNavigation.Root
            value={changeVal}
            onValueChange={(next) => {
              setChangeVal(next)
              snackbar.info(`${t.changedTo} ${String(next)}`)
            }}
          >
            <BottomNavigation.Item value={0} label={t.home} icon={<Icon name="home" size={22} />} />
            <BottomNavigation.Item
              value={1}
              label={t.search}
              icon={<Icon name="magnify" size={22} />}
            />
            <BottomNavigation.Item
              value={2}
              label={t.saved}
              icon={<Icon name="heart" size={22} />}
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
        <h3 className="demo-title">{t.clickEvent}</h3>
        <div className="overflow-hidden rounded-2xl border border-outline/30">
          <BottomNavigation.Root value={clickVal} onValueChange={setClickVal}>
            <BottomNavigation.Item
              value={0}
              label={t.home}
              icon={<Icon name="home" size={22} />}
              onClick={() => snackbar.success(`${t.clicked} 0`)}
            />
            <BottomNavigation.Item
              value={1}
              label={t.search}
              icon={<Icon name="magnify" size={22} />}
              onClick={() => snackbar.success(`${t.clicked} 1`)}
            />
            <BottomNavigation.Item
              value={2}
              label={t.saved}
              icon={<Icon name="heart" size={22} />}
              onClick={() => snackbar.success(`${t.clicked} 2`)}
            />
            <BottomNavigation.Item
              value={3}
              label={t.profile}
              icon={<Icon name="account-circle" size={22} />}
              onClick={() => snackbar.success(`${t.clicked} 3`)}
            />
          </BottomNavigation.Root>
        </div>
      </section>
    </div>
  )
}
