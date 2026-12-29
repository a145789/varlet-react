import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Dialog } from 'varlet-react'
import type { DialogAction } from 'varlet-react'

export default function DialogBeforeCloseDemo(): ReactNode {
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState<string>('Idle')

  function handleBeforeClose(action: DialogAction, done: () => void): void {
    if (action !== 'confirm') {
      setStatus(`Closed via ${action}`)
      done()
      return
    }
    setStatus('Saving...')
    window.setTimeout(() => {
      setStatus('Saved and closed')
      done()
    }, 1000)
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">Async onBeforeClose</h3>
      <div className="demo-row">
        <Button color="primary" onClick={() => setOpen(true)}>
          Async Close
        </Button>
      </div>
      <p className="demo-status">{status}</p>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Submit Changes"
        message="Clicking Confirm waits 1 second before closing."
        onBeforeClose={handleBeforeClose}
      />
    </section>
  )
}
