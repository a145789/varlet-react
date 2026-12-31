import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Picker, Space, picker, snackbar } from '@clencat/varlet-react'
import type { PickerColumnOption, PickerValue } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  functionCall: '函数调用',
  componentCall: '组件调用',
  singlePicker: '单列选择',
  multiplePicker: '多列选择',
  cascadePicker: '级联选择',
  columnsCount: '列数量',
  valueMapping: '值映射',
  twoWayBinding: '双向绑定',
  reset: '点击重置',
  sc: '四川省',
  cd: '成都市',
  wj: '温江区',
  qy: '青羊区',
  js: '江苏省',
  wx: '无锡市',
  xw: '新吴区',
  bh: '滨湖区',
}

const EN = {
  functionCall: 'Function Call',
  componentCall: 'Component Call',
  singlePicker: 'Single Column Picker',
  multiplePicker: 'Multiple Column Picker',
  cascadePicker: 'Cascade Column Picker',
  columnsCount: 'Columns Count',
  valueMapping: 'Value Mapping',
  twoWayBinding: 'Two-way binding',
  reset: 'Click Reset',
  sc: 'Sichuan',
  cd: 'Chengdu',
  wj: 'Wenjiang',
  qy: 'Qingyang',
  js: 'Jiangsu',
  wx: 'Wuxi',
  xw: 'Xinwu',
  bh: 'Binhu',
}

function showPickerToast(values: PickerValue[], indexes: number[]): void {
  snackbar.info(`values: ${values.toString()}, indexes: ${indexes.toString()}`)
}

export default function PickerBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [values, setValues] = useState<PickerValue[]>(['A', 'B', 'C'])

  const singleColumns = [
    [{ text: 'A' }, { text: 'B' }, { text: 'C' }, { text: 'D' }, { text: 'E' }],
  ]
  const multiColumns = [singleColumns[0]!, singleColumns[0]!, singleColumns[0]!]
  const cascadeColumns: PickerColumnOption[] = [
    {
      text: t.sc,
      children: [
        {
          text: t.cd,
          children: [{ text: t.wj }, { text: t.qy }],
        },
      ],
    },
    {
      text: t.js,
      children: [
        {
          text: t.wx,
          children: [{ text: t.xw }, { text: t.bh }],
        },
      ],
    },
  ]
  const valueMappingColumns = [
    [
      { text: 'A', value: 1 },
      { text: 'B', value: 2 },
      { text: 'C', value: 3 },
      { text: 'D', value: 4 },
    ],
    [
      { text: 'A', value: 1 },
      { text: 'B', value: 2 },
      { text: 'C', value: 3 },
      { text: 'D', value: 4 },
    ],
    [
      { text: 'A', value: 1 },
      { text: 'B', value: 2 },
      { text: 'C', value: 3 },
      { text: 'D', value: 4 },
    ],
  ]

  async function openPicker(options: Parameters<typeof picker.open>[0]): Promise<void> {
    const res = await picker.open(options)
    if (res.state === 'confirm') {
      showPickerToast(res.values, res.indexes)
    }
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.functionCall}</h3>
      <Space direction="column" size={10}>
        <Button color="primary" block onClick={() => void openPicker({ columns: singleColumns })}>
          {t.singlePicker}
        </Button>
        <Button color="primary" block onClick={() => void openPicker({ columns: multiColumns })}>
          {t.multiplePicker}
        </Button>
        <Button
          color="primary"
          block
          onClick={() => void openPicker({ columns: cascadeColumns, cascade: true })}
        >
          {t.cascadePicker}
        </Button>
        <Button
          color="primary"
          block
          onClick={() =>
            void openPicker({ columns: cascadeColumns, cascade: true, columnsCount: 2 })
          }
        >
          {t.columnsCount}
        </Button>
        <Button
          color="primary"
          block
          onClick={() => void openPicker({ columns: valueMappingColumns })}
        >
          {t.valueMapping}
        </Button>
      </Space>

      <h3 className="demo-title">{t.componentCall}</h3>

      <h3 className="demo-title">{t.singlePicker}</h3>
      <Picker columns={singleColumns} onConfirm={showPickerToast} />

      <h3 className="demo-title">{t.multiplePicker}</h3>
      <Picker columns={multiColumns} onConfirm={showPickerToast} />

      <h3 className="demo-title">{t.cascadePicker}</h3>
      <Picker columns={cascadeColumns} cascade onConfirm={showPickerToast} />

      <h3 className="demo-title">{t.columnsCount}</h3>
      <Picker columns={cascadeColumns} cascade columnsCount={2} onConfirm={showPickerToast} />

      <h3 className="demo-title">{t.valueMapping}</h3>
      <Picker columns={valueMappingColumns} onConfirm={showPickerToast} />

      <h3 className="demo-title">{t.twoWayBinding}</h3>
      <Space direction="column" size={12}>
        <Button color="primary" onClick={() => setValues(['A', 'B', 'C'])}>
          values: [{values.join(', ')}] {t.reset}
        </Button>
        <Picker
          columns={multiColumns}
          value={values}
          onValueChange={(next) => setValues(next)}
          onConfirm={showPickerToast}
        />
      </Space>
    </section>
  )
}
