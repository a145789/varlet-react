import { useState } from 'react'
import type { ReactNode } from 'react'
import { OtpInput } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  readonlyAndDisabled: '只读与禁用',
  mask: '掩码显示',
  validation: '字段校验',
  errorMessage: '验证码长度必须为 6',
}

const EN = {
  readonlyAndDisabled: 'Readonly / Disabled',
  mask: 'Masked Display',
  validation: 'Validation',
  errorMessage: 'OTP length must be 6',
}

export default function OtpInputStatesDemo(): ReactNode {
  const [val, setVal] = useState('12')
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.readonlyAndDisabled}</h3>
      <div className="flex flex-col gap-4">
        <OtpInput length={6} defaultValue="123456" readOnly aria-label="Readonly" />
        <OtpInput length={6} defaultValue="123456" disabled aria-label="Disabled" />
      </div>

      <h3 className="demo-title">{t.mask}</h3>
      <OtpInput length={6} mask defaultValue="1234" aria-label={t.mask} />

      <h3 className="demo-title">{t.validation}</h3>
      <OtpInput
        length={6}
        variant="filled"
        value={val}
        onValueChange={setVal}
        errorMessage={val.length > 0 && val.length < 6 ? t.errorMessage : undefined}
        aria-label={t.validation}
      />
    </section>
  )
}
