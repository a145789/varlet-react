import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Picker, Space, picker } from 'varlet-react'
import type { PickerColumnOption, PickerValue } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  imperative: '函数调用',
  declarative: '组件调用',
  single: '单列选择',
  multiple: '多列选择',
  cascade: '级联选择',
  result: '当前结果',
  sc: '四川省',
  cd: '成都市',
  wj: '温江区',
  qy: '青羊区',
  js: '江苏省',
  wx: '无锡市',
  xw: '新吴区',
  bh: '滨湖区',
}

const en = {
  imperative: 'Imperative Call',
  declarative: 'Declarative Picker',
  single: 'Single Column',
  multiple: 'Multiple Columns',
  cascade: 'Cascade Picker',
  result: 'Selected',
  sc: 'Sichuan',
  cd: 'Chengdu',
  wj: 'Wenjiang',
  qy: 'Qingyang',
  js: 'Jiangsu',
  wx: 'Wuxi',
  xw: 'Xinwu',
  bh: 'Binhu',
}

export default function PickerBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [summary, setSummary] = useState('')
  const [inlineVal, setInlineVal] = useState<PickerValue[]>(['B'])

  const singleColumns = [
    [{ text: 'A' }, { text: 'B' }, { text: 'C' }, { text: 'D' }, { text: 'E' }],
  ]
  const multiColumns = [singleColumns[0]!, singleColumns[0]!, singleColumns[0]!]
  const cascadeColumns: PickerColumnOption[] = [
    {
      text: t.sc,
      value: 'sc',
      children: [
        {
          text: t.cd,
          value: 'cd',
          children: [
            { text: t.wj, value: 'wj' },
            { text: t.qy, value: 'qy' },
          ],
        },
      ],
    },
    {
      text: t.js,
      value: 'js',
      children: [
        {
          text: t.wx,
          value: 'wx',
          children: [
            { text: t.xw, value: 'xw' },
            { text: t.bh, value: 'bh' },
          ],
        },
      ],
    },
  ]

  async function openSingle(): Promise<void> {
    const res = await picker.open({ columns: singleColumns })
    setSummary(`${res.state}: ${res.values.join(', ')}`)
  }

  async function openMultiple(): Promise<void> {
    const res = await picker.open({ columns: multiColumns })
    setSummary(`${res.state}: ${res.values.join(', ')}`)
  }

  async function openCascade(): Promise<void> {
    const res = await picker.open({ columns: cascadeColumns, cascade: true })
    setSummary(`${res.state}: ${res.values.join(', ')}`)
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.imperative}</h3>
      <Space direction="column" size={10}>
        <Button color="primary" block onClick={() => void openSingle()}>
          {t.single}
        </Button>
        <Button color="primary" block onClick={() => void openMultiple()}>
          {t.multiple}
        </Button>
        <Button color="primary" block onClick={() => void openCascade()}>
          {t.cascade}
        </Button>
      </Space>
      {summary && (
        <p className="mt-3 text-sm text-on-surface-variant">{`${t.result}: ${summary}`}</p>
      )}

      <h3 className="demo-title mt-6">{t.declarative}</h3>
      <div className="overflow-hidden rounded-2xl border border-outline/40">
        <Picker
          columns={singleColumns}
          value={inlineVal}
          onValueChange={(values) => setInlineVal(values)}
          onConfirm={(values) => setSummary(`confirm: ${values.join(', ')}`)}
        />
      </div>
    </section>
  )
}
