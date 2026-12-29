import { useState } from 'react'
import type { ReactNode } from 'react'
import { ShimmerText, Space, Switch } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '速度控制与禁用状态',
  fast: '快速流光 (0.9s)',
  slow: '舒缓流光 (4s)',
  disableLabel: '禁用动画',
  status: '流光动画已就绪',
}

const EN = {
  title: 'Duration & Disabled',
  fast: 'Fast Shimmer (0.9s)',
  slow: 'Slow Shimmer (4s)',
  disableLabel: 'Disable Animation',
  status: 'Shimmer animation ready',
}

export default function ShimmerTextControlsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [disabled, setDisabled] = useState(false)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Space direction="column" size={12}>
        <ShimmerText color="primary" duration={0.9} className="text-base font-medium">
          {t.fast}
        </ShimmerText>
        <ShimmerText color="info" duration={4} className="text-base font-medium">
          {t.slow}
        </ShimmerText>
        <div className="flex items-center justify-between pt-2 text-sm text-on-surface-variant">
          <span>{t.disableLabel}</span>
          <Switch checked={disabled} onCheckedChange={setDisabled} />
        </div>
        <ShimmerText color="success" disabled={disabled} className="text-base font-medium">
          {t.status}
        </ShimmerText>
      </Space>
    </section>
  )
}
