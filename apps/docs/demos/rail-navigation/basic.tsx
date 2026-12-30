import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Icon, RailNavigation, RailNavigationItem, Switch, Tooltip } from 'varlet-react'
import type { RailNavigationValue } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basicUsage: '基本使用（紧凑与展开）',
  ripple: '水波纹反馈',
  showLabel: '显示标签',
  toggleExpand: '切换展开',
  toggleRipple: '水波纹',
  home: '首页',
  search: '搜索',
  favorite: '收藏',
  account: '我的',
  active: '当前选中',
  enabled: '已开启',
  disabled: '已关闭',
}

const EN = {
  basicUsage: 'Basic Usage (Compact & Expanded)',
  ripple: 'Ripple Feedback',
  showLabel: 'Show Label',
  toggleExpand: 'Toggle expand',
  toggleRipple: 'Ripple',
  home: 'Home',
  search: 'Search',
  favorite: 'Favorite',
  account: 'Account',
  active: 'Active item',
  enabled: 'On',
  disabled: 'Off',
}

export default function RailNavigationBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [basicVal, setBasicVal] = useState<RailNavigationValue>(0)
  const [expanded, setExpanded] = useState(false)
  const [rippleVal, setRippleVal] = useState<RailNavigationValue>(0)
  const [rippleEnabled, setRippleEnabled] = useState(true)
  const [labelVal, setLabelVal] = useState<RailNavigationValue>(0)
  const [showLabel, setShowLabel] = useState(false)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.basicUsage}</h3>
        <div className="mb-3">
          <Button size="small" variant="tonal" onClick={() => setExpanded((prev) => !prev)}>
            {t.toggleExpand}
          </Button>
        </div>
        <div className="flex h-[320px] overflow-hidden rounded-2xl border border-outline/30 bg-surface">
          <RailNavigation
            value={basicVal}
            onValueChange={setBasicVal}
            expanded={expanded}
            border
            start={
              <Button
                size="small"
                variant="text"
                onClick={() => setExpanded((prev) => !prev)}
                aria-label={t.toggleExpand}
              >
                <Icon name="menu" size={20} />
              </Button>
            }
          >
            <RailNavigationItem value={0} label={t.home} icon={<Icon name="home" size={20} />} />
            <RailNavigationItem
              value={1}
              label={t.search}
              icon={<Icon name="magnify" size={20} />}
            />
            <RailNavigationItem
              value={2}
              label={t.favorite}
              icon={<Icon name="heart-outline" size={20} />}
              activeIcon={<Icon name="heart" size={20} />}
            />
            <RailNavigationItem
              value={3}
              label={t.account}
              icon={<Icon name="account-circle" size={20} />}
            />
          </RailNavigation>
          <div className="flex flex-1 items-center justify-center p-4 text-sm text-on-surface-variant">
            {t.active}: <strong className="ml-1 text-on-surface">{String(basicVal)}</strong>
          </div>
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.ripple}</h3>
        <div className="mb-3 flex items-center gap-2 text-xs text-on-surface-variant">
          <Switch checked={rippleEnabled} onCheckedChange={setRippleEnabled} variant="md3" />
          <span>
            {t.toggleRipple}: {rippleEnabled ? t.enabled : t.disabled}
          </span>
        </div>
        <div className="flex h-[280px] overflow-hidden rounded-2xl border border-outline/30 bg-surface">
          <RailNavigation
            value={rippleVal}
            onValueChange={setRippleVal}
            ripple={rippleEnabled}
            border
          >
            <RailNavigationItem value={0} label={t.home} icon={<Icon name="home" size={20} />} />
            <RailNavigationItem
              value={1}
              label={t.search}
              icon={<Icon name="magnify" size={20} />}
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
            {t.active}: <strong className="ml-1 text-on-surface">{String(rippleVal)}</strong>
          </div>
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.showLabel}</h3>
        <div className="mb-3 flex items-center gap-2 text-xs text-on-surface-variant">
          <Switch checked={showLabel} onCheckedChange={setShowLabel} variant="md3" />
          <span>{showLabel ? t.enabled : t.disabled}</span>
        </div>
        <div className="flex h-[280px] overflow-hidden rounded-2xl border border-outline/30 bg-surface">
          <RailNavigation value={labelVal} onValueChange={setLabelVal} showLabel={showLabel} border>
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
          <div className="flex flex-1 items-center justify-center p-4 text-sm text-on-surface-variant">
            {t.active}: <strong className="ml-1 text-on-surface">{String(labelVal)}</strong>
          </div>
        </div>
      </section>
    </div>
  )
}
