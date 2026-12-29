import type { ReactNode } from 'react'
import { Table } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '基础表格',
  name: '姓名',
  chinese: '语文',
  math: '数学',
  english: '英语',
}

const en = {
  sectionTitle: 'Basic Table',
  name: 'Name',
  chinese: 'Chinese',
  math: 'Math',
  english: 'English',
}

const ROWS = [
  { name: 'Ada', chinese: 124, math: 139, english: 136 },
  { name: 'Linus', chinese: 118, math: 145, english: 129 },
  { name: 'Grace', chinese: 132, math: 142, english: 144 },
]

export default function TableBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Table>
        <table>
          <thead>
            <tr>
              <th>{t.name}</th>
              <th>{t.chinese}</th>
              <th>{t.math}</th>
              <th>{t.english}</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.name}>
                <td>{row.name}</td>
                <td>{row.chinese}</td>
                <td>{row.math}</td>
                <td>{row.english}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Table>
    </section>
  )
}
