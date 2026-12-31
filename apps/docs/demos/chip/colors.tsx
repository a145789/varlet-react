import type { ReactNode } from 'react'
import { Chip, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '语义色彩',
  customTitle: '自定义颜色',
  default: '默认纸片',
  primary: '主要纸片',
  info: '信息纸片',
  success: '成功纸片',
  warning: '警告纸片',
  danger: '危险纸片',
  chip: '纸片',
}

const EN = {
  title: 'Semantic Colors',
  customTitle: 'Custom Color',
  default: 'Default Chip',
  primary: 'Primary Chip',
  info: 'Info Chip',
  success: 'Success Chip',
  warning: 'Warning Chip',
  danger: 'Danger Chip',
  chip: 'Chip',
}

export default function ChipColorsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.title}</h3>
        <Space size={[10, 10]}>
          <Chip color="default">{t.default}</Chip>
          <Chip color="primary">{t.primary}</Chip>
          <Chip color="info">{t.info}</Chip>
          <Chip color="success">{t.success}</Chip>
          <Chip color="warning">{t.warning}</Chip>
          <Chip color="danger">{t.danger}</Chip>
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.customTitle}</h3>
        <Space size={[10, 10]}>
          <Chip style={{ backgroundColor: '#009688', color: '#fff' }}>{t.chip}</Chip>
          <Chip variant="outlined" style={{ borderColor: '#009688', color: '#009688' }}>
            {t.chip}
          </Chip>
          <Chip variant="outlined" style={{ borderColor: '#faecd8', color: '#e6a23c' }}>
            {t.chip}
          </Chip>
          <Chip style={{ backgroundColor: '#faecd8', color: '#e6a23c' }}>{t.chip}</Chip>
        </Space>
      </section>
    </div>
  )
}
