import type { ReactNode } from 'react'
import { Alert } from 'varlet-react'

export default function AlertVariantsDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Variants</h3>
      <div className="flex flex-col gap-3">
        <Alert
          variant="filled"
          color="primary"
          title="Filled"
          message="High-emphasis banner for important notices."
        />
        <Alert
          variant="tonal"
          color="primary"
          title="Tonal"
          message="Balanced default style using MD3 container tokens."
        />
        <Alert
          variant="outlined"
          color="primary"
          title="Outlined"
          message="Subtle framed notice for inline contextual feedback."
        />
      </div>
    </section>
  )
}
