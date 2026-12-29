import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Space, Tooltip, snackbar } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '延迟、受控与事件',
  delayBtn: '延迟 500ms',
  delayTip: '延迟 500ms 显示',
  controlledBtn: '受控目标',
  controlledTip: '受控提示内容',
  show: '显示提示',
  hide: '隐藏提示',
  openedMsg: 'Tooltip 已显示',
  closedMsg: 'Tooltip 已隐藏',
}

const en = {
  sectionTitle: 'Delay, Controlled & Events',
  delayBtn: 'Delay 500ms',
  delayTip: 'Opens after 500ms',
  controlledBtn: 'Controlled Target',
  controlledTip: 'Controlled tooltip',
  show: 'Show',
  hide: 'Hide',
  openedMsg: 'Tooltip opened',
  closedMsg: 'Tooltip closed',
}

export default function TooltipDelayAndControlledDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [open, setOpen] = useState(false)

  function handleOpenChange(nextOpen: boolean): void {
    setOpen(nextOpen)
    if (nextOpen) {
      snackbar.info(t.openedMsg)
    } else {
      snackbar.warning(t.closedMsg)
    }
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Space wrap size="small">
        <Tooltip content={t.delayTip} delay={500}>
          <Button variant="tonal" color="primary">
            {t.delayBtn}
          </Button>
        </Tooltip>

        <Tooltip content={t.controlledTip} open={open} onOpenChange={handleOpenChange}>
          <Button variant="outlined" color="primary">
            {t.controlledBtn}
          </Button>
        </Tooltip>

        <Button color="primary" onClick={() => handleOpenChange(!open)}>
          {open ? t.hide : t.show}
        </Button>
      </Space>
    </section>
  )
}
