import type { ReactNode } from 'react'
import { useState } from 'react'
import { Alert, Button } from 'varlet-react'

export default function AlertClosableDemo(): ReactNode {
  const [closed, setClosed] = useState(false)
  const [alertKey, setAlertKey] = useState(0)

  return (
    <section className="demo-section">
      <h3 className="demo-title">Closable</h3>
      <Alert
        key={alertKey}
        color="danger"
        title="Action Required"
        message="Click the close button to dismiss this alert."
        closable
        onClose={() => setClosed(true)}
      />
      {closed && (
        <Button
          size="small"
          variant="outlined"
          color="primary"
          onClick={() => {
            setClosed(false)
            setAlertKey((prev) => prev + 1)
          }}
        >
          Restore Alert
        </Button>
      )}
    </section>
  )
}
