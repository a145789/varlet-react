import type { ReactNode } from 'react'
import { Icon, Link } from 'varlet-react'

export default function LinkIconsAndExternalDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Icons &amp; External Links</h3>
      <div className="demo-row">
        <Link href="#home" startIcon={<Icon name="home-outline" size={16} />}>
          Home
        </Link>
        <Link href="#docs" color="info" endIcon={<Icon name="arrow-right" size={16} />}>
          Read Docs
        </Link>
        <Link
          href="https://github.com/varletjs/varlet"
          external
          endIcon={<Icon name="chevron-right" size={16} />}
        >
          GitHub Repository
        </Link>
      </div>
    </section>
  )
}
