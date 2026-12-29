import type { ReactNode } from 'react'
import { Button } from 'varlet-react'

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

export default function ButtonLoadingDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Loading &amp; Auto Loading</h3>
      <div className="demo-row">
        <Button color="primary" loading>
          Loading
        </Button>
        <Button variant="outlined" color="primary" loading>
          Submitting
        </Button>
        <Button color="success" autoLoading onClick={() => wait(1200)}>
          Click to load (1.2s)
        </Button>
      </div>
    </section>
  )
}
