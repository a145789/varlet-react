import type { ReactNode } from 'react'
import { Paper, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  elevation: '海拔阴影',
  shape: '圆角与尺寸',
  round: '圆形',
  radius: '圆角 12px',
}

const EN = {
  elevation: 'Elevation',
  shape: 'Radius & Shape',
  round: 'Round',
  radius: 'Radius 12px',
}

export default function PaperBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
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
        <h3 className="demo-title">{t.shape}</h3>
        <Space size={16}>
          <Paper
            elevation={2}
            round
            width={72}
            height={72}
            inline
            className="items-center justify-center text-xs"
          >
            {t.round}
          </Paper>
          <Paper
            elevation={2}
            radius={12}
            width={96}
            height={72}
            inline
            className="items-center justify-center text-xs"
          >
            {t.radius}
          </Paper>
        </Space>
      </section>
    </div>
  )
}
