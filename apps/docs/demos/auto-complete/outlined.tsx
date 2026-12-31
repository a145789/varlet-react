import { useState } from 'react'
import type { ReactNode } from 'react'
import { AutoComplete, Icon } from '@clencat/varlet-react'
import type { AutoCompleteOption } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const SUFFIXES = ['@qq.com', '@163.com', '@gmail.com']

function buildEmailOptions(value: string): AutoCompleteOption[] {
  const [prefix = ''] = value.split('@')
  return SUFFIXES.map((suffix) => ({
    label: `${prefix}${suffix}`,
    value: `${prefix}${suffix}`,
  }))
}

const ZH = {
  title: '外边框外观',
  placeholder: '请输入文本',
  readonly: '只读',
  disabled: '禁用',
  clearable: '可清除',
  validate: '字段校验',
  maxMessage: '文本长度必须大于6',
  displayIcon: '显示图标',
  customMenuShowTiming: '自定义菜单显示时机',
  smallSize: '小尺寸',
}

const EN = {
  title: 'Outlined Variant',
  placeholder: 'Please enter text',
  readonly: 'Readonly',
  disabled: 'Disabled',
  clearable: 'Clearable',
  validate: 'Validate',
  maxMessage: 'Text length must be greater than 6',
  displayIcon: 'Display Icon',
  customMenuShowTiming: 'Custom Menu Show Timing',
  smallSize: 'Small Size',
}

export default function AutoCompleteOutlinedDemo(): ReactNode {
  const [value, setValue] = useState('')
  const [clearableValue, setClearableValue] = useState('')
  const [validateValue, setValidateValue] = useState('')
  const [iconValue, setIconValue] = useState('')
  const [timingValue, setTimingValue] = useState('')
  const [smallValue, setSmallValue] = useState('')
  const t = useDemoLocale(ZH, EN)

  const validateError =
    validateValue.length > 0 && validateValue.length <= 6 ? t.maxMessage : undefined

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-6">
        <AutoComplete
          variant="outlined"
          label={t.placeholder}
          options={buildEmailOptions(value)}
          value={value}
          onValueChange={setValue}
        />
        <AutoComplete
          variant="outlined"
          label={t.readonly}
          options={buildEmailOptions('')}
          readOnly
        />
        <AutoComplete
          variant="outlined"
          label={t.disabled}
          options={buildEmailOptions('')}
          disabled
        />
        <AutoComplete
          variant="outlined"
          label={t.clearable}
          clearable
          options={buildEmailOptions(clearableValue)}
          value={clearableValue}
          onValueChange={setClearableValue}
        />
        <AutoComplete
          variant="outlined"
          label={t.validate}
          options={buildEmailOptions(validateValue)}
          value={validateValue}
          onValueChange={setValidateValue}
          errorMessage={validateError}
        />
        <AutoComplete
          variant="outlined"
          label={t.displayIcon}
          options={buildEmailOptions(iconValue)}
          value={iconValue}
          onValueChange={setIconValue}
          prefix={<Icon name="github" size={20} />}
          suffix={<Icon name="github" size={20} />}
        />
        <AutoComplete
          variant="outlined"
          label={t.customMenuShowTiming}
          options={buildEmailOptions(timingValue)}
          value={timingValue}
          onValueChange={setTimingValue}
          getShow={(val) => val.length > 3}
        />
        <AutoComplete
          variant="outlined"
          size="small"
          label={t.smallSize}
          options={buildEmailOptions(smallValue)}
          value={smallValue}
          onValueChange={setSmallValue}
        />
      </div>
    </section>
  )
}
