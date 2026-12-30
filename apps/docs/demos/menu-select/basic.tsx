import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, MenuOption, MenuSelect, snackbar } from 'varlet-react'
import type { MenuSelectValue } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basicUsage: '基本使用',
  onSelect: '监听选择事件',
  valueMapping: '值映射',
  optionDisabled: '选项禁用',
  closeOnSelect: '选择后不关闭',
  placeholder: '请选择',
  eat: '吃饭',
  sleep: '睡觉',
  play: '玩游戏',
  selected: '已选择',
}

const EN = {
  basicUsage: 'Basic Usage',
  onSelect: 'On Select Event',
  valueMapping: 'Value Mapping',
  optionDisabled: 'Option Disabled',
  closeOnSelect: 'Keep Open on Select',
  placeholder: 'Please select',
  eat: 'Eat',
  sleep: 'Sleep',
  play: 'Play',
  selected: 'Select',
}

export default function MenuSelectBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [basicVal, setBasicVal] = useState<MenuSelectValue | undefined>(undefined)
  const [mappedVal, setMappedVal] = useState<MenuSelectValue | undefined>(undefined)
  const [disabledOptVal, setDisabledOptVal] = useState<MenuSelectValue | undefined>(undefined)
  const [stayOpenVal, setStayOpenVal] = useState<MenuSelectValue | undefined>(undefined)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.basicUsage}</h3>
        <MenuSelect
          value={basicVal}
          onValueChange={(next) => setBasicVal(next as MenuSelectValue)}
          trigger={<Button color="primary">{basicVal ?? t.placeholder}</Button>}
        >
          <MenuOption label={t.eat} />
          <MenuOption label={t.sleep} />
          <MenuOption label={t.play} />
        </MenuSelect>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.onSelect}</h3>
        <MenuSelect
          onSelect={(val) => snackbar.info(`${t.selected}: ${String(val)}`)}
          trigger={<Button color="primary">{t.placeholder}</Button>}
        >
          <MenuOption label={t.eat} />
          <MenuOption label={t.sleep} />
          <MenuOption label={t.play} />
        </MenuSelect>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.valueMapping}</h3>
        <MenuSelect
          value={mappedVal}
          onValueChange={(next) => setMappedVal(next as MenuSelectValue)}
          trigger={
            <Button color="primary">
              {mappedVal !== undefined ? `value: ${String(mappedVal)}` : t.placeholder}
            </Button>
          }
        >
          <MenuOption label={t.eat} value={1} />
          <MenuOption label={t.sleep} value={2} />
          <MenuOption label={t.play} value={3} />
        </MenuSelect>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.optionDisabled}</h3>
        <MenuSelect
          value={disabledOptVal}
          onValueChange={(next) => setDisabledOptVal(next as MenuSelectValue)}
          trigger={<Button color="primary">{disabledOptVal ?? t.placeholder}</Button>}
        >
          <MenuOption label={t.eat} />
          <MenuOption label={t.sleep} />
          <MenuOption label={t.play} disabled />
        </MenuSelect>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.closeOnSelect}</h3>
        <MenuSelect
          closeOnSelect={false}
          value={stayOpenVal}
          onValueChange={(next) => setStayOpenVal(next as MenuSelectValue)}
          trigger={<Button color="primary">{stayOpenVal ?? t.placeholder}</Button>}
        >
          <MenuOption label={t.eat} />
          <MenuOption label={t.sleep} />
          <MenuOption label={t.play} />
        </MenuSelect>
      </section>
    </div>
  )
}
