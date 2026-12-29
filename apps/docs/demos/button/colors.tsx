import type { ReactNode } from 'react'
import { Button, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '语义色彩',
  customColor: '自定义颜色',
  default: '默认按钮',
  primary: '主要按钮',
  info: '信息按钮',
  success: '成功按钮',
  warning: '警告按钮',
  danger: '危险按钮',
  bgText: '背景/文字',
  gradient: '使用渐变',
}

const EN = {
  title: 'Semantic Colors',
  customColor: 'Custom Color',
  default: 'Default',
  primary: 'Primary',
  info: 'Info',
  success: 'Success',
  warning: 'Warning',
  danger: 'Danger',
  bgText: 'Background/Text',
  gradient: 'Linear Gradient',
}

export default function ButtonColorsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.title}</h3>
        <Space size={[10, 10]}>
          <Button color="default">{t.default}</Button>
          <Button color="primary">{t.primary}</Button>
          <Button color="info">{t.info}</Button>
          <Button color="success">{t.success}</Button>
          <Button color="warning">{t.warning}</Button>
          <Button color="danger">{t.danger}</Button>
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.customColor}</h3>
        <Space size={[10, 10]}>
          <Button style={{ backgroundColor: '#66bb6a', color: '#fff' }}>{t.bgText}</Button>
          <Button
            style={{
              background: 'linear-gradient(to bottom right, #6750A4, #D0BCFF)',
              color: '#fff',
            }}
          >
            {t.gradient}
          </Button>
        </Space>
      </section>
    </div>
  )
}
