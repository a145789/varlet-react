import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Field, Form, Input } from 'varlet-react'
import type { FormHandle, StandardSchemaV1 } from 'varlet-react'

// Zero-dependency Standard Schema v1 validator (same protocol as Zod / Valibot / ArkType)
const emailSchema: StandardSchemaV1<string> = {
  '~standard': {
    version: 1,
    vendor: 'inline-example',
    validate(value) {
      const str = typeof value === 'string' ? value.trim() : ''
      if (!str) {
        return { issues: [{ message: 'Email is required' }] }
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str)) {
        return { issues: [{ message: 'Invalid email format' }] }
      }
      return { value: str }
    },
  },
}

const passwordSchema: StandardSchemaV1<string> = {
  '~standard': {
    version: 1,
    vendor: 'inline-example',
    validate(value) {
      const str = typeof value === 'string' ? value : ''
      if (str.length < 8) {
        return { issues: [{ message: 'Password must be at least 8 characters' }] }
      }
      return { value: str }
    },
  },
}

export default function FormStandardSchemaDemo(): ReactNode {
  const formRef = useRef<FormHandle>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [result, setResult] = useState('Awaiting submission')

  return (
    <section className="demo-section">
      <h3 className="demo-title">Standard Schema (~standard)</h3>
      <Form
        ref={formRef}
        className="flex flex-col gap-4"
        onValidationSubmit={(valid) => {
          setResult(valid ? `Valid credentials for ${email}` : 'Schema validation failed')
        }}
      >
        <Field
          name="email"
          label="Email"
          value={email}
          rules={emailSchema}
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
          label="Password"
          value={password}
          rules={passwordSchema}
          required
          onReset={() => setPassword('')}
        >
          <Input
            variant="outlined"
            type="password"
            placeholder="Minimum 8 characters"
            value={password}
            onValueChange={setPassword}
            clearable
          />
        </Field>

        <div className="demo-row">
          <Button type="submit" color="primary">
            Sign In
          </Button>
          <Button type="button" variant="outlined" onClick={() => formRef.current?.reset()}>
            Reset
          </Button>
        </div>
      </Form>
      <p className="demo-status">{result}</p>
    </section>
  )
}
