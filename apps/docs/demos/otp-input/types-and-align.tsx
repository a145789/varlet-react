import { useState } from 'react'
import type { ReactNode } from 'react'
import { OtpInput } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  type: '类型',
  align: '对齐方式',
  sizes: '尺寸',
  start: '左对齐',
  center: '居中对齐',
  end: '右对齐',
}

const EN = {
  type: 'Type',
  align: 'Alignment',
  sizes: 'Sizes',
  start: 'Start',
  center: 'Center',
  end: 'End',
}

export default function OtpInputTypesAndAlignDemo(): ReactNode {
  const [digit, setDigit] = useState('')
  const [text, setText] = useState('')
  const [alpha, setAlpha] = useState('')
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.type}</h3>
      <div className="flex flex-col gap-4">
        <OtpInput
          length={6}
          type="digit"
          value={digit}
          onValueChange={setDigit}
          aria-label="Digit"
        />
        <OtpInput length={6} type="text" value={text} onValueChange={setText} aria-label="Text" />
        <OtpInput
          length={6}
          type="alphanumeric"
          value={alpha}
          onValueChange={setAlpha}
          aria-label="Alphanumeric"
        />
      </div>

      <h3 className="demo-title">{t.align}</h3>
      <div className="flex flex-col gap-4">
        <OtpInput length={4} align="start" defaultValue="12" hint={t.start} aria-label={t.start} />
        <OtpInput
          length={4}
          align="center"
          defaultValue="34"
          hint={t.center}
          aria-label={t.center}
        />
        <OtpInput length={4} align="end" defaultValue="56" hint={t.end} aria-label={t.end} />
      </div>

      <h3 className="demo-title">{t.sizes}</h3>
      <div className="flex flex-col gap-4">
        <OtpInput length={4} size="small" defaultValue="1234" aria-label="Small" />
        <OtpInput length={4} size="normal" defaultValue="1234" aria-label="Normal" />
        <OtpInput length={4} size="large" defaultValue="1234" aria-label="Large" />
      </div>
    </section>
  )
}
