import type { ReactNode } from 'react'
import { Rate } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

function HeartIcon(): ReactNode {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  )
}

export default function RateCustomDemo(): ReactNode {
  const t = useDemoLocale(
    {
      title: '自定义图标、尺寸与状态',
      custom: '自定义图标与间距',
      readonly: '只读',
      disabled: '禁用',
    },
    {
      title: 'Custom Icons, Size & States',
      custom: 'Custom icon & gap',
      readonly: 'Read-only',
      disabled: 'Disabled',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-on-surface-variant">{t.custom}</span>
          <Rate
            count={6}
            defaultValue={4}
            color="danger"
            emptyColor="#d0d0d0"
            gap={8}
            icon={<HeartIcon />}
            emptyIcon={<HeartIcon />}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-on-surface-variant">{t.readonly}</span>
          <Rate defaultValue={3.5} half readOnly size={20} />
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-on-surface-variant">{t.disabled}</span>
          <Rate defaultValue={2} disabled size={20} />
        </div>
      </div>
    </section>
  )
}
