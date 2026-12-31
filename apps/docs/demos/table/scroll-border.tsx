import { useState } from 'react'
import type { ReactNode } from 'react'
import { Pagination, Table } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  slot: '尾部插槽',
  fixedHeader: '固定表头',
  name: '姓名',
  math: '数学',
  english: '英语',
}

const EN = {
  slot: 'Footer Slot',
  fixedHeader: 'Fixed Table Header',
  name: 'Name',
  math: 'Math',
  english: 'English',
}

interface ScoreRow {
  name: string
  math: number
  english: number
}

function gen(current: number, size: number): ScoreRow[] {
  return Array.from({ length: size }, (_, index) => {
    const id = (current - 1) * size + index + 1
    return {
      name: `Name ${id}`,
      math: id,
      english: id,
    }
  })
}

export default function TableScrollBorderDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [page1, setPage1] = useState(1)
  const [size1, setSize1] = useState(10)
  const [page2, setPage2] = useState(1)
  const [size2, setSize2] = useState(10)

  const list1 = gen(page1, size1)
  const list2 = gen(page2, size2)

  return (
    <div className="space-y-6">
      <section className="demo-section">
        <h3 className="demo-title">{t.slot}</h3>
        <Table>
          <table>
            <thead>
              <tr>
                <th>{t.name}</th>
                <th>{t.math}</th>
                <th>{t.english}</th>
              </tr>
            </thead>
            <tbody>
              {list1.map((row) => (
                <tr key={row.name}>
                  <td>{row.name}</td>
                  <td>{row.math}</td>
                  <td>{row.english}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={3} className="p-0">
                  <div className="flex h-12 items-center justify-end px-4">
                    <Pagination
                      current={page1}
                      size={size1}
                      total={100}
                      sizeOption={[5, 10]}
                      showSizeChanger
                      onChange={(nextPage, nextSize) => {
                        setPage1(nextPage)
                        setSize1(nextSize)
                      }}
                    />
                  </div>
                </td>
              </tr>
            </tfoot>
          </table>
        </Table>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.fixedHeader}</h3>
        <Table scrollerHeight={360}>
          <table>
            <thead>
              <tr>
                <th>{t.name}</th>
                <th>{t.math}</th>
                <th>{t.english}</th>
              </tr>
            </thead>
            <tbody>
              {list2.map((row) => (
                <tr key={row.name}>
                  <td>{row.name}</td>
                  <td>{row.math}</td>
                  <td>{row.english}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={3} className="p-0">
                  <div className="flex h-12 items-center justify-end px-4">
                    <Pagination
                      current={page2}
                      size={size2}
                      total={100}
                      sizeOption={[5, 10]}
                      showSizeChanger
                      onChange={(nextPage, nextSize) => {
                        setPage2(nextPage)
                        setSize2(nextSize)
                      }}
                    />
                  </div>
                </td>
              </tr>
            </tfoot>
          </table>
        </Table>
      </section>
    </div>
  )
}
