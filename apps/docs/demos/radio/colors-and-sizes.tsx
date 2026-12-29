import type { ReactNode } from 'react'
import { Radio, RadioGroup } from 'varlet-react'

export default function RadioColorsAndSizesDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Colors</h3>
      <div className="demo-row gap-4">
        <RadioGroup defaultValue="primary" color="primary">
          <Radio value="primary">Primary</Radio>
        </RadioGroup>
        <RadioGroup defaultValue="info" color="info">
          <Radio value="info">Info</Radio>
        </RadioGroup>
        <RadioGroup defaultValue="success" color="success">
          <Radio value="success">Success</Radio>
        </RadioGroup>
        <RadioGroup defaultValue="warning" color="warning">
          <Radio value="warning">Warning</Radio>
        </RadioGroup>
        <RadioGroup defaultValue="danger" color="danger">
          <Radio value="danger">Danger</Radio>
        </RadioGroup>
      </div>

      <h3 className="demo-title">Sizes</h3>
      <div className="demo-row gap-5">
        <RadioGroup defaultValue="small" size="small">
          <Radio value="small">Small</Radio>
        </RadioGroup>
        <RadioGroup defaultValue="normal" size="normal">
          <Radio value="normal">Normal</Radio>
        </RadioGroup>
        <RadioGroup defaultValue="large" size="large">
          <Radio value="large">Large</Radio>
        </RadioGroup>
      </div>
    </section>
  )
}
