import type { ReactNode } from 'react'
import { Alert, Button, Icon } from 'varlet-react'

export default function AlertIconsAndActionsDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Icons &amp; Actions</h3>
      <div className="flex flex-col gap-3">
        <Alert
          color="info"
          icon={<Icon name="bell-outline" size={20} />}
          title="Custom Icon"
          message="Pass any ReactNode to replace the default SVG icon."
        />
        <Alert
          color="success"
          icon={false}
          title="Without Icon"
          message="Set icon to false to hide the leading icon slot."
        />
        <Alert
          color="warning"
          title="Update Ready"
          message="Restart the app to apply the latest changes."
          action={
            <Button size="mini" variant="text" color="warning">
              Update
            </Button>
          }
        />
      </div>
    </section>
  )
}
