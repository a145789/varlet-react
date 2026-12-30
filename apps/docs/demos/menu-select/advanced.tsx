import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, MenuOption, MenuSelect, Space } from 'varlet-react'
import type { MenuSelectValue } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const LONG_OPTIONS = Array.from({ length: 30 }, (_, index) => ({
  label: `Option ${index + 1}`,
  value: `Option ${index + 1}`,
}))

const ZH = {
  scrollable: '可滚动列表',
  placement: '弹出位置',
  disabledTrigger: '禁用触发器',
  controlledOpen: '受控展开状态',
  placeholder: '请选择',
  toggleOpen: '切换展开',
  disabledBtn: '已禁用',
  topStart: '上方左对齐',
  bottomEnd: '下方右对齐',
  eat: '吃饭',
  sleep: '睡觉',
  play: '玩游戏',
}

const EN = {
  scrollable: 'Scrollable Options',
  placement: 'Placement',
  disabledTrigger: 'Disabled Trigger',
  controlledOpen: 'Controlled Open',
  placeholder: 'Please select',
  toggleOpen: 'Toggle menu',
  disabledBtn: 'Disabled',
  topStart: 'top-start',
  bottomEnd: 'bottom-end',
  eat: 'Eat',
  sleep: 'Sleep',
  play: 'Play',
}

export default function MenuSelectAdvancedDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [scrollVal, setScrollVal] = useState<MenuSelectValue | undefined>(undefined)
  const [placeVal, setPlaceVal] = useState<MenuSelectValue | undefined>(undefined)
  const [open, setOpen] = useState(false)
  const [controlledVal, setControlledVal] = useState<MenuSelectValue | undefined>(undefined)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.scrollable}</h3>
        <MenuSelect
          scrollable
          options={LONG_OPTIONS}
          value={scrollVal}
          onValueChange={(next) => setScrollVal(next as MenuSelectValue)}
          trigger={
            <Button variant="outlined" color="primary">
              {scrollVal ?? t.placeholder}
            </Button>
          }
        />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.placement}</h3>
        <Space align="center" size={[12, 12]}>
          <MenuSelect
            placement="top-start"
            value={placeVal}
            onValueChange={(next) => setPlaceVal(next as MenuSelectValue)}
            trigger={<Button variant="tonal">{t.topStart}</Button>}
          >
            <MenuOption label={t.eat} />
            <MenuOption label={t.sleep} />
            <MenuOption label={t.play} />
          </MenuSelect>
          <MenuSelect
            placement="bottom-end"
            value={placeVal}
            onValueChange={(next) => setPlaceVal(next as MenuSelectValue)}
            trigger={<Button variant="tonal">{t.bottomEnd}</Button>}
          >
            <MenuOption label={t.eat} />
            <MenuOption label={t.sleep} />
            <MenuOption label={t.play} />
          </MenuSelect>
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.disabledTrigger}</h3>
        <MenuSelect
          disabled
          trigger={
            <Button color="primary" disabled>
              {t.disabledBtn}
            </Button>
          }
        >
          <MenuOption label={t.eat} />
          <MenuOption label={t.sleep} />
        </MenuSelect>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.controlledOpen}</h3>
        <Space align="center" size={[12, 12]}>
          <Button size="small" variant="tonal" onClick={() => setOpen((prev) => !prev)}>
            {t.toggleOpen}: {String(open)}
          </Button>
          <MenuSelect
            open={open}
            onOpenChange={setOpen}
            value={controlledVal}
            onValueChange={(next) => setControlledVal(next as MenuSelectValue)}
            trigger={<Button color="primary">{controlledVal ?? t.placeholder}</Button>}
          >
            <MenuOption label={t.eat} />
            <MenuOption label={t.sleep} />
            <MenuOption label={t.play} />
          </MenuSelect>
        </Space>
      </section>
    </div>
  )
}
