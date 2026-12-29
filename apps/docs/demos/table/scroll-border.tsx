import type { ReactNode } from 'react'
import { Table } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '固定高度滚动与边框',
  colName: '名称',
  colRole: '角色',
  colDept: '部门',
  colCity: '城市',
}

const en = {
  sectionTitle: 'Scrollable Height & Border',
  colName: 'Name',
  colRole: 'Role',
  colDept: 'Department',
  colCity: 'City',
}

const MEMBERS = [
  { name: 'Alice', role: 'Lead', dept: 'Design', city: 'Shanghai' },
  { name: 'Bob', role: 'Engineer', dept: 'Platform', city: 'Beijing' },
  { name: 'Carol', role: 'PM', dept: 'Growth', city: 'Hangzhou' },
  { name: 'Dan', role: 'QA', dept: 'Quality', city: 'Shenzhen' },
  { name: 'Eve', role: 'SRE', dept: 'Infra', city: 'Chengdu' },
]

export default function TableScrollBorderDemo(): ReactNode {
  const t = useDemoLocale(zh, en)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Table border scrollerHeight={180} fullWidth={420} surface="low">
        <table>
          <thead>
            <tr>
              <th>{t.colName}</th>
              <th>{t.colRole}</th>
              <th>{t.colDept}</th>
              <th>{t.colCity}</th>
            </tr>
          </thead>
          <tbody>
            {MEMBERS.map((member) => (
              <tr key={member.name}>
                <td>{member.name}</td>
                <td>{member.role}</td>
                <td>{member.dept}</td>
                <td>{member.city}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Table>
    </section>
  )
}
