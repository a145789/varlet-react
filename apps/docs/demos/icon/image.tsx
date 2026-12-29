import type { ReactNode } from 'react'
import { Icon } from 'varlet-react'

export default function IconImageDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Image URL</h3>
      <div className="demo-row">
        <Icon
          name="https://varletjs.org/cat.jpg"
          size={40}
          alt="Cat avatar"
          className="rounded-xl object-cover"
        />
        <Icon
          name="https://varletjs.org/cat.jpg"
          size={56}
          alt="Cat avatar large"
          className="rounded-full object-cover"
        />
      </div>
    </section>
  )
}
