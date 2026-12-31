import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Checkbox, CheckboxGroup } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ALL_ITEMS = ['eat', 'sleep', 'game']

const ZH = {
  indeterminate: '不确定状态',
  indeterminateValue: '不确定状态的值:',
  toggle: '切换',
  selectAllTitle: '全选联动',
  selectAll: '全选',
  eat: '吃饭',
  sleep: '睡觉',
  game: '游戏',
}

const EN = {
  indeterminate: 'Indeterminate',
  indeterminateValue: 'Indeterminate:',
  toggle: 'Toggle',
  selectAllTitle: 'Select All',
  selectAll: 'Select All',
  eat: 'Eat',
  sleep: 'Sleep',
  game: 'Game',
}

export default function CheckboxIndeterminateDemo(): ReactNode {
  const [standaloneIndeterminate, setStandaloneIndeterminate] = useState(true)
  const [standaloneChecked, setStandaloneChecked] = useState(false)
  const [selected, setSelected] = useState<string[]>(['eat'])
  const t = useDemoLocale(ZH, EN)

  const allChecked = selected.length === ALL_ITEMS.length
  const indeterminate = selected.length > 0 && selected.length < ALL_ITEMS.length

  function toggleAll(nextChecked: boolean): void {
    setSelected(nextChecked ? ALL_ITEMS : [])
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.indeterminate}</h3>
      <div className="demo-row">
        <Checkbox
          checked={standaloneChecked}
          indeterminate={standaloneIndeterminate}
          onCheckedChange={(next) => {
            setStandaloneIndeterminate(false)
            setStandaloneChecked(next)
          }}
        >
          {t.indeterminateValue} {String(standaloneIndeterminate)}
        </Checkbox>
        <Button
          size="small"
          color="primary"
          onClick={() => setStandaloneIndeterminate((prev) => !prev)}
        >
          {t.toggle}
        </Button>
      </div>

      <h3 className="demo-title">{t.selectAllTitle}</h3>
      <div className="flex flex-col gap-3">
        <Checkbox
          checked={allChecked}
          indeterminate={indeterminate}
          onCheckedChange={toggleAll}
          color="primary"
        >
          {t.selectAll}
        </Checkbox>
        <CheckboxGroup
          value={selected}
          onValueChange={setSelected}
          allValues={ALL_ITEMS}
          direction="horizontal"
        >
          <Checkbox value="eat">{t.eat}</Checkbox>
          <Checkbox value="sleep">{t.sleep}</Checkbox>
          <Checkbox value="game">{t.game}</Checkbox>
        </CheckboxGroup>
      </div>
    </section>
  )
}
