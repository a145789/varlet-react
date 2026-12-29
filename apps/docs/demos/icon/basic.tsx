import type { ReactNode } from 'react'
import { Icon } from 'varlet-react'

const icons = [
  'home',
  'heart',
  'star',
  'bell',
  'magnify',
  'cog',
  'check',
  'checkbox-marked-circle',
  'information',
  'palette',
  'refresh',
  'download',
]

export default function IconBasicDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Font Icons</h3>
      <div className="demo-row">
        {icons.map((name) => (
          <div
            key={name}
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-container-high text-on-surface"
            title={name}
          >
            <Icon name={name} size={22} />
          </div>
        ))}
      </div>
    </section>
  )
}
