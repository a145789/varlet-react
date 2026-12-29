import type { ReactNode } from 'react'
import { Link } from 'varlet-react'

export default function LinkDisabledDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Disabled</h3>
      <div className="demo-row">
        <Link disabled href="#disabled-primary">
          Disabled link
        </Link>
        <Link disabled color="danger" underline="always" href="#disabled-danger">
          Disabled danger
        </Link>
      </div>
    </section>
  )
}
