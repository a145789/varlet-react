import type { ReactNode } from 'react'
import { Link } from 'varlet-react'

const COLORS = ['default', 'primary', 'info', 'success', 'warning', 'danger'] as const

export default function LinkColorsDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Colors</h3>
      <div className="demo-row">
        {COLORS.map((color) => (
          <Link key={color} color={color} href={`#${color}`}>
            {color}
          </Link>
        ))}
      </div>
    </section>
  )
}
