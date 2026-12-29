import type { ReactNode } from 'react'
import { Icon, Input } from 'varlet-react'

export default function InputStatesDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Validation, Disabled & ReadOnly</h3>
      <div className="flex flex-col gap-4">
        <Input
          variant="outlined"
          label="Email"
          defaultValue="invalid-email"
          errorMessage="Please enter a valid email address"
          prefix={<Icon name="email-outline" size={18} />}
        />
        <Input variant="standard" label="Disabled" defaultValue="Cannot edit" disabled />
        <Input variant="outlined" label="ReadOnly" defaultValue="Selectable text only" readOnly />
      </div>
    </section>
  )
}
