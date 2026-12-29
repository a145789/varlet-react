import type { ReactNode } from 'react'
import { OtpInput } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function OtpInputStatesDemo(): ReactNode {
  const t = useDemoLocale(
    {
      title: '掩码、文本模式与校验状态',
      mask: '掩码显示',
      text: '文本模式（允许字母）',
      error: '验证码错误，请重试',
      disabled: '禁用状态',
    },
    {
      title: 'Mask, Text Mode & States',
      mask: 'Masked input',
      text: 'Text mode (alphanumeric)',
      error: 'Invalid verification code',
      disabled: 'Disabled',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-on-surface-variant">{t.mask}</span>
          <OtpInput length={4} mask defaultValue="1234" aria-label={t.mask} />
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-on-surface-variant">{t.text}</span>
          <OtpInput length={4} type="text" defaultValue="AB" aria-label={t.text} />
        </div>
        <OtpInput length={4} defaultValue="99" errorMessage={t.error} aria-label={t.error} />
        <OtpInput length={4} defaultValue="12" disabled hint={t.disabled} aria-label={t.disabled} />
      </div>
    </section>
  )
}
