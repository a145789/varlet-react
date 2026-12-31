import type { ReactNode } from 'react'
import { Skeleton, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  displayAvatar: '显示头像',
  displayCard: '显示卡片',
}

const en = {
  displayAvatar: 'Display Avatar',
  displayCard: 'Display Card',
}

export default function SkeletonAvatarAndCardDemo(): ReactNode {
  const t = useDemoLocale(zh, en)

  return (
    <section className="demo-section">
      <Space direction="column" size={18}>
        <div>
          <h3 className="demo-title">{t.displayAvatar}</h3>
          <Skeleton title avatar avatarSize={40} rows={3} />
        </div>
        <div>
          <h3 className="demo-title">{t.displayCard}</h3>
          <Skeleton title avatar card cardHeight={140} rows={3} />
        </div>
      </Space>
    </section>
  )
}
