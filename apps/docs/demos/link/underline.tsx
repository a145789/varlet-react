import type { ReactNode } from 'react'
import { Link } from 'varlet-react'

export default function LinkUnderlineDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Underline Modes</h3>
      <div className="demo-row">
        <Link underline="always" href="#always">
          Always underline
        </Link>
        <Link underline="hover" href="#hover">
          Hover underline
        </Link>
        <Link underline="none" href="#none">
          No underline
        </Link>
      </div>
    </section>
  )
}
