import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Signature } from 'varlet-react'
import type { SignatureRef } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function SignatureBasicDemo(): ReactNode {
  const signatureRef = useRef<SignatureRef | null>(null)
  const [dataUrl, setDataUrl] = useState('')
  const t = useDemoLocale(
    {
      title: '基础签名板',
      confirm: '确认导出',
      reset: '重置',
      preview: '导出预览',
      empty: '请先在上方区域绘制签名',
    },
    {
      title: 'Basic Signature Pad',
      confirm: 'Confirm',
      reset: 'Reset',
      preview: 'Export Preview',
      empty: 'Draw your signature above first',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-3">
        <Signature
          ref={signatureRef}
          height={180}
          onConfirm={(url) => setDataUrl(url)}
          onReset={() => setDataUrl('')}
        />
        <div className="flex gap-2">
          <Button variant="filled" color="primary" onClick={() => signatureRef.current?.confirm()}>
            {t.confirm}
          </Button>
          <Button variant="outlined" onClick={() => signatureRef.current?.reset()}>
            {t.reset}
          </Button>
        </div>
        {dataUrl ? (
          <img
            src={dataUrl}
            alt={t.preview}
            className="max-h-28 w-full rounded-lg border border-outline/40 bg-surface-container-low object-contain"
          />
        ) : (
          <p className="demo-status">{t.empty}</p>
        )}
      </div>
    </section>
  )
}
