import type { ReactNode } from 'react'
import { Button, Icon, Space, Tooltip } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '复合组件模式',
  btnA: '共享延迟 A',
  tipA: '使用 Tooltip.Provider 共享延迟',
  btnB: '信息提示 B',
  tipB: '自定义 Popup 色彩与箭头',
}

const en = {
  sectionTitle: 'Compound API',
  btnA: 'Shared Delay A',
  tipA: 'Shared delay via Tooltip.Provider',
  btnB: 'Info Tip B',
  tipB: 'Custom Popup color and arrow',
}

export default function TooltipCompoundDemo(): ReactNode {
  const t = useDemoLocale(zh, en)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Tooltip.Provider delay={150}>
        <Space wrap size="small">
          <Tooltip.Root>
            <Tooltip.Trigger
              render={
                <Button variant="tonal" color="primary">
                  {t.btnA}
                </Button>
              }
            />
            <Tooltip.Portal>
              <Tooltip.Positioner side="top">
                <Tooltip.Popup>
                  <Tooltip.Arrow />
                  {t.tipA}
                </Tooltip.Popup>
              </Tooltip.Positioner>
            </Tooltip.Portal>
          </Tooltip.Root>

          <Tooltip.Root>
            <Tooltip.Trigger
              render={
                <Button variant="outlined" color="info">
                  <Icon name="information-outline" size={18} />
                  {t.btnB}
                </Button>
              }
            />
            <Tooltip.Portal>
              <Tooltip.Positioner side="bottom">
                <Tooltip.Popup color="info">
                  <Tooltip.Arrow />
                  {t.tipB}
                </Tooltip.Popup>
              </Tooltip.Positioner>
            </Tooltip.Portal>
          </Tooltip.Root>
        </Space>
      </Tooltip.Provider>
    </section>
  )
}
