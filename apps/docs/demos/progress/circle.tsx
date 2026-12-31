import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { Progress, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '环形进度条',
  success: 'success',
}

const en = {
  sectionTitle: 'Circle Progress',
  success: 'success',
}

export default function ProgressCircleDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [value, setValue] = useState(20)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setValue((prev) => (prev >= 100 ? 0 : prev + 20))
    }, 1000)

    return () => {
      window.clearInterval(timer)
    }
  }, [])

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Space wrap align="center" size={20}>
        <Progress mode="circle" value={100} size={68} color="#6149f6" />
        <Progress mode="circle" value={75} size={68} track={false} />
        <Progress mode="circle" value={value} size={68} lineWidth={5} label />
        <Progress mode="circle" value={100} size={68} lineWidth={5} color="success" label>
          {t.success}
        </Progress>
      </Space>
    </section>
  )
}
