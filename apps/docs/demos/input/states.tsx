import { useState } from 'react'
import type { ReactNode } from 'react'
import { Input } from 'varlet-react'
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

const ZH = {
  title: '字段校验、禁用与只读',
  validate: '字段校验',
  validateWithZod: 'Schema 校验',
  maxMessage: '文本长度必须大于6',
  disabled: '禁用',
  readonly: '只读',
}

const EN = {
  title: 'Validate, Disabled & Readonly',
  validate: 'Validate',
  validateWithZod: 'Schema Validation',
  maxMessage: 'Text length must be greater than 6',
  disabled: 'Disabled',
  readonly: 'Readonly',
}

export default function InputStatesDemo(): ReactNode {
  const [text, setText] = useState('abc')
  const [schemaText, setSchemaText] = useState('var')
  const t = useDemoLocale(ZH, EN)

  const ruleError = text.length > 0 && text.length <= 6 ? t.maxMessage : undefined
  const schemaResult = createMinLengthSchema(7, t.maxMessage)['~standard'].validate(schemaText)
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
          placeholder={t.validate}
          value={text}
          onValueChange={setText}
          errorMessage={ruleError}
          clearable
        />
        <Input
          variant="outlined"
          placeholder={t.validateWithZod}
          value={schemaText}
          onValueChange={setSchemaText}
          errorMessage={schemaError}
          clearable
        />
        <Input variant="standard" placeholder={t.disabled} defaultValue={t.disabled} disabled />
        <Input variant="outlined" placeholder={t.readonly} defaultValue={t.readonly} readOnly />
      </div>
    </section>
  )
}
