import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import {
  Button,
  Checkbox,
  Field,
  Form,
  Input,
  Radio,
  RadioGroup,
  Select,
  Switch,
} from 'varlet-react'
import type { FormHandle } from 'varlet-react'

const ROLE_OPTIONS = [
  { label: 'Frontend Engineer', value: 'frontend' },
  { label: 'Design Engineer', value: 'design' },
  { label: 'Full-Stack Engineer', value: 'fullstack' },
]

export default function FormBasicDemo(): ReactNode {
  const formRef = useRef<FormHandle>(null)
  const [username, setUsername] = useState('')
  const [role, setRole] = useState('')
  const [plan, setPlan] = useState<string | number>('starter')
  const [newsletter, setNewsletter] = useState(true)
  const [accepted, setAccepted] = useState(false)
  const [status, setStatus] = useState('Not submitted yet')

  const handleValidate = async (): Promise<void> => {
    const valid = await formRef.current?.validate()
    setStatus(valid ? 'Validation passed!' : 'Please fix the highlighted errors.')
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">Sync & Async Validation</h3>
      <Form
        ref={formRef}
        className="flex flex-col gap-4"
        onValidationSubmit={(valid) => {
          setStatus(valid ? 'Form submitted successfully!' : 'Validation failed.')
        }}
      >
        <Field
          name="username"
          label="Username"
          description="Try 'admin' to see async validation fail"
          value={username}
          required
          rules={[
            (val) => (String(val ?? '').trim().length >= 3 ? true : 'At least 3 characters'),
            async (val) => {
              await new Promise((resolve) => setTimeout(resolve, 250))
              return String(val).trim().toLowerCase() !== 'admin'
                ? true
                : 'Username "admin" is already taken'
            },
          ]}
          onReset={() => setUsername('')}
        >
          <Input
            variant="outlined"
            placeholder="e.g. varlet-dev"
            value={username}
            onValueChange={setUsername}
            clearable
          />
        </Field>

        <Field
          name="role"
          label="Role"
          value={role}
          required
          rules={(val) => (val ? true : 'Please select a role')}
          onReset={() => setRole('')}
        >
          <Select
            variant="outlined"
            placeholder="Choose your role"
            options={ROLE_OPTIONS}
            value={role}
            onValueChange={(next) => {
              if (typeof next === 'string') setRole(next)
            }}
          />
        </Field>

        <Field name="plan" label="Plan" value={plan} onReset={() => setPlan('starter')}>
          <RadioGroup value={plan} onValueChange={setPlan}>
            <Radio value="starter">Starter</Radio>
            <Radio value="pro">Pro</Radio>
          </RadioGroup>
        </Field>

        <Field
          name="newsletter"
          label="Product updates"
          value={newsletter}
          onReset={() => setNewsletter(true)}
        >
          <Switch checked={newsletter} onCheckedChange={setNewsletter} />
        </Field>

        <Field
          name="accepted"
          value={accepted}
          rules={(val) => (val === true ? true : 'You must accept the terms')}
          onReset={() => setAccepted(false)}
        >
          <Checkbox checked={accepted} onCheckedChange={setAccepted}>
            I agree to the terms of service
          </Checkbox>
        </Field>

        <div className="demo-row">
          <Button type="submit" color="primary">
            Submit
          </Button>
          <Button type="button" variant="tonal" onClick={handleValidate}>
            Validate
          </Button>
          <Button
            type="button"
            variant="outlined"
            onClick={() => {
              formRef.current?.resetValidation()
              setStatus('Validation cleared.')
            }}
          >
            Clear Errors
          </Button>
          <Button
            type="button"
            variant="text"
            onClick={() => {
              formRef.current?.reset()
              setStatus('Form reset.')
            }}
          >
            Reset
          </Button>
        </div>
      </Form>
      <p className="demo-status">{status}</p>
    </section>
  )
}
