import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  Button,
  Icon,
  RailNavigation,
  RailNavigationItem,
  Tooltip,
  snackbar,
} from '@clencat/varlet-react'
import type { RailNavigationValue } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  events: '事件处理',
  slots: '插槽',
  customNav: '自定义导航',
  home: '首页',
  search: '搜索',
  favorite: '收藏',
  account: '我的',
  tooltip: '提示',
  anchor: '链接',
}

const EN = {
  events: 'Event Handling',
  slots: 'Slots',
  customNav: 'Custom Navigation',
  home: 'Home',
  search: 'Search',
  favorite: 'Favorite',
  account: 'Account',
  tooltip: 'Tooltip',
  anchor: 'Link',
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
        <RailNavigation
          value={eventVal}
          onValueChange={(next) => {
            setEventVal(next)
            snackbar.info(`changed to ${String(next)}`)
          }}
        >
          <RailNavigationItem
            value={0}
            label={t.home}
            icon={<Icon name="home" size={20} />}
            onClick={() => snackbar.success(`clicked 0`)}
          />
          <RailNavigationItem
            value={1}
            label={t.search}
            icon={<Icon name="magnify" size={20} />}
            onClick={() => snackbar.success(`clicked 1`)}
          />
          <RailNavigationItem
            value={2}
            label={t.favorite}
            icon={<Icon name="heart" size={20} />}
            onClick={() => snackbar.success(`clicked 2`)}
          />
          <RailNavigationItem
            value={3}
            label={t.account}
            icon={<Icon name="account-circle" size={20} />}
            onClick={() => snackbar.success(`clicked 3`)}
          />
        </RailNavigation>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.slots}</h3>
        <RailNavigation
          value={slotVal}
          onValueChange={setSlotVal}
          className="min-h-[380px]"
          start={
            <Button variant="tonal" color="primary" shape="fab" aria-label={t.search}>
              <Icon name="magnify" size={24} />
            </Button>
          }
          end={
            <Button variant="outlined" shape="round" size="large" aria-label="settings">
              <Icon name="cog" size={22} />
            </Button>
          }
        >
          <RailNavigationItem value={0} label={t.home} icon={<Icon name="home" size={20} />} />
          <RailNavigationItem value={1} label={t.favorite} icon={<Icon name="heart" size={20} />} />
          <RailNavigationItem
            value={2}
            label={t.account}
            icon={<Icon name="account-circle" size={20} />}
          />
        </RailNavigation>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.customNav}</h3>
        <RailNavigation value={customVal} onValueChange={setCustomVal}>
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
      </section>
    </div>
  )
}
