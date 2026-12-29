import { useState } from 'react'
import type { ReactNode } from 'react'
import { Radio, RadioGroup } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function RadioBasicDemo(): ReactNode {
  const [value, setValue] = useState<string | number>('react')
  const t = useDemoLocale(
    {
      basic: '基础用法',
      selected: '当前值',
      states: '禁用与只读',
      disabledA: '禁用 A',
      disabledB: '禁用 B',
      readonlyX: '只读 X',
      readonlyY: '只读 Y',
    },
    {
      basic: 'Basic Usage',
      selected: 'Selected',
      states: 'Disabled & ReadOnly',
      disabledA: 'Disabled A',
      disabledB: 'Disabled B',
      readonlyX: 'ReadOnly X',
      readonlyY: 'ReadOnly Y',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.basic}</h3>
      <RadioGroup value={value} onValueChange={setValue}>
        <Radio value="react">React 19</Radio>
        <Radio value="base-ui">Base UI</Radio>
        <Radio value="tailwind">Tailwind CSS</Radio>
      </RadioGroup>
      <p className="demo-status">
        {t.selected}: {value}
      </p>

      <h3 className="demo-title">{t.states}</h3>
      <div className="demo-row gap-5">
        <RadioGroup defaultValue="a" disabled>
          <Radio value="a">{t.disabledA}</Radio>
          <Radio value="b">{t.disabledB}</Radio>
        </RadioGroup>
        <RadioGroup defaultValue="x" readOnly>
          <Radio value="x">{t.readonlyX}</Radio>
          <Radio value="y">{t.readonlyY}</Radio>
        </RadioGroup>
      </div>
    </section>
  )
}
