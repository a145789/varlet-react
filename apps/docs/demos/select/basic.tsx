import { useState } from 'react'
import type { ReactNode } from 'react'
import { Icon, Select } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  variants: '外观变体',
  standard: '标准外观',
  outlined: '外边框外观',
  filled: '填充外观',
  placeholder: '请选择一个选项',
  relation: '文本关联值',
  currentSelect: '当前选择的是:',
  customIcon: '自定义图标',
  smallSize: '小尺寸',
  eat: '吃饭',
  sleep: '睡觉',
  play: '打游戏',
}

const EN = {
  variants: 'Variants',
  standard: 'Standard Variant',
  outlined: 'Outlined Variant',
  filled: 'Filled Variant',
  placeholder: 'Please select an option',
  relation: 'Label relation value',
  currentSelect: 'The current selection is:',
  customIcon: 'Custom Icon',
  smallSize: 'Small Size',
  eat: 'Eat',
  sleep: 'Sleep',
  play: 'Play game',
}

export default function SelectBasicDemo(): ReactNode {
  const [standardVal, setStandardVal] = useState<string>('')
  const [relationVal, setRelationVal] = useState<string>('')
  const [outlinedVal, setOutlinedVal] = useState<string>('')
  const [filledVal, setFilledVal] = useState<string>('')
  const [affixVal, setAffixVal] = useState<string>('1')
  const t = useDemoLocale(ZH, EN)

  const options = [
    { label: t.eat, value: '1' },
    { label: t.sleep, value: '2' },
    { label: t.play, value: '3', disabled: true },
  ]

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.variants}</h3>
      <div className="flex flex-col gap-5">
        <Select
          variant="standard"
          placeholder={t.standard}
          options={options}
          value={standardVal}
          onValueChange={(next) => {
            if (typeof next === 'string') setStandardVal(next)
          }}
        />
        <Select
          variant="standard"
          placeholder={t.relation}
          options={options}
          value={relationVal}
          onValueChange={(next) => {
            if (typeof next === 'string') setRelationVal(next)
          }}
        />
        <div className="-mt-3 text-sm text-on-surface-variant">
          {t.currentSelect} {relationVal}
        </div>
        <Select
          variant="outlined"
          placeholder={t.outlined}
          options={options}
          value={outlinedVal}
          onValueChange={(next) => {
            if (typeof next === 'string') setOutlinedVal(next)
          }}
        />
        <Select
          variant="filled"
          placeholder={t.filled}
          options={options}
          value={filledVal}
          onValueChange={(next) => {
            if (typeof next === 'string') setFilledVal(next)
          }}
        />
        <Select
          variant="outlined"
          placeholder={t.customIcon}
          prefix={<Icon name="github" size={18} />}
          suffix={<Icon name="github" size={18} />}
          options={[
            { label: t.eat, value: '1' },
            { label: t.sleep, value: '2' },
          ]}
          value={affixVal}
          onValueChange={(next) => {
            if (typeof next === 'string') setAffixVal(next)
          }}
        />
        <Select
          variant="outlined"
          size="small"
          placeholder={t.smallSize}
          options={[
            { label: t.eat, value: '1' },
            { label: t.sleep, value: '2' },
          ]}
        />
      </div>
    </section>
  )
}
