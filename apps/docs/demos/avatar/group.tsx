import type { ReactNode } from 'react'
import { Avatar, AvatarGroup } from 'varlet-react'

export default function AvatarGroupDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Avatar Group</h3>
      <AvatarGroup max={3} size="normal" offset={-10}>
        <Avatar src="https://varletjs.org/cat.jpg" bordered alt="Member 1" />
        <Avatar color="var(--color-primary)" bordered>
          A
        </Avatar>
        <Avatar color="var(--color-info)" bordered>
          B
        </Avatar>
        <Avatar color="var(--color-success)" bordered>
          C
        </Avatar>
        <Avatar color="var(--color-warning)" bordered>
          D
        </Avatar>
      </AvatarGroup>
      <div className="mt-3">
        <AvatarGroup vertical offset={-10} size="small">
          <Avatar color="var(--color-primary)" bordered>
            1
          </Avatar>
          <Avatar color="var(--color-info)" bordered>
            2
          </Avatar>
          <Avatar color="var(--color-danger)" bordered>
            3
          </Avatar>
        </AvatarGroup>
      </div>
    </section>
  )
}
