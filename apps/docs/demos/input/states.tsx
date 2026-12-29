import { useState } from 'react'
import type { ReactNode } from 'react'
import { Icon, Input } from 'varlet-react'
import type { StandardSchemaV1 } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

function createMinLengthSchema(min: number, message: string): StandardSchemaV1<string> {
  return {
    '~standard': {
      version: 1,
      vendor: 'inline-example',
      validate(value) {
        const str = typeof value === 'string' ? value : ''
        return str.length >= min ? { value: str } : { issues: [{ message }] }
      },
    },
  }
}

export default function InputStatesDemo(): ReactNode {
  const [text, setText] = useState('abc')
  const [schemaText, setSchemaText] = useState('var')
  const t = useDemoLocale(
    {
      title: '校验、禁用与只读',
      ruleLabel: '长度校验（规则函数）',
      rulePlaceholder: '长度需大于 6',
      minMsg: '文本长度必须大于 6',
      schemaLabel: 'Standard Schema 校验',
      schemaPlaceholder: '至少输入 7 个字符',
      emailLabel: '邮箱',
      emailError: '请输入有效的邮箱地址',
      disabledLabel: '禁用',
      disabledValue: '不可编辑',
      readonlyLabel: '只读',
      readonlyValue: '仅可选中文本',
    },
    {
      title: 'Validation, Disabled & ReadOnly',
      ruleLabel: 'Length Validation (Rule)',
      rulePlaceholder: 'Length must be > 6',
      minMsg: 'Text length must be greater than 6',
      schemaLabel: 'Standard Schema Validation',
      schemaPlaceholder: 'At least 7 characters',
      emailLabel: 'Email',
      emailError: 'Please enter a valid email address',
      disabledLabel: 'Disabled',
      disabledValue: 'Cannot edit',
      readonlyLabel: 'ReadOnly',
      readonlyValue: 'Selectable text only',
    },
  )

  const ruleError = text.length > 0 && text.length <= 6 ? t.minMsg : undefined
  const schemaResult = createMinLengthSchema(7, t.minMsg)['~standard'].validate(schemaText)
  const schemaError =
    schemaText.length > 0 && 'issues' in schemaResult && schemaResult.issues
      ? schemaResult.issues[0]?.message
      : undefined

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-4">
        <Input
          variant="standard"
          label={t.ruleLabel}
          placeholder={t.rulePlaceholder}
          value={text}
          onValueChange={setText}
          errorMessage={ruleError}
          clearable
        />
        <Input
          variant="outlined"
          label={t.schemaLabel}
          placeholder={t.schemaPlaceholder}
          value={schemaText}
          onValueChange={setSchemaText}
          errorMessage={schemaError}
          clearable
        />
        <Input
          variant="outlined"
          label={t.emailLabel}
          defaultValue="invalid-email"
          errorMessage={t.emailError}
          prefix={<Icon name="email-outline" size={18} />}
        />
        <Input variant="standard" label={t.disabledLabel} defaultValue={t.disabledValue} disabled />
        <Input variant="outlined" label={t.readonlyLabel} defaultValue={t.readonlyValue} readOnly />
      </div>
    </section>
  )
}
