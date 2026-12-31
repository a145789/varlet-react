import { useState } from 'react'
import type { ReactNode } from 'react'
import { Radio, RadioGroup } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  radioGroup: '单选框组',
  eat: '吃饭',
  sleep: '睡觉',
  currentValue: '当前的值:',
  disabled: '禁用',
  readonly: '只读',
}

const EN = {
  radioGroup: 'RadioGroup',
  eat: 'Eat',
  sleep: 'Sleep',
  currentValue: 'Current value:',
  disabled: 'Disabled',
  readonly: 'Readonly',
}

export default function RadioBasicDemo(): ReactNode {
  const [value, setValue] = useState<string | number>(0)
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.radioGroup}</h3>
      <RadioGroup value={value} onValueChange={setValue}>
        <Radio value={0}>{t.eat}</Radio>
        <Radio value={1}>{t.sleep}</Radio>
      </RadioGroup>
      <div className="text-sm text-on-surface-variant">
        {t.currentValue} {value}
      </div>

      <h3 className="demo-title">{t.disabled}</h3>
      <RadioGroup defaultValue={0} disabled>
        <Radio value={0}>{t.eat}</Radio>
        <Radio value={1}>{t.sleep}</Radio>
      </RadioGroup>

      <h3 className="demo-title">{t.readonly}</h3>
      <RadioGroup defaultValue={0} readOnly>
        <Radio value={0}>{t.eat}</Radio>
        <Radio value={1}>{t.sleep}</Radio>
      </RadioGroup>
    </section>
  )
}
