import type { ReactNode } from 'react'
import { Cell, Paper } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  outlined: '外边框',
  filled: '填充',
  slot: '使用插槽',
  paper: '纸张',
  surfaceLow: '弱背景色',
  surfaceLowTip: 'surface="low" 可以弱化背景色，目前只作用在 MD3 暗色主题。',
}

const EN = {
  outlined: 'Outlined',
  filled: 'Filled',
  slot: 'Use Slot',
  paper: 'Paper',
  surfaceLow: 'Subtle Background',
  surfaceLowTip:
    'surface="low" softens the background color. It currently only takes effect in the MD3 dark theme.',
}

export default function PaperVariantsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.outlined}</h3>
        <Paper variant="outlined" width={88} height={88} />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.filled}</h3>
        <Paper variant="filled" width={88} height={88} />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.slot}</h3>
        <Paper elevation={2}>
          <Cell>{t.paper}</Cell>
          <Cell>{t.paper}</Cell>
          <Cell>{t.paper}</Cell>
        </Paper>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.surfaceLow}</h3>
        <p className="m-0 text-sm text-on-surface-variant">{t.surfaceLowTip}</p>
        <Paper surface="low" elevation={2} width={88} height={88} />
      </section>
    </div>
  )
}
