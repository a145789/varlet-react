import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Popup } from 'varlet-react'

type Position = 'center' | 'top' | 'bottom' | 'left' | 'right'

const positions: Array<{ label: string; value: Position }> = [
  { label: 'Center', value: 'center' },
  { label: 'Top', value: 'top' },
  { label: 'Bottom', value: 'bottom' },
  { label: 'Left', value: 'left' },
  { label: 'Right', value: 'right' },
]

export default function PopupPositionsDemo(): ReactNode {
  const [open, setOpen] = useState(false)
  const [position, setPosition] = useState<Position>('center')

  function openWith(nextPosition: Position): void {
    setPosition(nextPosition)
    setOpen(true)
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">Positions</h3>
      <div className="demo-row">
        {positions.map((item) => (
          <Button
            key={item.value}
            variant="tonal"
            color="primary"
            onClick={() => openWith(item.value)}
          >
            {item.label}
          </Button>
        ))}
      </div>
      <Popup open={open} onOpenChange={setOpen} position={position} safeArea>
        <div className="flex flex-col gap-3 p-6">
          <h4 className="m-0 text-base font-medium text-on-surface">Position: {position}</h4>
          <p className="m-0 text-sm text-on-surface-variant">
            Smooth MD3 enter and exit transitions powered by Base UI dialog primitives.
          </p>
          <div className="flex justify-end">
            <Button variant="text" color="primary" onClick={() => setOpen(false)}>
              Close
            </Button>
          </div>
        </div>
      </Popup>
    </section>
  )
}
