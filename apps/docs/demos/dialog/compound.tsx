import type { ReactNode } from 'react'
import { Button, Dialog } from 'varlet-react'

export default function DialogCompoundDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Compound API</h3>
      <Dialog.Root>
        <Dialog.Trigger
          render={
            <Button variant="outlined" color="primary">
              Open Compound
            </Button>
          }
        />
        <Dialog.Portal>
          <Dialog.Backdrop />
          <Dialog.Popup className="p-6">
            <Dialog.Title className="text-lg font-medium text-on-surface">
              Custom Layout
            </Dialog.Title>
            <Dialog.Description className="mt-2 text-sm text-on-surface-variant">
              Compose Dialog.Root, Trigger, Portal, Backdrop, Popup, Title, Description, and Close
              for complete control.
            </Dialog.Description>
            <div className="mt-5 flex justify-end gap-2">
              <Dialog.Close
                render={
                  <Button variant="text" color="primary">
                    Close
                  </Button>
                }
              />
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  )
}
