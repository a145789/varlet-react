import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, MenuOption, MenuSelect, Space } from 'varlet-react'
import type { MenuSelectValue } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  basic: '基本使用',
  multiple: '多选模式',
  scrollable: '可滚动与定位',
  placeholder: '请选择',
  eat: '吃饭',
  sleep: '睡觉',
  play: '玩游戏',
  coding: '写代码',
  rest: '休息',
}

const en = {
  basic: 'Basic Usage',
  multiple: 'Multiple Selection',
  scrollable: 'Scrollable & Placement',
  placeholder: 'Please select',
  eat: 'Eat',
  sleep: 'Sleep',
  play: 'Play',
  coding: 'Coding',
  rest: 'Rest',
}

export default function MenuSelectBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [single, setSingle] = useState<MenuSelectValue>('')
  const [multi, setMulti] = useState<MenuSelectValue[]>([])
  const [scrollVal, setScrollVal] = useState<MenuSelectValue>('')

  const longOptions = Array.from({ length: 20 }, (_, i) => ({
    label: `Option ${i + 1}`,
    value: `opt-${i + 1}`,
  }))

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.basic}</h3>
      <Space direction="column" size={14}>
        <MenuSelect
          value={single}
          onValueChange={(next) => setSingle(next as MenuSelectValue)}
          trigger={<Button color="primary">{single || t.placeholder}</Button>}
        >
          <MenuOption label={t.eat} value={t.eat} />
          <MenuOption label={t.sleep} value={t.sleep} />
          <MenuOption label={t.play} value={t.play} disabled />
        </MenuSelect>

        <div>
          <h4 className="demo-title">{t.multiple}</h4>
          <MenuSelect
            multiple
            value={multi}
            onValueChange={(next) => setMulti(next as MenuSelectValue[])}
            trigger={
              <Button variant="tonal" color="primary">
                {multi.length > 0 ? multi.join(', ') : t.placeholder}
              </Button>
            }
          >
            <MenuOption label={t.eat} value={t.eat} />
            <MenuOption label={t.sleep} value={t.sleep} />
            <MenuOption label={t.play} value={t.play} />
            <MenuOption label={t.coding} value={t.coding} />
            <MenuOption label={t.rest} value={t.rest} />
          </MenuSelect>
        </div>

        <div>
          <h4 className="demo-title">{t.scrollable}</h4>
          <MenuSelect
            scrollable
            placement="top-start"
            options={longOptions}
            value={scrollVal}
            onValueChange={(next) => setScrollVal(next as MenuSelectValue)}
            trigger={
              <Button variant="outlined" color="primary">
                {scrollVal || t.placeholder}
              </Button>
            }
          />
        </div>
      </Space>
    </section>
  )
}
