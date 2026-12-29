import type { ReactNode } from 'react'
import { Link, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '主题色链接',
  customTitle: '自定义颜色',
  default: '默认链接',
  primary: '主要链接',
  info: '信息链接',
  success: '成功链接',
  warning: '警告链接',
  danger: '危险链接',
  customText: '自定义颜色链接',
}

const EN = {
  title: 'Theme Color Link',
  customTitle: 'Custom Color',
  default: 'Default Link',
  primary: 'Primary Link',
  info: 'Info Link',
  success: 'Success Link',
  warning: 'Warning Link',
  danger: 'Danger Link',
  customText: 'Custom Link',
}

export default function LinkColorsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.title}</h3>
        <Space size={[12, 14]}>
          <Link color="default" href="#link-default" onClick={(e) => e.preventDefault()}>
            {t.default}
          </Link>
          <Link color="primary" href="#link-primary" onClick={(e) => e.preventDefault()}>
            {t.primary}
          </Link>
          <Link color="info" href="#link-info" onClick={(e) => e.preventDefault()}>
            {t.info}
          </Link>
          <Link color="success" href="#link-success" onClick={(e) => e.preventDefault()}>
            {t.success}
          </Link>
          <Link color="warning" href="#link-warning" onClick={(e) => e.preventDefault()}>
            {t.warning}
          </Link>
          <Link color="danger" href="#link-danger" onClick={(e) => e.preventDefault()}>
            {t.danger}
          </Link>
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.customTitle}</h3>
        <Space size={[12, 14]}>
          <Link href="#link-teal" style={{ color: '#009688' }} onClick={(e) => e.preventDefault()}>
            {t.customText} (#009688)
          </Link>
          <Link
            href="#link-purple"
            style={{ color: '#ab47bc' }}
            onClick={(e) => e.preventDefault()}
          >
            {t.customText} (#ab47bc)
          </Link>
        </Space>
      </section>
    </div>
  )
}
