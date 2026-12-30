import type { ReactNode } from 'react'
import { Loading } from 'varlet-react'
import type { LoadingSize, LoadingType } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const LOADING_TYPES: readonly LoadingType[] = ['circle', 'cube', 'wave', 'rect', 'disappear']
const LOADING_SIZES: readonly LoadingSize[] = ['mini', 'small', 'normal', 'large']

const ZH = {
  title: '大小',
}

const EN = {
  title: 'Size',
}

export default function LoadingSizesDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-3 py-1">
        <div className="grid grid-cols-4 items-center justify-items-center gap-2 pb-1 text-[11px] text-on-surface-variant">
          {LOADING_SIZES.map((size) => (
            <span key={size}>{size}</span>
          ))}
        </div>
        {LOADING_TYPES.map((type) => (
          <div key={type} className="flex flex-col gap-1.5">
            <span className="text-[11px] leading-none text-on-surface-variant">{type}</span>
            <div className="grid grid-cols-4 items-center justify-items-center gap-2">
              {LOADING_SIZES.map((size) => (
                <Loading key={size} type={type} size={size} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
