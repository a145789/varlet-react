import type { ReactNode } from 'react'
import { Skeleton, Space } from 'varlet-react'

export default function SkeletonAvatarAndCardDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Avatar &amp; Card</h3>
      <Space direction="column" size="large">
        <Skeleton avatar avatarSize={44} title rows={3} />
        <Skeleton card cardHeight={120} title rows={2} rowsWidth={['90%', '60%']} />
      </Space>
    </section>
  )
}
