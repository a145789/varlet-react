import { useState } from 'react'
import type { ReactNode } from 'react'
import { OtpInput, snackbar } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basicUsage: '基本使用',
  variant: '不同风格',
  complete: '完成事件',
  completeMessage: '输入完成：',
}

const EN = {
  basicUsage: 'Basic Usage',
  variant: 'Variants',
  complete: 'Complete Event',
  completeMessage: 'Completed: ',
}

export default function OtpInputBasicDemo(): ReactNode {
  const [code, setCode] = useState('')
  const [completeVal, setCompleteVal] = useState('')
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.basicUsage}</h3>
      <OtpInput length={6} value={code} onValueChange={setCode} aria-label={t.basicUsage} />

      <h3 className="demo-title">{t.variant}</h3>
      <div className="flex flex-col gap-4">
        <OtpInput length={6} variant="standard" aria-label="Standard" />
        <OtpInput length={6} variant="outlined" aria-label="Outlined" />
        <OtpInput length={6} variant="filled" aria-label="Filled" />
      </div>

      <h3 className="demo-title">{t.complete}</h3>
      <OtpInput
        length={6}
        value={completeVal}
        onValueChange={setCompleteVal}
        onComplete={(val) => snackbar.success(`${t.completeMessage}${val}`)}
        aria-label={t.complete}
      />
    </section>
  )
}
