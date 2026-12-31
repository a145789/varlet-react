import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Signature, Space } from '@clencat/varlet-react'
import type { SignatureRef } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basicUsage: '基本使用',
  confirm: '确认',
  reset: '重置',
}

const EN = {
  basicUsage: 'Basic Usage',
  confirm: 'Confirm',
  reset: 'Reset',
}

export default function SignatureBasicDemo(): ReactNode {
  const signatureRef = useRef<SignatureRef | null>(null)
  const [signature, setSignature] = useState('')
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.basicUsage}</h3>
      <Signature ref={signatureRef} onConfirm={setSignature} onReset={() => setSignature('')} />
      <Space className="mt-2.5">
        <Button color="primary" onClick={() => signatureRef.current?.confirm()}>
          {t.confirm}
        </Button>
        <Button color="primary" onClick={() => signatureRef.current?.reset()}>
          {t.reset}
        </Button>
      </Space>
      {signature ? (
        <img src={signature} alt="Signature preview" className="mt-2.5 max-w-full" />
      ) : null}
    </section>
  )
}
