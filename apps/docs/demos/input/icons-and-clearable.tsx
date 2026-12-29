import { useState } from 'react'
import type { ReactNode } from 'react'
import { Icon, Input } from 'varlet-react'

export default function InputIconsAndClearableDemo(): ReactNode {
  const [query, setQuery] = useState('Material Design 3')

  return (
    <section className="demo-section">
      <h3 className="demo-title">Icons & Clearable</h3>
      <div className="flex flex-col gap-4">
        <Input
          variant="outlined"
          label="Search"
          placeholder="Search components..."
          value={query}
          onValueChange={setQuery}
          clearable
          prefix={<Icon name="magnify" size={18} />}
        />
        <Input
          variant="standard"
          label="Account"
          placeholder="Your handle"
          prefix={<Icon name="account-circle" size={18} />}
          suffix={<span className="text-xs text-on-surface-variant">.dev</span>}
        />
        <Input
          variant="outlined"
          type="password"
          label="Password"
          placeholder="Enter password"
          prefix={<Icon name="lock-outline" size={18} />}
          clearable
        />
      </div>
    </section>
  )
}
