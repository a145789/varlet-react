import type { ReactNode } from 'react'
import { Button, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '间隙尺寸',
  button: '按钮',
}

const EN = {
  title: 'Space Size',
  button: 'Button',
}

export default function SpaceSizesDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Space size={[20, 20]}>
        {[1, 2, 3, 4, 5, 6].map((index) => (
          <Button key={index} color="primary">
            {t.button}
            {index}
          </Button>
        ))}
      </Space>
    </section>
  )
}
