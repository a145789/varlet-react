import { useState } from 'react'
import type { ReactNode } from 'react'
import { Input } from 'varlet-react'

export default function InputBasicDemo(): ReactNode {
  const [name, setName] = useState('Varlet React')

  return (
    <section className="demo-section">
      <h3 className="demo-title">Standard & Outlined</h3>
      <div className="flex flex-col gap-4">
        <Input
          variant="standard"
          label="Username"
          placeholder="Enter your username"
          hint="Standard MD3 underline style"
          value={name}
          onValueChange={setName}
        />
        <Input
          variant="outlined"
          label="Email"
          placeholder="name@example.com"
          hint="Outlined MD3 container style"
        />
        <Input variant="outlined" size="small" label="Small Size" placeholder="Compact input" />
      </div>
      <p className="demo-status">Value: {name || '(empty)'}</p>
    </section>
  )
}
