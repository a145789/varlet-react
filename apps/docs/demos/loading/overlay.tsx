import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Loading } from 'varlet-react'

export default function LoadingOverlayDemo(): ReactNode {
  const [loading, setLoading] = useState(true)

  return (
    <section className="demo-section">
      <h3 className="demo-title">Content Overlay</h3>
      <Loading loading={loading} description="Loading data..." color="primary">
        <div className="rounded-2xl bg-surface-container-high p-4 text-sm text-on-surface">
          <p className="m-0 font-medium">Material Design 3</p>
          <p className="mt-1 mb-0 text-on-surface-variant">
            Wrap any content block to display a centered loading overlay with an optional
            description.
          </p>
        </div>
      </Loading>
      <div className="demo-row">
        <Button variant="tonal" color="primary" onClick={() => setLoading((prev) => !prev)}>
          {loading ? 'Hide Loading' : 'Show Loading'}
        </Button>
      </div>
    </section>
  )
}
