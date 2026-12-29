import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Tooltip } from 'varlet-react'

export default function TooltipDelayAndControlledDemo(): ReactNode {
  const [open, setOpen] = useState(false)

  return (
    <section className="demo-section">
      <h3 className="demo-title">Delay &amp; Controlled</h3>
      <div className="demo-row">
        <Tooltip content="Appears immediately" delay={0}>
          <Button variant="tonal" size="small">
            Delay 0ms
          </Button>
        </Tooltip>
        <Tooltip content="Appears after 600ms" delay={600}>
          <Button variant="tonal" size="small">
            Delay 600ms
          </Button>
        </Tooltip>
        <Tooltip content="Controlled tooltip" open={open} onOpenChange={setOpen} color="primary">
          <Button variant="outlined" color="primary" size="small" onClick={() => setOpen(!open)}>
            {open ? 'Hide' : 'Show'}
          </Button>
        </Tooltip>
      </div>
      <p className="demo-status">Controlled open: {String(open)}</p>
    </section>
  )
}
