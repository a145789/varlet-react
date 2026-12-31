import { useState } from 'react'
import type { ReactNode } from 'react'
import { BottomNavigation, Icon } from '@clencat/varlet-react'
import type { BottomNavigationValue } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basic: '基本使用',
  matchByName: '通过名称匹配',
  label: '标签',
}

const EN = {
  basic: 'Basic Usage',
  matchByName: 'Match By Name',
  label: 'label',
}

export default function BottomNavigationBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [indexVal, setIndexVal] = useState<BottomNavigationValue>(0)
  const [namedVal, setNamedVal] = useState<BottomNavigationValue>('home')

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.basic}</h3>
        <BottomNavigation.Root value={indexVal} onValueChange={setIndexVal}>
          <BottomNavigation.Item value={0} label={t.label} icon={<Icon name="home" size={22} />} />
          <BottomNavigation.Item
            value={1}
            label={t.label}
            icon={<Icon name="magnify" size={22} />}
          />
          <BottomNavigation.Item value={2} label={t.label} icon={<Icon name="heart" size={22} />} />
          <BottomNavigation.Item
            value={3}
            label={t.label}
            icon={<Icon name="account-circle" size={22} />}
          />
        </BottomNavigation.Root>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.matchByName}</h3>
        <BottomNavigation.Root value={namedVal} onValueChange={setNamedVal}>
          <BottomNavigation.Item
            value="home"
            label={t.label}
            icon={<Icon name="home" size={22} />}
          />
          <BottomNavigation.Item
            value="search"
            label={t.label}
            icon={<Icon name="magnify" size={22} />}
          />
          <BottomNavigation.Item
            value="heart"
            label={t.label}
            icon={<Icon name="heart" size={22} />}
          />
          <BottomNavigation.Item
            value="user"
            label={t.label}
            icon={<Icon name="account-circle" size={22} />}
          />
        </BottomNavigation.Root>
      </section>
    </div>
  )
}
