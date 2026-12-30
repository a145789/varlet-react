import { useState } from 'react'
import type { ReactNode } from 'react'
import { OtpInput } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function OtpInputTypesAndAlignDemo(): ReactNode {
  const [digit, setDigit] = useState('')
  const [alpha, setAlpha] = useState('')
  const [text, setText] = useState('')
  const t = useDemoLocale(
    {
      types: '输入类型（type）',
      digit: '纯数字（digit）',
      alphanumeric: '字母数字（alphanumeric）',
      text: '任意文本（text）',
      align: '对齐方式（align）',
      start: '左对齐（start）',
      center: '居中对齐（center）',
      end: '右对齐（end）',
      sizes: '尺寸预设（size）',
      readonly: '只读状态（readOnly）',
    },
    {
      types: 'Input Types',
      digit: 'Digits only (digit)',
      alphanumeric: 'Alphanumeric (alphanumeric)',
      text: 'Any text (text)',
      align: 'Alignment (align)',
      start: 'Start',
      center: 'Center',
      end: 'End',
      sizes: 'Sizes',
      readonly: 'ReadOnly',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.types}</h3>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-on-surface-variant">{t.digit}</span>
          <OtpInput
            length={4}
            type="digit"
            value={digit}
            onValueChange={setDigit}
            aria-label={t.digit}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-on-surface-variant">{t.alphanumeric}</span>
          <OtpInput
            length={4}
            type="alphanumeric"
            value={alpha}
            onValueChange={setAlpha}
            aria-label={t.alphanumeric}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-on-surface-variant">{t.text}</span>
          <OtpInput
            length={4}
            type="text"
            value={text}
            onValueChange={setText}
            aria-label={t.text}
          />
        </div>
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
        <OtpInput length={4} size="small" defaultValue="1234" aria-label="Small OTP" />
        <OtpInput length={4} size="normal" defaultValue="1234" aria-label="Normal OTP" />
        <OtpInput length={4} size="large" defaultValue="1234" aria-label="Large OTP" />
      </div>

      <h3 className="demo-title">{t.readonly}</h3>
      <OtpInput length={6} defaultValue="123456" readOnly aria-label={t.readonly} />
    </section>
  )
}
