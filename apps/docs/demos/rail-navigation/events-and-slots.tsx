import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Icon, RailNavigation, RailNavigationItem, Tooltip, snackbar } from 'varlet-react'
import type { RailNavigationValue } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  events: '事件处理',
  slots: '顶部与底部插槽',
  customNav: '自定义导航',
  home: '首页',
  search: '搜索',
  favorite: '收藏',
  account: '我的',
  settings: '设置',
  tooltip: '提示',
  anchor: '链接',
  changedTo: '切换至',
  clicked: '点击了',
  active: '当前选中',
}

const EN = {
  events: 'Event Handling',
  slots: 'Start & End Slots',
  customNav: 'Custom Navigation',
  home: 'Home',
  search: 'Search',
  favorite: 'Favorite',
  account: 'Account',
  settings: 'Settings',
  tooltip: 'Tooltip',
  anchor: 'Link',
  changedTo: 'changed to',
  clicked: 'clicked',
  active: 'Active item',
}

export default function RailNavigationEventsAndSlotsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [eventVal, setEventVal] = useState<RailNavigationValue>(0)
  const [slotVal, setSlotVal] = useState<RailNavigationValue>(0)
  const [customVal, setCustomVal] = useState<RailNavigationValue>('tooltip')

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.events}</h3>
        <div className="flex h-[280px] overflow-hidden rounded-2xl border border-outline/30 bg-surface">
          <RailNavigation
            value={eventVal}
            onValueChange={(next) => {
              setEventVal(next)
              snackbar.info(`${t.changedTo} ${String(next)}`)
            }}
            border
          >
            <RailNavigationItem
              value={0}
              label={t.home}
              icon={<Icon name="home" size={20} />}
              onClick={() => snackbar.success(`${t.clicked} ${t.home}`)}
            />
            <RailNavigationItem
              value={1}
              label={t.search}
              icon={<Icon name="magnify" size={20} />}
              onClick={() => snackbar.success(`${t.clicked} ${t.search}`)}
            />
            <RailNavigationItem
              value={2}
              label={t.favorite}
              icon={<Icon name="heart" size={20} />}
              onClick={() => snackbar.success(`${t.clicked} ${t.favorite}`)}
            />
            <RailNavigationItem
              value={3}
              label={t.account}
              icon={<Icon name="account-circle" size={20} />}
              onClick={() => snackbar.success(`${t.clicked} ${t.account}`)}
            />
          </RailNavigation>
          <div className="flex flex-1 items-center justify-center p-4 text-sm text-on-surface-variant">
            {t.active}: <strong className="ml-1 text-on-surface">{String(eventVal)}</strong>
          </div>
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.slots}</h3>
        <div className="flex h-[380px] overflow-hidden rounded-2xl border border-outline/30 bg-surface">
          <RailNavigation
            value={slotVal}
            onValueChange={setSlotVal}
            border
            start={
              <Button variant="tonal" color="primary" shape="fab" aria-label={t.search}>
                <Icon name="magnify" size={24} />
              </Button>
            }
            end={
              <Button variant="outlined" shape="round" size="large" aria-label={t.settings}>
                <Icon name="cog" size={22} />
              </Button>
            }
          >
            <RailNavigationItem value={0} label={t.home} icon={<Icon name="home" size={20} />} />
            <RailNavigationItem
              value={1}
              label={t.favorite}
              icon={<Icon name="heart" size={20} />}
            />
            <RailNavigationItem
              value={2}
              label={t.account}
              icon={<Icon name="account-circle" size={20} />}
            />
          </RailNavigation>
          <div className="flex flex-1 items-center justify-center p-4 text-sm text-on-surface-variant">
            {t.active}: <strong className="ml-1 text-on-surface">{String(slotVal)}</strong>
          </div>
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.customNav}</h3>
        <div className="flex h-[240px] overflow-hidden rounded-2xl border border-outline/30 bg-surface">
          <RailNavigation value={customVal} onValueChange={setCustomVal} border>
            <Tooltip content={t.tooltip} side="right">
              <RailNavigationItem
                value="tooltip"
                label={t.tooltip}
                icon={<Icon name="information" size={20} />}
              />
            </Tooltip>
            <a
              className="block w-full text-inherit no-underline"
              href="https://github.com/a145789/varlet-react"
              target="_blank"
              rel="noreferrer"
            >
              <RailNavigationItem
                value="anchor"
                label={t.anchor}
                icon={<Icon name="github" size={20} />}
              />
            </a>
          </RailNavigation>
          <div className="flex flex-1 items-center justify-center p-4 text-sm text-on-surface-variant">
            {t.active}: <strong className="ml-1 text-on-surface">{String(customVal)}</strong>
          </div>
        </div>
      </section>
    </div>
  )
}
