import { useState } from 'react'
import type { ReactNode } from 'react'
import { Icon, Select } from 'varlet-react'

const CITY_LABELS: Record<string, string> = {
  tokyo: 'Tokyo',
  shanghai: 'Shanghai',
  'san-francisco': 'San Francisco',
  london: 'London',
}

export default function SelectCompoundDemo(): ReactNode {
  const [city, setCity] = useState<string>('tokyo')

  return (
    <section className="demo-section">
      <h3 className="demo-title">Compound API</h3>
      <Select.Root
        value={city}
        onValueChange={(next) => {
          if (typeof next === 'string') setCity(next)
        }}
      >
        <Select.Trigger variant="outlined" className="w-full">
          <Select.Value placeholder="Select a city">
            {(val) => (typeof val === 'string' ? (CITY_LABELS[val] ?? val) : null)}
          </Select.Value>
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Option value="tokyo">
                <span className="inline-flex items-center gap-2">
                  <Icon name="map-marker-outline" size={16} />
                  Tokyo
                </span>
              </Select.Option>
              <Select.Option value="shanghai">
                <span className="inline-flex items-center gap-2">
                  <Icon name="map-marker-outline" size={16} />
                  Shanghai
                </span>
              </Select.Option>
              <Select.Option value="san-francisco">
                <span className="inline-flex items-center gap-2">
                  <Icon name="map-marker-outline" size={16} />
                  San Francisco
                </span>
              </Select.Option>
              <Select.Option value="london" disabled>
                <span className="inline-flex items-center gap-2">
                  <Icon name="map-marker-outline" size={16} />
                  London (Unavailable)
                </span>
              </Select.Option>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
      <p className="demo-status">Selected city: {city}</p>
    </section>
  )
}
