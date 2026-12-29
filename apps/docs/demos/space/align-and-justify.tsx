import type { ReactNode } from 'react'
import { Button, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  end: '靠右',
  around: '环绕',
  center: '居中',
  between: '两端对齐',
  button: '按钮',
}

const EN = {
  end: 'Right Align',
  around: 'Space Around',
  center: 'Align Center',
  between: 'Space Between',
  button: 'Button',
}

export default function SpaceAlignAndJustifyDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  const modes = [
    { key: 'end', justify: 'end' },
    { key: 'around', justify: 'space-around' },
    { key: 'center', justify: 'center' },
    { key: 'between', justify: 'space-between' },
  ] as const

  return (
    <div className="flex flex-col gap-5">
      {modes.map(({ key, justify }) => (
        <section key={key} className="demo-section">
          <h3 className="demo-title">{t[key]}</h3>
          <Space justify={justify} size={[10, 10]} className="w-full">
            <Button color="primary">{t.button}1</Button>
            <Button color="primary">{t.button}2</Button>
          </Space>
        </section>
      ))}
    </div>
  )
}
