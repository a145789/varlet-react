import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Dialog } from 'varlet-react'

export default function DialogBasicDemo(): ReactNode {
  const [open, setOpen] = useState(false)

  return (
    <section className="demo-section">
      <h3 className="demo-title">Declarative Dialog</h3>
      <div className="demo-row">
        <Button color="primary" onClick={() => setOpen(true)}>
          Open Dialog
        </Button>
      </div>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Material Design 3"
        message="This dialog uses flat props with automatic MD3 theming and locale defaults."
        showCloseButton
      />
    </section>
  )
}
