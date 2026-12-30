import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Fab, Icon, Slider, Space, Switch } from 'varlet-react'
import type { FabColor, FabDirection, FabPosition, FabTrigger } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const COLORS: readonly FabColor[] = ['default', 'primary', 'info', 'success', 'warning', 'danger']
const POSITIONS: readonly FabPosition[] = ['left-top', 'right-top', 'left-bottom', 'right-bottom']
const DIRECTIONS: readonly FabDirection[] = ['top', 'right', 'bottom', 'left']
const TRIGGERS: readonly FabTrigger[] = ['click', 'hover']

const POSITION_CLASSES: Record<FabPosition, string> = {
  'left-top': 'absolute top-4 left-4',
  'right-top': 'absolute top-4 right-4',
  'left-bottom': 'absolute bottom-4 left-4',
  'right-bottom': 'absolute bottom-4 right-4',
}

const ZH = {
  title: '基础用法与交互配置',
  color: '主题色按钮',
  position: '触发器位置',
  direction: '动作菜单弹出方向',
  trigger: '触发方式',
  disabled: '禁用',
  elevation: '海拔效果',
  actionsToggle: '动作菜单展开/收起',
  toggle: '切换',
  lastAction: '最近操作',
  none: '无',
  profile: '个人资料',
  done: '完成',
  notify: '通知',
  remove: '删除',
  default: '默认',
  primary: '主要',
  info: '信息',
  success: '成功',
  warning: '警告',
  danger: '危险',
}

const EN = {
  title: 'Basic & Interactive Playground',
  color: 'Theme Color',
  position: 'Trigger Position',
  direction: 'Action Direction',
  trigger: 'Trigger Method',
  disabled: 'Disabled',
  elevation: 'Elevation',
  actionsToggle: 'Actions Expand/Collapse',
  toggle: 'Toggle',
  lastAction: 'Last action',
  none: 'None',
  profile: 'Profile',
  done: 'Done',
  notify: 'Notify',
  remove: 'Delete',
  default: 'default',
  primary: 'primary',
  info: 'info',
  success: 'success',
  warning: 'warning',
  danger: 'danger',
}

export default function FabBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [color, setColor] = useState<FabColor>('primary')
  const [position, setPosition] = useState<FabPosition>('right-bottom')
  const [direction, setDirection] = useState<FabDirection>('top')
  const [trigger, setTrigger] = useState<FabTrigger>('click')
  const [disabled, setDisabled] = useState(false)
  const [elevation, setElevation] = useState(2)
  const [open, setOpen] = useState(false)
  const [lastAction, setLastAction] = useState('')

  function handleAction(label: string): void {
    setLastAction(label)
    setOpen(false)
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>

      <div className="flex flex-col gap-3 rounded-xl border border-outline/15 bg-surface-container-low p-3">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-on-surface-variant">{t.color}</span>
          <Space size={[6, 6]}>
            {COLORS.map((item) => (
              <Button
                key={item}
                size="mini"
                variant={color === item ? 'filled' : 'tonal'}
                color={item}
                onClick={() => setColor(item)}
              >
                {t[item]}
              </Button>
            ))}
          </Space>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-on-surface-variant">{t.position}</span>
          <Space size={[6, 6]}>
            {POSITIONS.map((item) => (
              <Button
                key={item}
                size="mini"
                variant={position === item ? 'filled' : 'outlined'}
                color={position === item ? 'primary' : 'default'}
                onClick={() => setPosition(item)}
              >
                {item}
              </Button>
            ))}
          </Space>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-on-surface-variant">{t.direction}</span>
          <Space size={[6, 6]}>
            {DIRECTIONS.map((item) => (
              <Button
                key={item}
                size="mini"
                variant={direction === item ? 'filled' : 'outlined'}
                color={direction === item ? 'info' : 'default'}
                onClick={() => setDirection(item)}
              >
                {item}
              </Button>
            ))}
          </Space>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Space align="center" size={[6, 6]}>
            <span className="text-xs text-on-surface-variant">{t.trigger}:</span>
            {TRIGGERS.map((item) => (
              <Button
                key={item}
                size="mini"
                variant={trigger === item ? 'filled' : 'tonal'}
                color={trigger === item ? 'primary' : 'default'}
                onClick={() => setTrigger(item)}
              >
                {item}
              </Button>
            ))}
          </Space>

          <Space align="center" size={[8, 8]}>
            <span className="text-xs text-on-surface-variant">{t.disabled}</span>
            <Switch size="small" checked={disabled} onCheckedChange={setDisabled} />
          </Space>
        </div>

        <div className="flex items-center gap-3">
          <span className="shrink-0 text-xs text-on-surface-variant">
            {t.elevation}: {elevation}
          </span>
          <Slider
            className="flex-1"
            min={0}
            max={24}
            step={1}
            value={elevation}
            onValueChange={(next) => {
              if (typeof next === 'number') {
                setElevation(next)
              }
            }}
          />
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-on-surface-variant">
            {t.actionsToggle}: {String(open)}
          </span>
          <Button size="mini" color="primary" onClick={() => setOpen((prev) => !prev)}>
            {t.toggle}
          </Button>
        </div>
      </div>

      <div className="relative h-80 w-full rounded-xl border border-outline/20 bg-surface-container-low p-4">
        <p className="demo-status text-center">
          {t.lastAction}: {lastAction || t.none}
        </p>
        <Fab
          fixed={false}
          color={color}
          position={position}
          direction={direction}
          trigger={trigger}
          disabled={disabled}
          elevation={elevation}
          open={open}
          onOpenChange={setOpen}
          className={POSITION_CLASSES[position]}
        >
          <Button
            shape="round"
            color="info"
            size="small"
            disabled={disabled}
            aria-label={t.profile}
            onClick={() => handleAction(t.profile)}
          >
            <Icon name="account-circle" size={18} />
          </Button>
          <Button
            shape="round"
            color="success"
            size="small"
            disabled={disabled}
            aria-label={t.done}
            onClick={() => handleAction(t.done)}
          >
            <Icon name="checkbox-marked-circle" size={18} />
          </Button>
          <Button
            shape="round"
            color="warning"
            size="small"
            disabled={disabled}
            aria-label={t.notify}
            onClick={() => handleAction(t.notify)}
          >
            <Icon name="bell" size={18} />
          </Button>
          <Button
            shape="round"
            color="danger"
            size="small"
            disabled={disabled}
            aria-label={t.remove}
            onClick={() => handleAction(t.remove)}
          >
            <Icon name="delete" size={18} />
          </Button>
        </Fab>
      </div>
    </section>
  )
}
