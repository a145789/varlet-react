import type { ReactNode } from 'react'
import { Button, Fab, Icon } from 'varlet-react'

export default function FabTriggerAndIconsDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Hover Trigger, Custom Icons &amp; Disabled</h3>
      <div className="relative h-52 w-full rounded-xl border border-outline/20 bg-surface-container-low p-4">
        <p className="demo-status">Hover the left FAB; right FAB is disabled.</p>
        <Fab
          fixed={false}
          className="absolute bottom-4 left-4"
          trigger="hover"
          color="success"
          inactiveIcon={<Icon name="menu" size={22} />}
          activeIcon={<Icon name="window-close" size={22} />}
        >
          <Button shape="round" color="info" size="small" aria-label="Mail">
            <Icon name="email-outline" size={18} />
          </Button>
          <Button shape="round" color="primary" size="small" aria-label="Chat">
            <Icon name="chat-processing-outline" size={18} />
          </Button>
        </Fab>
        <Fab fixed={false} className="absolute bottom-4 right-4" disabled />
      </div>
    </section>
  )
}
