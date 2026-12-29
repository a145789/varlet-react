import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Progress, Space } from 'varlet-react'

export default function ProgressBasicDemo(): ReactNode {
  const [value, setValue] = useState(40)

  const decrease = (): void => {
    setValue((current) => Math.max(0, current - 20))
  }

  const increase = (): void => {
    setValue((current) => Math.min(100, current + 20))
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">Linear Progress</h3>
      <Space direction="column" size="normal">
        <Progress value={value} />
        <Progress value={value} label />
        <Space size="small">
          <Button variant="tonal" size="small" onClick={decrease}>
            -20%
          </Button>
          <Button color="primary" size="small" onClick={increase}>
            +20%
          </Button>
        </Space>
      </Space>
    </section>
  )
}
