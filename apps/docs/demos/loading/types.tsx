import type { ReactNode } from 'react'
import { Loading } from 'varlet-react'
import type { LoadingType } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const LOADING_TYPES: readonly LoadingType[] = ['circle', 'cube', 'wave', 'rect', 'disappear']

const ZH = {
  title: '类型',
  aliasNote: "提示：'dots' 为 'disappear' 的兼容别名。",
}

const EN = {
  title: 'Type',
  aliasNote: "Note: 'dots' is supported as an alias of 'disappear'.",
}

export default function LoadingTypesDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="grid grid-cols-5 items-end justify-items-center gap-1 py-2">
        {LOADING_TYPES.map((type) => (
          <div key={type} className="flex min-w-0 flex-col items-center gap-2">
            <Loading type={type} />
            <span className="max-w-full truncate text-[11px] leading-tight text-on-surface-variant">
              {type}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs text-on-surface-variant">{t.aliasNote}</p>
    </section>
  )
}
