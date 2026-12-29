import type { ReactNode } from 'react'
import { Button, snackbar } from 'varlet-react'

export default function SnackbarPositionsDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Positions</h3>
      <div className="demo-row">
        <Button
          variant="tonal"
          color="primary"
          onClick={() => snackbar.open({ content: 'Top position', position: 'top' })}
        >
          Top
        </Button>
        <Button
          variant="tonal"
          color="primary"
          onClick={() => snackbar.open({ content: 'Center position', position: 'center' })}
        >
          Center
        </Button>
        <Button
          variant="tonal"
          color="primary"
          onClick={() => snackbar.open({ content: 'Bottom position', position: 'bottom' })}
        >
          Bottom
        </Button>
      </div>
    </section>
  )
}
