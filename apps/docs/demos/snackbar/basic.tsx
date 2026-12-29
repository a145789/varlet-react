import type { ReactNode } from 'react'
import { Button, snackbar } from 'varlet-react'

export default function SnackbarBasicDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Imperative API</h3>
      <div className="demo-row">
        <Button color="primary" onClick={() => snackbar.open('Draft saved to cloud')}>
          Basic Toast
        </Button>
        <Button
          variant="tonal"
          color="primary"
          onClick={() =>
            snackbar.open({
              content: 'Archived 1 item',
              vertical: true,
              action: (
                <Button size="mini" variant="text" color="primary" onClick={() => snackbar.clear()}>
                  Undo
                </Button>
              ),
            })
          }
        >
          Vertical Action
        </Button>
        <Button variant="outlined" color="default" onClick={() => snackbar.clear()}>
          Clear All
        </Button>
      </div>
    </section>
  )
}
