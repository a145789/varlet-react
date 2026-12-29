import type { ReactNode } from 'react'
import { Signature } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function SignatureCustomDemo(): ReactNode {
  const t = useDemoLocale(
    {
      title: '自定义画笔与禁用状态',
      styled: '蓝色粗线条 + 浅色背景',
      disabled: '禁用状态',
    },
    {
      title: 'Custom Stroke & Disabled',
      styled: 'Blue stroke with custom background',
      disabled: 'Disabled',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-on-surface-variant">{t.styled}</span>
          <Signature strokeColor="#3a7afe" lineWidth={4} backgroundColor="#f3f6ff" height={140} />
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-on-surface-variant">{t.disabled}</span>
          <Signature disabled height={120} />
        </div>
      </div>
    </section>
  )
}
