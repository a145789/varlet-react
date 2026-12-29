import type { ReactNode } from 'react'
import { useState } from 'react'
import { Button, Chip, Icon } from 'varlet-react'

const initialTags = ['React 19', 'Base UI', 'Tailwind v4', 'MD3']

export default function ChipIconsAndClosableDemo(): ReactNode {
  const [tags, setTags] = useState<string[]>(initialTags)

  return (
    <section className="demo-section">
      <h3 className="demo-title">Icons, Closable &amp; Disabled</h3>
      <div className="demo-row">
        <Chip color="primary" startIcon={<Icon name="star" size={14} />}>
          Featured
        </Chip>
        <Chip variant="tonal" color="success" endIcon={<Icon name="check" size={14} />}>
          Verified
        </Chip>
        <Chip disabled color="primary">
          Disabled
        </Chip>
      </div>
      <div className="demo-row mt-1">
        {tags.map((tag) => (
          <Chip
            key={tag}
            variant="outlined"
            color="primary"
            closable
            onClose={() => setTags((prev) => prev.filter((item) => item !== tag))}
          >
            {tag}
          </Chip>
        ))}
        {tags.length < initialTags.length && (
          <Button size="mini" variant="text" color="primary" onClick={() => setTags(initialTags)}>
            Reset
          </Button>
        )}
      </div>
    </section>
  )
}
