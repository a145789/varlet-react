import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Icon } from 'varlet-react'

export default function IconTransitionDemo(): ReactNode {
  const [checked, setChecked] = useState(false)
  const iconName = checked ? 'checkbox-marked-circle' : 'information'

  return (
    <section className="demo-section">
      <h3 className="demo-title">Transition</h3>
      <div className="demo-row">
        <button
          type="button"
          className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-primary-container text-on-primary-container"
          onClick={() => setChecked((prev) => !prev)}
          aria-label="Toggle icon"
        >
          <Icon name={iconName} size={28} transition={300} />
        </button>
        <Button
          variant="tonal"
          color="primary"
          size="small"
          onClick={() => setChecked((prev) => !prev)}
        >
          Toggle Icon
        </Button>
      </div>
    </section>
  )
}
