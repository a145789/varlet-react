import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { Progress, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '基本使用',
  success: 'success',
}

const en = {
  sectionTitle: 'Basic Usage',
  success: 'success',
}

export default function ProgressBasicDemo(): ReactNode {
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
      <Space direction="column" size={18}>
        <Progress value={20} />
        <Progress value={value} track={false} label />
        <Progress value={100} label>
          {t.success}
        </Progress>
      </Space>
    </section>
  )
}
