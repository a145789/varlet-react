import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Fab, Icon } from 'varlet-react'

export default function FabBasicDemo(): ReactNode {
  const [open, setOpen] = useState(false)
  const [lastAction, setLastAction] = useState('None')

  return (
    <section className="demo-section">
      <h3 className="demo-title">Basic &amp; Controlled Fab</h3>
      <div className="relative h-56 w-full rounded-xl border border-outline/20 bg-surface-container-low p-4">
        <p className="demo-status">
          Open: {String(open)} · Last action: {lastAction}
        </p>
        <Fab
          fixed={false}
          className="absolute bottom-4 left-4"
          onClick={() => setLastAction('Standalone click')}
        />
        <Fab fixed={false} className="absolute bottom-4 right-4" open={open} onOpenChange={setOpen}>
          <Button
            shape="round"
            color="info"
            size="small"
            aria-label="Share"
            onClick={() => {
              setLastAction('Share')
              setOpen(false)
            }}
          >
            <Icon name="share-outline" size={18} />
          </Button>
          <Button
            shape="round"
            color="success"
            size="small"
            aria-label="Copy"
            onClick={() => {
              setLastAction('Copy')
              setOpen(false)
            }}
          >
            <Icon name="content-copy" size={18} />
          </Button>
          <Button
            shape="round"
            color="danger"
            size="small"
            aria-label="Delete"
            onClick={() => {
              setLastAction('Delete')
              setOpen(false)
            }}
          >
            <Icon name="trash-can-outline" size={18} />
          </Button>
        </Fab>
      </div>
    </section>
  )
}
