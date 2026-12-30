import { useState } from 'react'
import type { ReactNode } from 'react'
import { Icon, Select } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function SelectBasicDemo(): ReactNode {
  const [standardVal, setStandardVal] = useState<string>('')
  const [relationVal, setRelationVal] = useState<string>('')
  const [outlinedVal, setOutlinedVal] = useState<string>('')
  const [filledVal, setFilledVal] = useState<string>('')
  const [affixVal, setAffixVal] = useState<string>('eat')
  const [radiusVal, setRadiusVal] = useState<string>('')
  const t = useDemoLocale(
    {
      variants: '标准、描边与填充',
      standard: '标准风格（standard）',
      outlined: '描边风格（outlined）',
      filled: '填充风格（filled）',
      placeholder: '请选择',
      relation: '文本关联值',
      currentSelect: '当前选择',
      affix: '前缀与后缀（prefix / suffix）',
      small: '小尺寸（size="small"）',
      radius: '大圆角菜单（largeRadius）',
      eat: '吃饭',
      sleep: '睡觉',
      play: '玩耍（禁用）',
    },
    {
      variants: 'Standard, Outlined & Filled',
      standard: 'Standard',
      outlined: 'Outlined',
      filled: 'Filled',
      placeholder: 'Please select',
      relation: 'Label-Value Relation',
      currentSelect: 'Current selection',
      affix: 'Prefix & Suffix',
      small: 'Small Size (size="small")',
      radius: 'Large Radius Popup (largeRadius)',
      eat: 'Eat',
      sleep: 'Sleep',
      play: 'Play (disabled)',
    },
  )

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
          label={t.standard}
          placeholder={t.placeholder}
          options={options}
          value={standardVal}
          onValueChange={(next) => {
            if (typeof next === 'string') setStandardVal(next)
          }}
        />
        <Select
          variant="standard"
          label={t.relation}
          placeholder={t.placeholder}
          options={options}
          value={relationVal}
          onValueChange={(next) => {
            if (typeof next === 'string') setRelationVal(next)
          }}
        />
        <p className="demo-status -mt-3">
          {t.currentSelect}: {relationVal || '-'}
        </p>
        <Select
          variant="outlined"
          label={t.outlined}
          placeholder={t.placeholder}
          options={options}
          value={outlinedVal}
          onValueChange={(next) => {
            if (typeof next === 'string') setOutlinedVal(next)
          }}
        />
        <Select
          variant="filled"
          label={t.filled}
          placeholder={t.placeholder}
          options={options}
          value={filledVal}
          onValueChange={(next) => {
            if (typeof next === 'string') setFilledVal(next)
          }}
        />
        <Select
          variant="outlined"
          label={t.affix}
          prefix={<Icon name="account-circle" size={18} />}
          suffix={<Icon name="star-outline" size={18} />}
          options={[
            { label: t.eat, value: 'eat' },
            { label: t.sleep, value: 'sleep' },
          ]}
          value={affixVal}
          onValueChange={(next) => {
            if (typeof next === 'string') setAffixVal(next)
          }}
        />
        <Select
          variant="outlined"
          size="small"
          label={t.small}
          placeholder={t.placeholder}
          options={[
            { label: t.eat, value: 'eat' },
            { label: t.sleep, value: 'sleep' },
          ]}
          defaultValue="eat"
        />
        <Select
          variant="outlined"
          largeRadius
          label={t.radius}
          placeholder={t.placeholder}
          options={options}
          value={radiusVal}
          onValueChange={(next) => {
            if (typeof next === 'string') setRadiusVal(next)
          }}
        />
      </div>
    </section>
  )
}
