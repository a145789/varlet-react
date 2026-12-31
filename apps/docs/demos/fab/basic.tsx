import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Fab, Icon, Radio, RadioGroup, Select, Slider, Switch } from '@clencat/varlet-react'
import type { FabColor, FabDirection, FabPosition, FabTrigger } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  type: '主题色按钮',
  position: '触发器位置',
  trigger: '触发方式',
  direction: '动作菜单弹出方向',
  disabled: '禁用',
  elevation: '海拔效果',
  triggerToggle: '触发器显示/隐藏',
  actionsToggle: '动作菜单展开/收起',
  toggle: '切换',
  default: '默认',
  primary: '主要',
  info: '信息',
  success: '成功',
  warning: '警告',
  danger: '危险',
}

const EN = {
  type: 'Theme Color Button',
  position: 'Trigger Position',
  trigger: 'Trigger Method',
  direction: 'Action Menu Popup Direction',
  disabled: 'Disabled',
  elevation: 'Elevation Effect',
  triggerToggle: 'Trigger Show/Hide',
  actionsToggle: 'Action Menu Expand/Collapse',
  toggle: 'Toggle',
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
  const [trigger, setTrigger] = useState<FabTrigger>('click')
  const [direction, setDirection] = useState<FabDirection>('top')
  const [disabled, setDisabled] = useState(false)
  const [elevation, setElevation] = useState(2)
  const [show, setShow] = useState(true)
  const [open, setOpen] = useState(false)

  const colorOptions = [
    { label: t.default, value: 'default' },
    { label: t.primary, value: 'primary' },
    { label: t.info, value: 'info' },
    { label: t.success, value: 'success' },
    { label: t.warning, value: 'warning' },
    { label: t.danger, value: 'danger' },
  ] as const

  return (
    <div className={position.includes('top') ? 'mt-16 flex flex-col gap-5' : 'flex flex-col gap-5'}>
      <section className="demo-section">
        <h3 className="demo-title">{t.type}</h3>
        <Select
          options={colorOptions}
          value={color}
          onValueChange={(next) => {
            if (typeof next === 'string') {
              setColor(next as FabColor)
            }
          }}
        />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.position}</h3>
        <RadioGroup
          value={position}
          onValueChange={(next) => setPosition(String(next) as FabPosition)}
        >
          <Radio value="left-top">left-top</Radio>
          <Radio value="right-top">right-top</Radio>
          <Radio value="left-bottom">left-bottom</Radio>
          <Radio value="right-bottom">right-bottom</Radio>
        </RadioGroup>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.trigger}</h3>
        <RadioGroup
          value={trigger}
          onValueChange={(next) => setTrigger(String(next) as FabTrigger)}
        >
          <Radio value="click">click</Radio>
          <Radio value="hover">hover</Radio>
        </RadioGroup>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.direction}</h3>
        <RadioGroup
          value={direction}
          onValueChange={(next) => setDirection(String(next) as FabDirection)}
        >
          <Radio value="top">top</Radio>
          <Radio value="right">right</Radio>
          <Radio value="bottom">bottom</Radio>
          <Radio value="left">left</Radio>
        </RadioGroup>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.disabled}</h3>
        <Switch checked={disabled} onCheckedChange={setDisabled} />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.elevation}</h3>
        <Slider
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
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.triggerToggle}</h3>
        <div>
          <Button color="primary" onClick={() => setShow((prev) => !prev)}>
            {t.toggle}
          </Button>
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.actionsToggle}</h3>
        <div>
          <Button color="primary" onClick={() => setOpen((prev) => !prev)}>
            {t.toggle}
          </Button>
        </div>
      </section>

      {show && (
        <Fab
          open={open}
          onOpenChange={setOpen}
          color={color}
          position={position}
          direction={direction}
          trigger={trigger}
          disabled={disabled}
          elevation={elevation}
          className="z-50"
        >
          <Button shape="round" color="info" disabled={disabled} aria-label="account">
            <Icon name="account-circle" size={20} />
          </Button>
          <Button shape="round" color="success" disabled={disabled} aria-label="check">
            <Icon name="checkbox-marked-circle" size={20} />
          </Button>
          <Button shape="round" color="warning" disabled={disabled} aria-label="bell">
            <Icon name="bell" size={20} />
          </Button>
          <Button shape="round" color="danger" disabled={disabled} aria-label="delete">
            <Icon name="delete" size={20} />
          </Button>
        </Fab>
      )}
    </div>
  )
}
