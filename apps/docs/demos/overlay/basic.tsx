import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Overlay } from 'varlet-react'

export default function OverlayBasicDemo(): ReactNode {
  const [open, setOpen] = useState(false)

  return (
    <section className="demo-section">
      <h3 className="demo-title">Basic Overlay</h3>
      <div className="demo-row">
        <Button color="primary" onClick={() => setOpen(true)}>
          Show Overlay
        </Button>
      </div>
      <Overlay open={open} onOpenChange={setOpen} />
      <p className="demo-status">Click anywhere on the dimmed backdrop to close it.</p>
    </section>
  )
}
