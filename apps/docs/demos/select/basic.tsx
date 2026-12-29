import { useState } from 'react'
import type { ReactNode } from 'react'
import { Select } from 'varlet-react'

const FRAMEWORK_OPTIONS = [
  { label: 'React 19', value: 'react' },
  { label: 'Vue 3', value: 'vue' },
  { label: 'SolidJS', value: 'solid' },
  { label: 'Svelte 5', value: 'svelte' },
]

export default function SelectBasicDemo(): ReactNode {
  const [framework, setFramework] = useState<string>('react')

  return (
    <section className="demo-section">
      <h3 className="demo-title">Standard & Outlined</h3>
      <div className="flex flex-col gap-4">
        <Select
          variant="standard"
          label="Framework"
          placeholder="Select a framework"
          hint="Flat options shorthand"
          options={FRAMEWORK_OPTIONS}
          value={framework}
          onValueChange={(next) => {
            if (typeof next === 'string') setFramework(next)
          }}
        />
        <Select
          variant="outlined"
          label="Theme Mode"
          placeholder="Choose a theme"
          options={[
            { label: 'Light', value: 'light' },
            { label: 'Dark', value: 'dark' },
            { label: 'System', value: 'system' },
          ]}
          defaultValue="system"
        />
      </div>
      <p className="demo-status">Selected: {framework}</p>
    </section>
  )
}
