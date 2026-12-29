import type { ReactNode } from 'react'
import { Button, snackbar } from 'varlet-react'

export default function SnackbarTypesDemo(): ReactNode {
  function openLoading(): void {
    const handle = snackbar.loading('Uploading files...')
    window.setTimeout(() => {
      handle.close()
    }, 2000)
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">Types</h3>
      <div className="demo-row">
        <Button color="info" onClick={() => snackbar.info('New update available')}>
          Info
        </Button>
        <Button color="success" onClick={() => snackbar.success('Changes published')}>
          Success
        </Button>
        <Button color="warning" onClick={() => snackbar.warning('Storage almost full')}>
          Warning
        </Button>
        <Button color="danger" onClick={() => snackbar.danger('Request failed')}>
          Danger
        </Button>
        <Button variant="tonal" color="primary" onClick={openLoading}>
          Loading
        </Button>
      </div>
    </section>
  )
}
