import type { ReactNode } from 'react'
import { Avatar } from 'varlet-react'

export default function AvatarSizesAndShapesDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Sizes, Shapes &amp; Fit</h3>
      <div className="demo-row">
        <Avatar src="https://varletjs.org/cat.jpg" size="mini" alt="Mini" />
        <Avatar src="https://varletjs.org/cat.jpg" size="small" alt="Small" />
        <Avatar src="https://varletjs.org/cat.jpg" size="normal" alt="Normal" />
        <Avatar src="https://varletjs.org/cat.jpg" size="large" alt="Large" />
        <Avatar src="https://varletjs.org/cat.jpg" size={56} alt="Custom 56px" />
      </div>
      <div className="demo-row mt-2">
        <Avatar src="https://varletjs.org/cat.jpg" round={false} size="large" alt="Square" />
        <Avatar
          src="https://varletjs.org/cat.jpg"
          round={false}
          size="large"
          fit="contain"
          alt="Contain fit"
          color="var(--color-surface-container-high)"
        />
      </div>
    </section>
  )
}
