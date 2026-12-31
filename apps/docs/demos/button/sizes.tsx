import type { ReactNode } from 'react'
import { Button, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '按钮尺寸',
  normal: '常规按钮',
  small: '小型按钮',
  mini: '迷你按钮',
  large: '大型按钮',
}

const EN = {
  title: 'Button Size',
  normal: 'Normal',
  small: 'Small',
  mini: 'Mini',
  large: 'Large',
}

export default function ButtonSizesDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Space align="center" size={[10, 10]}>
        <Button color="primary">{t.normal}</Button>
        <Button color="success" size="small">
          {t.small}
        </Button>
        <Button color="warning" size="mini">
          {t.mini}
        </Button>
        <Button color="danger" size="large">
          {t.large}
        </Button>
      </Space>
    </section>
  )
}
