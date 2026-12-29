import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Popup } from 'varlet-react'

export default function PopupOverlayDemo(): ReactNode {
  const [noOverlayOpen, setNoOverlayOpen] = useState(false)
  const [lockedOpen, setLockedOpen] = useState(false)

  return (
    <section className="demo-section">
      <h3 className="demo-title">Overlay Behavior</h3>
      <div className="demo-row">
        <Button variant="outlined" color="primary" onClick={() => setNoOverlayOpen(true)}>
          Without Overlay
        </Button>
        <Button variant="outlined" color="warning" onClick={() => setLockedOpen(true)}>
          Disable Click Close
        </Button>
      </div>
      <Popup open={noOverlayOpen} onOpenChange={setNoOverlayOpen} position="bottom" overlay={false}>
        <div className="flex flex-col gap-3 p-5">
          <p className="m-0 text-sm text-on-surface">No backdrop overlay rendered behind me.</p>
          <Button variant="filled" color="primary" block onClick={() => setNoOverlayOpen(false)}>
            Dismiss
          </Button>
        </div>
      </Popup>
      <Popup
        open={lockedOpen}
        onOpenChange={setLockedOpen}
        position="center"
        closeOnClickOverlay={false}
        closeOnEscape={false}
      >
        <div className="flex flex-col gap-3 p-6">
          <p className="m-0 text-sm text-on-surface">
            Backdrop click and Escape are disabled. Use the button below to close.
          </p>
          <div className="flex justify-end">
            <Button variant="text" color="primary" onClick={() => setLockedOpen(false)}>
              Got it
            </Button>
          </div>
        </div>
      </Popup>
    </section>
  )
}
