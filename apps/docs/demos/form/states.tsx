import type { ReactNode } from 'react'
import { Field, Form, Input, Select } from 'varlet-react'

const REGION_OPTIONS = [
  { label: 'North America', value: 'na' },
  { label: 'Europe', value: 'eu' },
  { label: 'Asia Pacific', value: 'ap' },
]

export default function FormStatesDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Inherited Disabled Form</h3>
      <Form disabled className="flex flex-col gap-3">
        <Field name="org" label="Organization">
          <Input variant="outlined" defaultValue="Varlet Studio" />
        </Field>
        <Field name="region" label="Region">
          <Select variant="outlined" defaultValue="ap" options={REGION_OPTIONS} />
        </Field>
      </Form>

      <h3 className="demo-title">Inherited ReadOnly Form</h3>
      <Form readOnly className="flex flex-col gap-3">
        <Field name="key" label="API Key">
          <Input variant="outlined" defaultValue="vr_live_••••••••••••" />
        </Field>
      </Form>
    </section>
  )
}
