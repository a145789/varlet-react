import { useState } from 'react'
import type { ReactNode } from 'react'
import { ShimmerText, Space, Switch } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '速度与禁用',
  generating: '内容生成中',
  disableLabel: '禁用',
}

const EN = {
  title: 'Duration & Disabled',
  generating: 'Generating content',
  disableLabel: 'Disabled',
}

export default function ShimmerTextControlsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [disabled, setDisabled] = useState(false)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Space direction="column" size={12}>
        <ShimmerText color="primary" duration={0.9} className="text-base font-medium">
          {t.generating}
        </ShimmerText>
        <div className="flex items-center gap-3 text-sm text-on-surface-variant">
          <Switch checked={disabled} onCheckedChange={setDisabled} />
          <span>{t.disableLabel}</span>
        </div>
        <ShimmerText color="success" disabled={disabled} className="text-base font-medium">
          {t.generating}
        </ShimmerText>
      </Space>
    </section>
  )
}
