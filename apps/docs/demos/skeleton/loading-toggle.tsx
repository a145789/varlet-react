import { useState } from 'react'
import type { ReactNode } from 'react'
import { Avatar, Skeleton, Space, Switch } from 'varlet-react'

export default function SkeletonLoadingToggleDemo(): ReactNode {
  const [loading, setLoading] = useState(true)

  return (
    <section className="demo-section">
      <h3 className="demo-title">Toggle Loading State</h3>
      <div className="demo-row">
        <Switch checked={loading} onCheckedChange={setLoading} />
        <span className="demo-status">{loading ? 'Loading...' : 'Content Loaded'}</span>
      </div>
      <Skeleton loading={loading} avatar avatarSize={44} title rows={2}>
        <Space align="center" size="small">
          <Avatar size={44} color="var(--color-primary)">
            VR
          </Avatar>
          <div>
            <div className="text-sm font-medium text-on-surface">Varlet React</div>
            <div className="text-xs text-on-surface-variant">
              Material Design 3 components built with React 19 and Tailwind CSS v4.
            </div>
          </div>
        </Space>
      </Skeleton>
    </section>
  )
}
