import { useState } from 'react'
import type { ReactNode } from 'react'
import { BottomNavigation, Icon, snackbar } from '@clencat/varlet-react'
import type { BottomNavigationValue } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  changeEvent: '监听切换事件',
  clickEvent: '监听点击事件',
  label: '标签',
  changedTo: 'changed to',
  clicked: 'clicked',
}

const EN = {
  changeEvent: 'Change Event',
  clickEvent: 'Click Event',
  label: 'label',
  changedTo: 'changed to',
  clicked: 'clicked',
}

export default function BottomNavigationEventsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [changeVal, setChangeVal] = useState<BottomNavigationValue>(0)
  const [clickVal, setClickVal] = useState<BottomNavigationValue>(0)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.changeEvent}</h3>
        <BottomNavigation.Root
          value={changeVal}
          onValueChange={(next) => {
            setChangeVal(next)
            snackbar.info(`${t.changedTo} ${String(next)}`)
          }}
        >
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
        <h3 className="demo-title">{t.clickEvent}</h3>
        <BottomNavigation.Root value={clickVal} onValueChange={setClickVal}>
          <BottomNavigation.Item
            value={0}
            label={t.label}
            icon={<Icon name="home" size={22} />}
            onClick={() => snackbar.success(`${t.clicked} 0`)}
          />
          <BottomNavigation.Item
            value={1}
            label={t.label}
            icon={<Icon name="magnify" size={22} />}
            onClick={() => snackbar.success(`${t.clicked} 1`)}
          />
          <BottomNavigation.Item
            value={2}
            label={t.label}
            icon={<Icon name="heart" size={22} />}
            onClick={() => snackbar.success(`${t.clicked} 2`)}
          />
          <BottomNavigation.Item
            value={3}
            label={t.label}
            icon={<Icon name="account-circle" size={22} />}
            onClick={() => snackbar.success(`${t.clicked} 3`)}
          />
        </BottomNavigation.Root>
      </section>
    </div>
  )
}
