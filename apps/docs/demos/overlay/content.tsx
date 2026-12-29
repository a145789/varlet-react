import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Overlay } from 'varlet-react'

export default function OverlayContentDemo(): ReactNode {
  const [open, setOpen] = useState(false)

  return (
    <section className="demo-section">
      <h3 className="demo-title">Embedded Content</h3>
      <div className="demo-row">
        <Button color="primary" onClick={() => setOpen(true)}>
          Open With Content
        </Button>
      </div>
      <Overlay open={open} onOpenChange={setOpen}>
        <div className="w-72 rounded-3xl bg-surface-container-high p-6 text-on-surface var-elevation-3">
          <h4 className="m-0 text-base font-semibold">Protected Content</h4>
          <p className="mt-2 text-sm text-on-surface-variant">
            Clicking inside this card stops propagation and keeps the overlay open. Click outside or
            use the button below to dismiss.
          </p>
          <div className="mt-4 flex justify-end">
            <Button variant="tonal" color="primary" size="small" onClick={() => setOpen(false)}>
              Close
            </Button>
          </div>
        </div>
      </Overlay>
    </section>
  )
}
