import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, dialog } from 'varlet-react'

export default function DialogImperativeDemo(): ReactNode {
  const [result, setResult] = useState<string>('Waiting for action')

  async function openConfirm(): Promise<void> {
    const action = await dialog.open({
      title: 'Delete Draft?',
      message: 'This action cannot be undone.',
      confirmButtonText: 'Delete',
      cancelButtonText: 'Keep',
      confirmButtonProps: { color: 'danger' },
    })
    setResult(`Resolved action: ${action}`)
  }

  async function openQuick(): Promise<void> {
    const action = await dialog.open('Quick string message dialog')
    setResult(`Resolved action: ${action}`)
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">Imperative API</h3>
      <div className="demo-row">
        <Button color="primary" onClick={openConfirm}>
          Open Options
        </Button>
        <Button variant="tonal" color="primary" onClick={openQuick}>
          Quick Message
        </Button>
      </div>
      <p className="demo-status">{result}</p>
    </section>
  )
}
