import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Checkbox, CheckboxGroup } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ALL_FRUITS = ['apple', 'banana', 'cherry']

export default function CheckboxIndeterminateDemo(): ReactNode {
  const [standaloneIndeterminate, setStandaloneIndeterminate] = useState(true)
  const [standaloneChecked, setStandaloneChecked] = useState(false)
  const [selected, setSelected] = useState<string[]>(['apple'])
  const t = useDemoLocale(
    {
      standalone: '半选状态切换',
      indeterminateLabel: '当前不确定态',
      toggle: '切换半选态',
      selectAllTitle: '全选联动',
      selectAll: '全选',
      apple: '苹果',
      banana: '香蕉',
      cherry: '樱桃',
      selectedLabel: '已选',
      none: '无',
    },
    {
      standalone: 'Indeterminate Toggle',
      indeterminateLabel: 'Indeterminate',
      toggle: 'Toggle',
      selectAllTitle: 'Indeterminate Select All',
      selectAll: 'Select All',
      apple: 'Apple',
      banana: 'Banana',
      cherry: 'Cherry',
      selectedLabel: 'Selected',
      none: 'none',
    },
  )

  const allChecked = selected.length === ALL_FRUITS.length
  const indeterminate = selected.length > 0 && selected.length < ALL_FRUITS.length

  function toggleAll(nextChecked: boolean): void {
    setSelected(nextChecked ? ALL_FRUITS : [])
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.standalone}</h3>
      <div className="demo-row">
        <Checkbox
          checked={standaloneChecked}
          indeterminate={standaloneIndeterminate}
          onCheckedChange={(next) => {
            setStandaloneIndeterminate(false)
            setStandaloneChecked(next)
          }}
        >
          {t.indeterminateLabel}: {String(standaloneIndeterminate)}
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
        <div className="border-t border-outline/30 pt-3">
          <CheckboxGroup
            value={selected}
            onValueChange={setSelected}
            allValues={ALL_FRUITS}
            direction="horizontal"
          >
            <Checkbox value="apple">{t.apple}</Checkbox>
            <Checkbox value="banana">{t.banana}</Checkbox>
            <Checkbox value="cherry">{t.cherry}</Checkbox>
          </CheckboxGroup>
        </div>
      </div>
      <p className="demo-status">
        {t.selectedLabel}: {selected.join(', ') || t.none}
      </p>
    </section>
  )
}
