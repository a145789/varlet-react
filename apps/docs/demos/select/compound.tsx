import { useState } from 'react'
import type { ReactNode } from 'react'
import { Icon, Select } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function SelectCompoundDemo(): ReactNode {
  const [city, setCity] = useState<string>('tokyo')
  const t = useDemoLocale(
    {
      title: '组合式 API 与大圆角菜单',
      placeholder: '选择城市',
      tokyo: '东京',
      shanghai: '上海',
      sf: '旧金山',
      london: '伦敦（不可选）',
      selected: '当前城市',
    },
    {
      title: 'Compound API & Large Radius Popup',
      placeholder: 'Select a city',
      tokyo: 'Tokyo',
      shanghai: 'Shanghai',
      sf: 'San Francisco',
      london: 'London (Unavailable)',
      selected: 'Selected city',
    },
  )

  const cityLabels: Record<string, string> = {
    tokyo: t.tokyo,
    shanghai: t.shanghai,
    'san-francisco': t.sf,
    london: t.london,
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Select.Root
        value={city}
        onValueChange={(next) => {
          if (typeof next === 'string') setCity(next)
        }}
      >
        <Select.Trigger variant="outlined" className="w-full">
          <Select.Value placeholder={t.placeholder}>
            {(val) => (typeof val === 'string' ? (cityLabels[val] ?? val) : null)}
          </Select.Value>
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup largeRadius>
              <Select.Option value="tokyo">
                <span className="inline-flex items-center gap-2">
                  <Icon name="map-marker-outline" size={16} />
                  {t.tokyo}
                </span>
              </Select.Option>
              <Select.Option value="shanghai">
                <span className="inline-flex items-center gap-2">
                  <Icon name="map-marker-outline" size={16} />
                  {t.shanghai}
                </span>
              </Select.Option>
              <Select.Option value="san-francisco">
                <span className="inline-flex items-center gap-2">
                  <Icon name="map-marker-outline" size={16} />
                  {t.sf}
                </span>
              </Select.Option>
              <Select.Option value="london" disabled>
                <span className="inline-flex items-center gap-2">
                  <Icon name="map-marker-outline" size={16} />
                  {t.london}
                </span>
              </Select.Option>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
      <p className="demo-status">
        {t.selected}: {cityLabels[city] ?? city}
      </p>
    </section>
  )
}
