import { useState } from 'react'
import type { ReactNode } from 'react'
import { ActionSheet, Button } from 'varlet-react'
import type { ActionSheetAction } from 'varlet-react'

const ACTIONS: readonly ActionSheetAction[] = [
  { name: 'Edit Profile', key: 'edit' },
  { name: 'Share Link', key: 'share' },
  { name: 'Download Copy', key: 'download' },
]

export default function ActionSheetBasicDemo(): ReactNode {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<string>('None')

  return (
    <section className="demo-section">
      <h3 className="demo-title">Basic ActionSheet</h3>
      <div className="demo-row">
        <Button color="primary" onClick={() => setOpen(true)}>
          Open ActionSheet
        </Button>
      </div>
      <p className="demo-status">Selected: {selected}</p>
      <ActionSheet
        open={open}
        onOpenChange={setOpen}
        title="Choose an action"
        actions={ACTIONS}
        onSelect={(action) => setSelected(String(action.key ?? action.name))}
      />
    </section>
  )
}
