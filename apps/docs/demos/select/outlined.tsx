import { useState } from 'react'
import type { ReactNode } from 'react'
import { Icon, Select } from '@clencat/varlet-react'
import type { SelectOption } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '外边框外观',
  placeholder: '请选择一个选项',
  relation: '文本关联值',
  currentSelect: '当前选择的是:',
  readonly: '只读',
  disabled: '禁用',
  clearable: '可清除',
  customIcon: '自定义图标',
  multiple: '多选',
  chipMultiple: '纸片风格的多选',
  validate: '单选值校验',
  multipleValidate: '多选值校验',
  mustSelectRest: '您一定得选择摸鱼',
  mustSelectMoreThan: '您至少选择两个选项',
  smallSize: '小尺寸',
  eat: '吃饭',
  sleep: '睡觉',
  play: '打游戏',
  coding: '写代码',
  rest: '摸鱼',
}

const EN = {
  title: 'Outlined Variant',
  placeholder: 'Please select one the options',
  relation: 'Label relation value',
  currentSelect: 'The current selection is:',
  readonly: 'Readonly',
  disabled: 'Disabled',
  clearable: 'Clearable',
  customIcon: 'Custom Icon',
  multiple: 'Multiple Selection',
  chipMultiple: 'Multiple choice of paper style',
  validate: 'Validate',
  multipleValidate: 'Multiple Validate',
  mustSelectRest: 'You must choose to rest',
  mustSelectMoreThan: 'You select at least two options',
  smallSize: 'Small Size',
  eat: 'Eat',
  sleep: 'Sleep',
  play: 'Play game',
  coding: 'Coding',
  rest: 'Rest',
}

export default function SelectOutlinedDemo(): ReactNode {
  const [value, setValue] = useState('')
  const [relationValue, setRelationValue] = useState('')
  const [clearableValue, setClearableValue] = useState('')
  const [iconValue, setIconValue] = useState('')
  const [multipleValue, setMultipleValue] = useState<string[]>([])
  const [chipValue, setChipValue] = useState<string[]>([])
  const [validateValue, setValidateValue] = useState('')
  const [multiValidateValue, setMultiValidateValue] = useState<string[]>([])
  const [smallValue, setSmallValue] = useState('')
  const t = useDemoLocale(ZH, EN)

  const basicOptions: SelectOption[] = [
    { label: t.eat, value: 'eat' },
    { label: t.sleep, value: 'sleep' },
  ]

  const relationOptions: SelectOption[] = [
    { label: t.eat, value: '1' },
    { label: t.sleep, value: '2' },
  ]

  const iconOptions: SelectOption[] = [
    {
      label: (
        <span className="inline-flex items-center gap-1.5">
          <Icon name="cake-variant" size={18} />
          <span>{t.eat}</span>
        </span>
      ),
      value: 'eat',
    },
    {
      label: (
        <span className="inline-flex items-center gap-1.5">
          <Icon name="weather-night" size={18} />
          <span>{t.sleep}</span>
        </span>
      ),
      value: 'sleep',
    },
  ]

  const multiOptions: SelectOption[] = [
    { label: t.eat, value: 'eat' },
    { label: t.sleep, value: 'sleep' },
    { label: t.play, value: 'play' },
    { label: t.coding, value: 'coding' },
  ]

  const validateOptions: SelectOption[] = [
    { label: t.eat, value: 'eat' },
    { label: t.sleep, value: 'sleep' },
    { label: t.rest, value: 'rest' },
  ]

  const validateError =
    validateValue !== '' && validateValue !== 'rest' ? t.mustSelectRest : undefined
  const multiValidateError =
    multiValidateValue.length > 0 && multiValidateValue.length < 2
      ? t.mustSelectMoreThan
      : undefined

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-6">
        <Select
          variant="outlined"
          label={t.placeholder}
          options={basicOptions}
          value={value}
          onValueChange={(next) => {
            if (typeof next === 'string') setValue(next)
          }}
        />
        <Select
          variant="outlined"
          label={t.relation}
          options={relationOptions}
          value={relationValue}
          onValueChange={(next) => {
            if (typeof next === 'string') setRelationValue(next)
          }}
        />
        <div className="-mt-4 text-sm text-on-surface-variant">
          {t.currentSelect} {relationValue}
        </div>
        <Select variant="outlined" label={t.readonly} options={basicOptions} readOnly />
        <Select variant="outlined" label={t.disabled} options={basicOptions} disabled />
        <Select
          variant="outlined"
          label={t.clearable}
          options={basicOptions}
          clearable
          value={clearableValue}
          onValueChange={(next) => {
            if (typeof next === 'string') setClearableValue(next)
          }}
        />
        <Select
          variant="outlined"
          label={t.customIcon}
          options={iconOptions}
          prefix={<Icon name="github" size={20} />}
          suffix={<Icon name="github" size={20} />}
          value={iconValue}
          onValueChange={(next) => {
            if (typeof next === 'string') setIconValue(next)
          }}
        />
        <Select
          variant="outlined"
          label={t.multiple}
          multiple
          options={multiOptions}
          value={multipleValue}
          onValueChange={(next) => {
            if (Array.isArray(next)) setMultipleValue(next)
          }}
        />
        <Select
          variant="outlined"
          label={t.chipMultiple}
          multiple
          chip
          options={multiOptions}
          value={chipValue}
          onValueChange={(next) => {
            if (Array.isArray(next)) setChipValue(next)
          }}
        />
        <Select
          variant="outlined"
          label={t.validate}
          options={validateOptions}
          value={validateValue}
          errorMessage={validateError}
          onValueChange={(next) => {
            if (typeof next === 'string') setValidateValue(next)
          }}
        />
        <Select
          variant="outlined"
          label={t.multipleValidate}
          multiple
          options={multiOptions}
          value={multiValidateValue}
          errorMessage={multiValidateError}
          onValueChange={(next) => {
            if (Array.isArray(next)) setMultiValidateValue(next)
          }}
        />
        <Select
          variant="outlined"
          size="small"
          label={t.smallSize}
          options={basicOptions}
          value={smallValue}
          onValueChange={(next) => {
            if (typeof next === 'string') setSmallValue(next)
          }}
        />
      </div>
    </section>
  )
}
