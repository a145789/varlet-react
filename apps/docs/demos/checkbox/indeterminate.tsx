import { useState } from 'react'
import type { ReactNode } from 'react'
import { Checkbox, CheckboxGroup } from 'varlet-react'

const allFruits = ['apple', 'banana', 'cherry']

export default function CheckboxIndeterminateDemo(): ReactNode {
  const [selected, setSelected] = useState<string[]>(['apple'])

  const allChecked = selected.length === allFruits.length
  const indeterminate = selected.length > 0 && selected.length < allFruits.length

  function toggleAll(nextChecked: boolean): void {
    setSelected(nextChecked ? allFruits : [])
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">Indeterminate Select All</h3>
      <div className="flex flex-col gap-3">
        <Checkbox
          checked={allChecked}
          indeterminate={indeterminate}
          onCheckedChange={toggleAll}
          color="primary"
        >
          Select All
        </Checkbox>
        <div className="border-t border-outline/30 pt-3">
          <CheckboxGroup
            value={selected}
            onValueChange={setSelected}
            allValues={allFruits}
            direction="horizontal"
          >
            <Checkbox value="apple">Apple</Checkbox>
            <Checkbox value="banana">Banana</Checkbox>
            <Checkbox value="cherry">Cherry</Checkbox>
          </CheckboxGroup>
        </div>
      </div>
      <p className="demo-status">Selected: {selected.join(', ') || 'none'}</p>
    </section>
  )
}
