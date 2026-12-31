import { useState } from 'react'
import type { ReactNode } from 'react'
import { Cell, Icon, Paper, Switch } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

interface ListItem {
  name: string
  icon: string
  enabled: boolean
}

const INITIAL_ITEMS: ListItem[] = [
  { name: 'Vue2', icon: 'star', enabled: false },
  { name: 'Vue3', icon: 'heart', enabled: false },
  { name: 'React', icon: 'close-circle', enabled: false },
]

const ZH = {
  title: '用作列表项',
}

const EN = {
  title: 'Use As List Item',
}

export default function CellInteractiveDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [items, setItems] = useState<ListItem[]>(INITIAL_ITEMS)

  function toggleItem(name: string): void {
    setItems((prev) =>
      prev.map((item) => (item.name === name ? { ...item, enabled: !item.enabled } : item)),
    )
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Paper elevation={2}>
        {items.map((item, index) => (
          <Cell
            key={item.name}
            ripple
            clickable
            border={index !== items.length - 1}
            borderOffset={0}
            icon={<Icon name={item.icon} size={20} />}
            title={item.name}
            onClick={() => toggleItem(item.name)}
            extra={
              <div onClick={(e) => e.stopPropagation()}>
                <Switch
                  size="small"
                  checked={item.enabled}
                  onCheckedChange={() => toggleItem(item.name)}
                  aria-label={item.name}
                />
              </div>
            }
          />
        ))}
      </Paper>
    </section>
  )
}
