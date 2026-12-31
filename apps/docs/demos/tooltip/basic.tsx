import type { ReactNode } from 'react'
import { Button, Icon, Tooltip } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  basicUsage: '基本使用',
  contentSlot: '内容插槽',
  disabled: '禁用提示',
}

const en = {
  basicUsage: 'Basic Usage',
  contentSlot: 'Content Slot',
  disabled: 'Disabled',
}

export default function TooltipBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)

  return (
    <div className="flex flex-col gap-4">
      <section className="demo-section">
        <h3 className="demo-title">{t.basicUsage}</h3>
        <div>
          <Tooltip content="Tooltip">
            <Button color="primary">{t.basicUsage}</Button>
          </Tooltip>
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.contentSlot}</h3>
        <div>
          <Tooltip content={<Icon name="star" size={16} />}>
            <Button color="primary">{t.contentSlot}</Button>
          </Tooltip>
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.disabled}</h3>
        <div>
          <Tooltip content="Tooltip" disabled>
            <Button color="primary">{t.disabled}</Button>
          </Tooltip>
        </div>
      </section>
    </div>
  )
}
