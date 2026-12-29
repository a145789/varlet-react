import type { ReactNode } from 'react'
import { Checkbox } from 'varlet-react'

export default function CheckboxColorsDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Colors & Sizes</h3>
      <div className="demo-row gap-4">
        <Checkbox defaultChecked color="primary">
          Primary
        </Checkbox>
        <Checkbox defaultChecked color="info">
          Info
        </Checkbox>
        <Checkbox defaultChecked color="success">
          Success
        </Checkbox>
        <Checkbox defaultChecked color="warning">
          Warning
        </Checkbox>
        <Checkbox defaultChecked color="danger">
          Danger
        </Checkbox>
      </div>
      <div className="demo-row gap-4">
        <Checkbox defaultChecked size="small">
          Small
        </Checkbox>
        <Checkbox defaultChecked size="normal">
          Normal
        </Checkbox>
        <Checkbox defaultChecked size="large">
          Large
        </Checkbox>
      </div>
    </section>
  )
}
