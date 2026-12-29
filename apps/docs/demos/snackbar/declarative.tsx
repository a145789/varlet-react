import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Snackbar } from 'varlet-react'

export default function SnackbarDeclarativeDemo(): ReactNode {
  const [open, setOpen] = useState(false)

  return (
    <section className="demo-section">
      <h3 className="demo-title">Declarative Snackbar</h3>
      <div className="demo-row">
        <Button color="primary" onClick={() => setOpen(true)}>
          Show Snackbar
        </Button>
      </div>
      <Snackbar
        open={open}
        onOpenChange={setOpen}
        type="success"
        position="bottom"
        duration={3000}
        content="Profile updated successfully"
        action={
          <Button size="mini" variant="text" color="default" onClick={() => setOpen(false)}>
            Dismiss
          </Button>
        }
      />
    </section>
  )
}
