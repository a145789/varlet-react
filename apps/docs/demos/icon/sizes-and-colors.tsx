import type { ReactNode } from 'react'
import { Icon } from 'varlet-react'

export default function IconSizesAndColorsDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Sizes &amp; Colors</h3>
      <div className="demo-row">
        <Icon name="checkbox-marked-circle" size={18} />
        <Icon name="checkbox-marked-circle" size={24} />
        <Icon name="checkbox-marked-circle" size={32} />
      </div>
      <div className="demo-row">
        <Icon name="checkbox-marked-circle" size={28} color="var(--color-primary)" />
        <Icon name="information" size={28} color="var(--color-info)" />
        <Icon name="check" size={28} color="var(--color-success)" />
        <Icon name="warning" size={28} color="var(--color-warning)" />
        <Icon name="error" size={28} color="var(--color-danger)" />
      </div>
    </section>
  )
}
