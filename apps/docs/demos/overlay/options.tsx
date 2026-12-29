import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Overlay, Space } from 'varlet-react'

export default function OverlayOptionsDemo(): ReactNode {
  const [lockedOpen, setLockedOpen] = useState(false)
  const [highZOpen, setHighZOpen] = useState(false)

  return (
    <section className="demo-section">
      <h3 className="demo-title">Close, Scroll Lock &amp; zIndex</h3>
      <Space wrap size="small">
        <Button variant="outlined" color="primary" onClick={() => setLockedOpen(true)}>
          closeOnClick=false
        </Button>
        <Button variant="tonal" color="primary" onClick={() => setHighZOpen(true)}>
          zIndex=2000, lockScroll=false
        </Button>
      </Space>

      <Overlay open={lockedOpen} onOpenChange={setLockedOpen} closeOnClick={false}>
        <div className="w-72 rounded-2xl bg-surface-container-high p-5 text-on-surface var-elevation-3">
          <p className="m-0 text-sm text-on-surface-variant">
            Backdrop clicks are disabled. Use the button to close this overlay.
          </p>
          <div className="mt-4 flex justify-end">
            <Button color="primary" size="small" onClick={() => setLockedOpen(false)}>
              Dismiss
            </Button>
          </div>
        </div>
      </Overlay>

      <Overlay open={highZOpen} onOpenChange={setHighZOpen} zIndex={2000} lockScroll={false}>
        <div className="w-72 rounded-2xl bg-surface-container-high p-5 text-on-surface var-elevation-3">
          <p className="m-0 text-sm text-on-surface-variant">
            Rendered at <code>zIndex=2000</code> with background scrolling unlocked.
          </p>
          <div className="mt-4 flex justify-end">
            <Button variant="tonal" size="small" onClick={() => setHighZOpen(false)}>
              Close
            </Button>
          </div>
        </div>
      </Overlay>
    </section>
  )
}
