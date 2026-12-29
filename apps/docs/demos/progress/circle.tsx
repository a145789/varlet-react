import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Progress, Space } from 'varlet-react'

export default function ProgressCircleDemo(): ReactNode {
  const [value, setValue] = useState(65)

  return (
    <section className="demo-section">
      <h3 className="demo-title">Circle Mode</h3>
      <div className="demo-row">
        <Progress mode="circle" value={value} size={64} lineWidth={5} label />
        <Progress mode="circle" value={80} color="success" size={64} lineWidth={6} label />
        <Progress mode="circle" value={value} color="warning" size={64} lineWidth={6} track={false}>
          <span className="text-xs font-medium">{value}%</span>
        </Progress>
        <Progress
          mode="circle"
          value={92}
          color="#009688"
          trackColor="#e0f2f1"
          size={72}
          lineWidth={8}
        >
          <span className="text-xs font-semibold">Done</span>
        </Progress>
      </div>
      <Space size="small">
        <Button variant="tonal" size="small" onClick={() => setValue((v) => Math.max(0, v - 15))}>
          -15%
        </Button>
        <Button color="primary" size="small" onClick={() => setValue((v) => Math.min(100, v + 15))}>
          +15%
        </Button>
      </Space>
    </section>
  )
}
