import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Space, Tooltip, snackbar } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  events: '注册事件',
  delay: '延迟 500ms',
  controlled: '受控状态',
}

const en = {
  events: 'Events',
  delay: 'Delay 500ms',
  controlled: 'Controlled',
}

export default function TooltipDelayAndControlledDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [open, setOpen] = useState(false)

  function handleOpenChange(nextOpen: boolean): void {
    setOpen(nextOpen)
    if (nextOpen) {
      snackbar.info('open')
    } else {
      snackbar.warning('close')
    }
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.events}</h3>
      <Space wrap size="small">
        <Tooltip content="Tooltip" delay={500}>
          <Button variant="tonal" color="primary">
            {t.delay}
          </Button>
        </Tooltip>

        <Tooltip content="Tooltip" open={open} onOpenChange={handleOpenChange}>
          <Button color="primary" onClick={() => handleOpenChange(!open)}>
            {t.controlled}
          </Button>
        </Tooltip>
      </Space>
    </section>
  )
}
