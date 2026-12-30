import type { ReactNode } from 'react'
import { Loading, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const COLORED_TYPES = [
  { type: 'circle', color: 'var(--color-info)', label: 'circle' },
  { type: 'cube', color: 'var(--color-success)', label: 'cube' },
  { type: 'wave', color: 'var(--color-warning)', label: 'wave' },
  { type: 'rect', color: 'var(--color-danger)', label: 'rect' },
  { type: 'disappear', color: 'var(--color-text-disabled)', label: 'disappear' },
] as const

const ZH = {
  title: '颜色',
  semantic: '语义调色板',
}

const EN = {
  title: 'Color',
  semantic: 'Semantic Palette',
}

export default function LoadingColorsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.title}</h3>
        <div className="grid grid-cols-5 items-end justify-items-center gap-1 py-2">
          {COLORED_TYPES.map((item) => (
            <div key={item.type} className="flex min-w-0 flex-col items-center gap-2">
              <Loading type={item.type} color={item.color} />
              <span className="max-w-full truncate text-[11px] leading-tight text-on-surface-variant">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.semantic}</h3>
        <Space align="center" justify="space-between" className="w-full py-2">
          <Loading color="default" />
          <Loading color="primary" />
          <Loading color="info" />
          <Loading color="success" />
          <Loading color="warning" />
          <Loading color="danger" />
        </Space>
      </section>
    </div>
  )
}
