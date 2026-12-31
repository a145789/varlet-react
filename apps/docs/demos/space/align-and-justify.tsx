import type { ReactNode } from 'react'
import { Button, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  end: '靠右',
  around: '环绕',
  center: '居中',
  between: '两端对齐',
}

const EN = {
  end: 'Right Align',
  around: 'Space Around',
  center: 'Align Center',
  between: 'Space Between',
}

export default function SpaceAlignAndJustifyDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.end}</h3>
        <Space justify="end" size={[10, 10]} className="w-full">
          <Button>Button1</Button>
          <Button>Button2</Button>
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.around}</h3>
        <Space justify="space-around" size={[10, 10]} className="w-full">
          <Button>Button1</Button>
          <Button>Button2</Button>
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.center}</h3>
        <Space justify="center" size={[10, 10]} className="w-full">
          <Button>Button1</Button>
          <Button>Button2</Button>
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.between}</h3>
        <Space justify="space-between" size={[10, 10]} className="w-full">
          <Button>Button1</Button>
          <Button>Button2</Button>
        </Space>
      </section>
    </div>
  )
}
