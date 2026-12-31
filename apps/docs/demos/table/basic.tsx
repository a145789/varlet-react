import type { ReactNode } from 'react'
import { Table } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basicUsage: '基本使用',
  plainTable: '纯表格',
  plainBordered: 'Plain + Bordered',
  surfaceLow: '弱背景色',
  name: '姓名',
  math: '数学',
  english: '英语',
  jerry: '耗子君',
  tom: '火猫桑',
}

const EN = {
  basicUsage: 'Basic Usage',
  plainTable: 'Plain Table',
  plainBordered: 'Plain + Bordered',
  surfaceLow: 'Subtle Background',
  name: 'Name',
  math: 'Math',
  english: 'English',
  jerry: 'Jerry',
  tom: 'Tom',
}

function SampleTable({ t }: { t: typeof ZH }): ReactNode {
  return (
    <table>
      <thead>
        <tr>
          <th>{t.name}</th>
          <th>{t.math}</th>
          <th>{t.english}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>{t.jerry}</td>
          <td>124</td>
          <td>38</td>
        </tr>
        <tr>
          <td>{t.tom}</td>
          <td>100</td>
          <td>135</td>
        </tr>
      </tbody>
    </table>
  )
}

export default function TableBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="space-y-6">
      <section className="demo-section">
        <h3 className="demo-title">{t.basicUsage}</h3>
        <Table>
          <SampleTable t={t} />
        </Table>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.plainTable}</h3>
        <Table plain>
          <SampleTable t={t} />
        </Table>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.plainBordered}</h3>
        <Table plain border>
          <SampleTable t={t} />
        </Table>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.surfaceLow}</h3>
        <Table surface="low">
          <SampleTable t={t} />
        </Table>
      </section>
    </div>
  )
}
