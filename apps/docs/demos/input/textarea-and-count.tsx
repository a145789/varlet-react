import { useState } from 'react'
import type { ReactNode } from 'react'
import { Input } from 'varlet-react'

export default function InputTextareaAndCountDemo(): ReactNode {
  const [bio, setBio] = useState('Building MD3 apps with React 19 and Base UI.')

  return (
    <section className="demo-section">
      <h3 className="demo-title">Textarea & Character Count</h3>
      <div className="flex flex-col gap-4">
        <Input
          variant="outlined"
          textarea
          rows={4}
          label="Bio"
          placeholder="Tell us about yourself"
          value={bio}
          onValueChange={setBio}
          maxLength={120}
          showCount
          clearable
        />
        <Input
          variant="standard"
          label="Project Title"
          placeholder="Up to 24 characters"
          maxLength={24}
          showCount
        />
      </div>
    </section>
  )
}
