import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Fab, Icon } from 'varlet-react'
import type { FabDirection, FabPosition } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const POSITIONS: readonly FabPosition[] = ['left-top', 'right-top', 'left-bottom', 'right-bottom']
const DIRECTIONS: readonly FabDirection[] = ['top', 'bottom', 'left', 'right']

const POSITION_CLASSES: Record<FabPosition, string> = {
  'left-top': 'absolute top-4 left-4',
  'right-top': 'absolute top-4 right-4',
  'left-bottom': 'absolute bottom-4 left-4',
  'right-bottom': 'absolute bottom-4 right-4',
}

const ZH = {
  title: '位置与展开方向',
  heart: '喜欢',
  star: '收藏',
}

const EN = {
  title: 'Position & Direction',
  heart: 'Heart',
  star: 'Star',
}

export default function FabPositionAndDirectionDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [position, setPosition] = useState<FabPosition>('right-bottom')
  const [direction, setDirection] = useState<FabDirection>('top')

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="demo-row">
        {POSITIONS.map((item) => (
          <Button
            key={item}
            size="mini"
            variant={position === item ? 'filled' : 'tonal'}
            color={position === item ? 'primary' : 'default'}
            onClick={() => setPosition(item)}
          >
            {item}
          </Button>
        ))}
      </div>
      <div className="demo-row">
        {DIRECTIONS.map((item) => (
          <Button
            key={item}
            size="mini"
            variant={direction === item ? 'filled' : 'outlined'}
            color={direction === item ? 'info' : 'default'}
            onClick={() => setDirection(item)}
          >
            {item}
          </Button>
        ))}
      </div>
      <div className="relative h-56 w-full rounded-xl border border-outline/20 bg-surface-container-low">
        <Fab
          fixed={false}
          position={position}
          direction={direction}
          className={POSITION_CLASSES[position]}
          defaultOpen={false}
        >
          <Button shape="round" color="primary" size="small" aria-label={t.heart}>
            <Icon name="heart-outline" size={18} />
          </Button>
          <Button shape="round" color="warning" size="small" aria-label={t.star}>
            <Icon name="star-outline" size={18} />
          </Button>
        </Fab>
      </div>
    </section>
  )
}
