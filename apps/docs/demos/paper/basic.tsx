import type { ReactNode } from 'react'
import { Paper, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basic: '基本使用',
  elevation: '海拔阴影',
  round: '圆形纸张',
  radius: '自定义圆角',
}

const EN = {
  basic: 'Basic Usage',
  elevation: 'Elevation',
  round: 'Rounded Paper',
  radius: 'Custom Border Radius',
}

export default function PaperBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.basic}</h3>
        <Paper elevation={2} width={88} height={88} />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.elevation}</h3>
        <Space size={16}>
          {([1, 2, 4, 8] as const).map((level) => (
            <Paper
              key={level}
              elevation={level}
              width={64}
              height={64}
              inline
              className="items-center justify-center text-xs font-medium"
            >
              {level}
            </Paper>
          ))}
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.round}</h3>
        <Paper elevation={2} round width={88} height={88} />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.radius}</h3>
        <Paper elevation={2} radius={8} width={88} height={88} />
      </section>
    </div>
  )
}
