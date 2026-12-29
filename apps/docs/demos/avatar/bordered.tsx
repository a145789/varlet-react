import type { ReactNode } from 'react'
import { Avatar } from 'varlet-react'

export default function AvatarBorderedDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Bordered</h3>
      <div className="demo-row">
        <Avatar src="https://varletjs.org/cat.jpg" size="large" bordered alt="Bordered avatar" />
        <Avatar
          src="https://varletjs.org/cat.jpg"
          size="large"
          bordered
          borderColor="var(--color-primary)"
          alt="Primary border"
        />
        <Avatar
          size="large"
          bordered
          borderColor="var(--color-success)"
          color="var(--color-success-container)"
        >
          OK
        </Avatar>
      </div>
    </section>
  )
}
