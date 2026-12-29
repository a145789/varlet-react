import { useState } from 'react'
import type { ReactNode } from 'react'
import { ActionSheet, Button, Icon } from 'varlet-react'
import type { ActionSheetAction } from 'varlet-react'

const ACTIONS: readonly ActionSheetAction[] = [
  { name: 'Share', key: 'share', icon: <Icon name="share-outline" size={20} /> },
  { name: 'Copy Link', key: 'copy', icon: <Icon name="content-copy" size={20} /> },
  {
    name: 'Archive (Disabled)',
    key: 'archive',
    icon: <Icon name="bookmark-outline" size={20} />,
    disabled: true,
  },
  {
    name: 'Delete',
    key: 'delete',
    icon: <Icon name="trash-can-outline" size={20} />,
    color: 'var(--color-danger)',
  },
]

export default function ActionSheetIconsAndStatesDemo(): ReactNode {
  const [open, setOpen] = useState(false)
  const [lastAction, setLastAction] = useState<string>('None')

  return (
    <section className="demo-section">
      <h3 className="demo-title">Icons, Colors &amp; Disabled</h3>
      <div className="demo-row">
        <Button variant="tonal" color="primary" onClick={() => setOpen(true)}>
          More Options
        </Button>
      </div>
      <p className="demo-status">Last action: {lastAction}</p>
      <ActionSheet
        open={open}
        onOpenChange={setOpen}
        title="Manage Item"
        actions={ACTIONS}
        cancelButtonText="Dismiss"
        closeOnClickAction={false}
        onSelect={(action) => {
          setLastAction(String(action.key ?? action.name))
          if (action.key === 'delete') {
            setOpen(false)
          }
        }}
      />
    </section>
  )
}
