import type { ReactNode } from 'react'
import { Select } from 'varlet-react'

const SAMPLE_OPTIONS = [
  { label: 'Option A', value: 'a' },
  { label: 'Option B', value: 'b' },
]

export default function SelectStatesDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Error, Empty, Disabled & ReadOnly</h3>
      <div className="flex flex-col gap-4">
        <Select
          variant="outlined"
          label="Region"
          placeholder="Select a region"
          options={SAMPLE_OPTIONS}
          errorMessage="Region is required"
        />
        <Select
          variant="outlined"
          label="Empty Options"
          placeholder="No items available"
          options={[]}
          emptyText="Nothing to display yet"
        />
        <Select
          variant="standard"
          label="Disabled"
          defaultValue="a"
          options={SAMPLE_OPTIONS}
          disabled
        />
        <Select
          variant="outlined"
          label="ReadOnly"
          defaultValue="b"
          options={SAMPLE_OPTIONS}
          readOnly
        />
      </div>
    </section>
  )
}
