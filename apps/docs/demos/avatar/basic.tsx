import type { ReactNode } from 'react'
import { Avatar, Icon } from 'varlet-react'

export default function AvatarBasicDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Basic Usage &amp; Fallback</h3>
      <div className="demo-row">
        <Avatar src="https://varletjs.org/cat.jpg" alt="Cat avatar" />
        <Avatar color="var(--color-primary)">V</Avatar>
        <Avatar color="var(--color-info)">AR</Avatar>
        <Avatar
          src="https://invalid.example.com/missing.png"
          alt="Broken image"
          fallback={<Icon name="account-circle" size={24} />}
        />
      </div>
    </section>
  )
}
