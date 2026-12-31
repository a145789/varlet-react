import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Field, Form, Input, snackbar } from '@clencat/varlet-react'
import type { FormHandle, StandardSchemaV1 } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

function makeEmailSchema(reqMsg: string, invalidMsg: string): StandardSchemaV1<string> {
  return {
    '~standard': {
      version: 1,
      vendor: 'inline-example',
      validate(value) {
        const str = typeof value === 'string' ? value.trim() : ''
        if (!str) {
          return { issues: [{ message: reqMsg }] }
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str)) {
          return { issues: [{ message: invalidMsg }] }
        }
        return { value: str }
      },
    },
  }
}

function makePasswordSchema(minMsg: string): StandardSchemaV1<string> {
  return {
    '~standard': {
      version: 1,
      vendor: 'inline-example',
      validate(value) {
        const str = typeof value === 'string' ? value : ''
        if (str.length < 8) {
          return { issues: [{ message: minMsg }] }
        }
        return { value: str }
      },
    },
  }
}

const ZH = {
  title: 'Standard Schema 校验',
  email: '邮箱',
  emailReq: '请输入邮箱地址',
  emailInvalid: '邮箱格式不正确',
  password: '密码',
  passwordPlaceholder: '至少 8 个字符',
  passwordMin: '密码长度不能少于 8 个字符',
  signIn: '登录',
  reset: '重置',
  validPrefix: '凭据有效：',
  failed: 'Schema 校验失败',
}

const EN = {
  title: 'Standard Schema Validation',
  email: 'Email',
  emailReq: 'Email is required',
  emailInvalid: 'Invalid email format',
  password: 'Password',
  passwordPlaceholder: 'Minimum 8 characters',
  passwordMin: 'Password must be at least 8 characters',
  signIn: 'Sign In',
  reset: 'Reset',
  validPrefix: 'Valid credentials for ',
  failed: 'Schema validation failed',
}

export default function FormStandardSchemaDemo(): ReactNode {
  const formRef = useRef<FormHandle>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Form
        ref={formRef}
        className="flex flex-col gap-4"
        onValidationSubmit={(valid) => {
          if (valid) {
            snackbar.success(`${t.validPrefix}${email}`)
          } else {
            snackbar.warning(t.failed)
          }
        }}
      >
        <Field
          name="email"
          label={t.email}
          value={email}
          rules={makeEmailSchema(t.emailReq, t.emailInvalid)}
          required
          onReset={() => setEmail('')}
        >
          <Input
            variant="outlined"
            type="email"
            placeholder="you@example.com"
            value={email}
            onValueChange={setEmail}
            clearable
          />
        </Field>

        <Field
          name="password"
          label={t.password}
          value={password}
          rules={makePasswordSchema(t.passwordMin)}
          required
          onReset={() => setPassword('')}
        >
          <Input
            variant="outlined"
            type="password"
            placeholder={t.passwordPlaceholder}
            value={password}
            onValueChange={setPassword}
            clearable
          />
        </Field>

        <div className="demo-row">
          <Button type="submit" color="primary">
            {t.signIn}
          </Button>
          <Button type="button" variant="outlined" onClick={() => formRef.current?.reset()}>
            {t.reset}
          </Button>
        </div>
      </Form>
    </section>
  )
}
