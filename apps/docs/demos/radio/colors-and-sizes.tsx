import type { ReactNode } from 'react'
import { Radio, RadioGroup } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function RadioColorsAndSizesDemo(): ReactNode {
  const t = useDemoLocale(
    {
      colors: '语义颜色',
      sizes: '尺寸',
      primary: '主色',
      info: '信息',
      success: '成功',
      warning: '警告',
      danger: '危险',
      small: '小',
      normal: '正常',
      large: '大',
    },
    {
      colors: 'Colors',
      sizes: 'Sizes',
      primary: 'Primary',
      info: 'Info',
      success: 'Success',
      warning: 'Warning',
      danger: 'Danger',
      small: 'Small',
      normal: 'Normal',
      large: 'Large',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.colors}</h3>
      <div className="demo-row gap-4">
        <RadioGroup defaultValue="primary" color="primary">
          <Radio value="primary">{t.primary}</Radio>
        </RadioGroup>
        <RadioGroup defaultValue="info" color="info">
          <Radio value="info">{t.info}</Radio>
        </RadioGroup>
        <RadioGroup defaultValue="success" color="success">
          <Radio value="success">{t.success}</Radio>
        </RadioGroup>
        <RadioGroup defaultValue="warning" color="warning">
          <Radio value="warning">{t.warning}</Radio>
        </RadioGroup>
        <RadioGroup defaultValue="danger" color="danger">
          <Radio value="danger">{t.danger}</Radio>
        </RadioGroup>
      </div>

      <h3 className="demo-title">{t.sizes}</h3>
      <div className="demo-row gap-5">
        <RadioGroup defaultValue="small" size="small">
          <Radio value="small">{t.small}</Radio>
        </RadioGroup>
        <RadioGroup defaultValue="normal" size="normal">
          <Radio value="normal">{t.normal}</Radio>
        </RadioGroup>
        <RadioGroup defaultValue="large" size="large">
          <Radio value="large">{t.large}</Radio>
        </RadioGroup>
      </div>
    </section>
  )
}
