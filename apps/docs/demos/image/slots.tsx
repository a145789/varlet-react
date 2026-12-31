import type { ReactNode } from 'react'
import { Image } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const BROKEN_SRC = 'data:image/png;base64,invalid'

export default function ImageSlotsDemo(): ReactNode {
  const t = useDemoLocale({ title: '加载失败插槽' }, { title: 'Load Failure Slot' })

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Image
        src={BROKEN_SRC}
        alt="broken"
        width={88}
        height={88}
        errorSlot={
          <svg viewBox="0 0 24 24" className="h-full w-full text-on-surface-variant">
            <path
              fill="currentColor"
              d="M21,5V11.59L18,8.58L14,12.59L10,8.59L6,12.59L3,9.58V5A2,2 0 0,1 5,3H19A2,2 0 0,1 21,5M18,11.42L21,14.43V19A2,2 0 0,1 19,21H5A2,2 0 0,1 3,19V12.42L6,15.41L10,11.41L14,15.41"
            />
          </svg>
        }
      />
    </section>
  )
}
