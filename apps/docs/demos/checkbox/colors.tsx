import type { ReactNode } from 'react'
import { Checkbox } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function CheckboxColorsDemo(): ReactNode {
  const t = useDemoLocale(
    {
      title: '颜色与尺寸',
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
      title: 'Colors & Sizes',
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
      <h3 className="demo-title">{t.title}</h3>
      <div className="demo-row gap-4">
        <Checkbox defaultChecked color="primary">
          {t.primary}
        </Checkbox>
        <Checkbox defaultChecked color="info">
          {t.info}
        </Checkbox>
        <Checkbox defaultChecked color="success">
          {t.success}
        </Checkbox>
        <Checkbox defaultChecked color="warning">
          {t.warning}
        </Checkbox>
        <Checkbox defaultChecked color="danger">
          {t.danger}
        </Checkbox>
      </div>
      <div className="demo-row gap-4">
        <Checkbox defaultChecked size="small">
          {t.small}
        </Checkbox>
        <Checkbox defaultChecked size="normal">
          {t.normal}
        </Checkbox>
        <Checkbox defaultChecked size="large">
          {t.large}
        </Checkbox>
      </div>
    </section>
  )
}
