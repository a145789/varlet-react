import type { ReactNode } from 'react'
import { Alert } from 'varlet-react'

export default function AlertColorsDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Semantic Colors</h3>
      <div className="flex flex-col gap-2.5">
        <Alert color="default" message="Default neutral alert message." />
        <Alert color="primary" message="Primary highlight alert message." />
        <Alert color="info" message="Informational update is available." />
        <Alert color="success" message="Settings saved successfully." />
        <Alert color="warning" message="Your session will expire in 5 minutes." />
        <Alert color="danger" message="Unable to connect to the server." />
      </div>
    </section>
  )
}
