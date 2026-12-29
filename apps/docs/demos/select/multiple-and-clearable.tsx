import { useState } from 'react'
import type { ReactNode } from 'react'
import { Select } from 'varlet-react'

const TAG_OPTIONS = [
  { label: 'UI Library', value: 'ui' },
  { label: 'Material 3', value: 'md3' },
  { label: 'Accessible', value: 'a11y' },
  { label: 'TypeScript', value: 'ts' },
  { label: 'Legacy (disabled)', value: 'legacy', disabled: true },
]

export default function SelectMultipleAndClearableDemo(): ReactNode {
  const [tags, setTags] = useState<string[]>(['ui', 'md3'])
  const [role, setRole] = useState<string>('frontend')

  return (
    <section className="demo-section">
      <h3 className="demo-title">Multiple & Clearable</h3>
      <div className="flex flex-col gap-4">
        <Select
          variant="outlined"
          multiple
          clearable
          label="Tags"
          placeholder="Select one or more tags"
          options={TAG_OPTIONS}
          value={tags}
          onValueChange={(next) => {
            if (Array.isArray(next)) setTags(next)
          }}
        />
        <Select
          variant="outlined"
          clearable
          label="Role"
          placeholder="Pick your role"
          options={[
            { label: 'Frontend Engineer', value: 'frontend' },
            { label: 'Design Engineer', value: 'design' },
            { label: 'Full-Stack Engineer', value: 'fullstack' },
          ]}
          value={role}
          onValueChange={(next) => {
            if (typeof next === 'string') setRole(next)
          }}
        />
      </div>
      <p className="demo-status">
        Tags: [{tags.join(', ')}] | Role: {role || '(none)'}
      </p>
    </section>
  )
}
