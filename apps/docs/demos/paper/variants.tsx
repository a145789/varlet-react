import type { ReactNode } from 'react'
import { Cell, Paper, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  variants: '变体与表面层级',
  standard: '标准',
  low: '低层级',
  outlined: '描边',
  filled: '填充',
  container: '嵌套列表容器',
  row: '纸片内容项',
}

const EN = {
  variants: 'Variants & Surface',
  standard: 'Standard',
  low: 'Low',
  outlined: 'Outlined',
  filled: 'Filled',
  container: 'List Container',
  row: 'Paper Item',
}

export default function PaperVariantsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.variants}</h3>
        <Space size={12}>
          <Paper
            elevation={2}
            width={72}
            height={60}
            inline
            className="items-center justify-center text-xs"
          >
            {t.standard}
          </Paper>
          <Paper
            elevation={2}
            surface="low"
            width={72}
            height={60}
            inline
            className="items-center justify-center text-xs"
          >
            {t.low}
          </Paper>
          <Paper
            variant="outlined"
            width={72}
            height={60}
            inline
            className="items-center justify-center text-xs"
          >
            {t.outlined}
          </Paper>
          <Paper
            variant="filled"
            width={72}
            height={60}
            inline
            className="items-center justify-center text-xs"
          >
            {t.filled}
          </Paper>
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.container}</h3>
        <Paper elevation={2} radius={8}>
          <Cell title={`${t.row} 1`} border />
          <Cell title={`${t.row} 2`} border />
          <Cell title={`${t.row} 3`} />
        </Paper>
      </section>
    </div>
  )
}
