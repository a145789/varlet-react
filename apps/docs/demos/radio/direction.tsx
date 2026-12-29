import { useState } from 'react'
import type { ReactNode } from 'react'
import { Radio, RadioGroup } from 'varlet-react'

export default function RadioDirectionDemo(): ReactNode {
  const [plan, setPlan] = useState<string | number>('pro')

  return (
    <section className="demo-section">
      <h3 className="demo-title">Horizontal</h3>
      <RadioGroup defaultValue="light" direction="horizontal">
        <Radio value="light">Light</Radio>
        <Radio value="dark">Dark</Radio>
        <Radio value="system">System</Radio>
      </RadioGroup>

      <h3 className="demo-title">Vertical</h3>
      <RadioGroup value={plan} onValueChange={setPlan} direction="vertical">
        <Radio value="free">Starter — Free</Radio>
        <Radio value="pro">Pro — $12 / mo</Radio>
        <Radio value="team">Team — $39 / mo</Radio>
      </RadioGroup>
      <p className="demo-status">Plan: {plan}</p>
    </section>
  )
}
