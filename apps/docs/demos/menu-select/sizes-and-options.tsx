import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Icon, MenuOption, MenuSelect, Space } from '@clencat/varlet-react'
import type { MenuSelectOptionItem, MenuSelectSize, MenuSelectValue } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const SIZES: readonly MenuSelectSize[] = ['mini', 'small', 'normal', 'large']

const ZH = {
  size: '尺寸',
  multiple: '多选',
  optionsProp: '选项式 API',
  withIcons: '带图标选项',
  placeholder: '请选择',
  mini: '迷你尺寸',
  small: '小型尺寸',
  normal: '常规尺寸',
  large: '大型尺寸',
  eat: '吃饭',
  sleep: '睡觉',
  play: '打游戏',
  coding: '写代码',
  rest: '摸鱼',
  home: '首页',
  favorites: '收藏',
  settings: '设置',
}

const EN = {
  size: 'Size',
  multiple: 'Multiple',
  optionsProp: 'Options API',
  withIcons: 'With Icons',
  placeholder: 'Please Select',
  mini: 'Mini Size',
  small: 'Small Size',
  normal: 'Normal Size',
  large: 'Large Size',
  eat: 'Eat',
  sleep: 'Sleep',
  play: 'Play game',
  coding: 'Coding',
  rest: 'Rest',
  home: 'Home',
  favorites: 'Favorites',
  settings: 'Settings',
}

export default function MenuSelectSizesAndOptionsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [sizeValues, setSizeValues] = useState<Partial<Record<MenuSelectSize, MenuSelectValue>>>({})
  const [multi, setMulti] = useState<MenuSelectValue[]>([])
  const [optionVal, setOptionVal] = useState<MenuSelectValue | undefined>(undefined)
  const [iconVal, setIconVal] = useState<MenuSelectValue | undefined>(undefined)

  const selectOptions: MenuSelectOptionItem[] = [
    { label: t.eat, value: 1 },
    { label: t.sleep, value: 2 },
    { label: t.play, value: 3, disabled: true },
  ]

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.size}</h3>
        <Space align="center" size={[12, 12]}>
          {SIZES.map((size) => (
            <MenuSelect
              key={size}
              size={size}
              value={sizeValues[size]}
              onValueChange={(next) =>
                setSizeValues((prev) => ({ ...prev, [size]: next as MenuSelectValue }))
              }
              trigger={<Button color="primary">{sizeValues[size] ?? t[size]}</Button>}
            >
              <MenuOption label={t.eat} />
              <MenuOption label={t.sleep} />
              <MenuOption label={t.play} />
            </MenuSelect>
          ))}
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.multiple}</h3>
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
          <MenuOption label={t.eat} />
          <MenuOption label={t.sleep} />
          <MenuOption label={t.play} />
          <MenuOption label={t.coding} />
          <MenuOption label={t.rest} />
        </MenuSelect>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.optionsProp}</h3>
        <MenuSelect
          options={selectOptions}
          value={optionVal}
          onValueChange={(next) => setOptionVal(next as MenuSelectValue)}
          trigger={
            <Button color="primary">
              {optionVal !== undefined ? `value: ${String(optionVal)}` : t.placeholder}
            </Button>
          }
        />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.withIcons}</h3>
        <MenuSelect
          value={iconVal}
          onValueChange={(next) => setIconVal(next as MenuSelectValue)}
          trigger={
            <Button variant="outlined" color="primary">
              {iconVal ?? t.placeholder}
            </Button>
          }
        >
          <MenuOption label={t.home} icon={<Icon name="home" size={18} />} />
          <MenuOption label={t.favorites} icon={<Icon name="heart" size={18} />} />
          <MenuOption label={t.settings} icon={<Icon name="cog" size={18} />} />
        </MenuSelect>
      </section>
    </div>
  )
}
