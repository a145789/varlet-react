import { useState } from 'react'
import type { ReactNode } from 'react'
import { Icon, Input } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '填充外观',
  placeholder: '请输入文本',
  numberPlaceholder: '请输入数字',
  readonly: '只读',
  disabled: '禁用',
  clearable: '可清除',
  validate: '字段校验',
  maxMessage: '文本长度必须大于6',
  displayIcon: '显示图标',
  maxlength: '最大长度',
  textarea: '文本域',
  smallSize: '小尺寸',
}

const EN = {
  title: 'Filled Variant',
  placeholder: 'Please enter text',
  numberPlaceholder: 'Please enter number',
  readonly: 'Readonly',
  disabled: 'Disabled',
  clearable: 'Clearable',
  validate: 'Validate',
  maxMessage: 'Text length must be greater than 6',
  displayIcon: 'Display Icon',
  maxlength: 'Maxlength',
  textarea: 'Textarea',
  smallSize: 'Small Size',
}

export default function InputFilledDemo(): ReactNode {
  const [value, setValue] = useState('')
  const [numberValue, setNumberValue] = useState('')
  const [clearableValue, setClearableValue] = useState('')
  const [validateValue, setValidateValue] = useState('')
  const [iconValue, setIconValue] = useState('')
  const [maxlengthValue, setMaxlengthValue] = useState('')
  const [textareaValue, setTextareaValue] = useState('')
  const [smallValue, setSmallValue] = useState('')
  const t = useDemoLocale(ZH, EN)

  const validateError =
    validateValue.length > 0 && validateValue.length <= 6 ? t.maxMessage : undefined

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-6">
        <Input variant="filled" label={t.placeholder} value={value} onValueChange={setValue} />
        <Input
          variant="filled"
          type="number"
          label={t.numberPlaceholder}
          value={numberValue}
          onValueChange={setNumberValue}
        />
        <Input variant="filled" label={t.readonly} readOnly />
        <Input variant="filled" label={t.disabled} disabled />
        <Input
          variant="filled"
          label={t.clearable}
          clearable
          value={clearableValue}
          onValueChange={setClearableValue}
        />
        <Input
          variant="filled"
          label={t.validate}
          value={validateValue}
          onValueChange={setValidateValue}
          errorMessage={validateError}
        />
        <Input
          variant="filled"
          label={t.displayIcon}
          value={iconValue}
          onValueChange={setIconValue}
          prefix={<Icon name="github" size={20} />}
          suffix={<Icon name="github" size={20} />}
        />
        <Input
          variant="filled"
          label={t.maxlength}
          maxLength={10}
          showCount
          value={maxlengthValue}
          onValueChange={setMaxlengthValue}
        />
        <Input
          variant="filled"
          label={t.textarea}
          textarea
          value={textareaValue}
          onValueChange={setTextareaValue}
        />
        <Input
          variant="filled"
          size="small"
          label={t.smallSize}
          value={smallValue}
          onValueChange={setSmallValue}
        />
      </div>
    </section>
  )
}
