import { useState } from 'react'
import type { ReactNode } from 'react'
import { DataTable } from '@clencat/varlet-react'
import type { DataTableColumn, DataTableSortState } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

interface ScoreRow extends Record<string, unknown> {
  id: number
  score: number
  tasks: number
  priority: number
}

const SCORE_ROWS: ScoreRow[] = [
  { id: 1, score: 92, tasks: 16, priority: 2 },
  { id: 2, score: 78, tasks: 24, priority: 3 },
  { id: 3, score: 88, tasks: 12, priority: 1 },
  { id: 4, score: 95, tasks: 18, priority: 2 },
]

const ZH = {
  sorter: '单列排序',
  multipleSorter: '多列排序',
  align: '列对齐',
  score: '评分',
  tasks: '任务数',
  priority: '优先级',
}

const EN = {
  sorter: 'Single Column Sorting',
  multipleSorter: 'Multiple Column Sorting',
  align: 'Column Alignment',
  score: 'Score',
  tasks: 'Tasks',
  priority: 'Priority',
}

export default function DataTableSortingDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [singleSort, setSingleSort] = useState<DataTableSortState | null>(null)
  const [multiSorters, setMultiSorters] = useState<DataTableSortState[]>([])

  const columns: DataTableColumn<ScoreRow>[] = [
    { key: 'score', title: t.score, sortable: true },
    { key: 'tasks', title: t.tasks, sortable: true },
    { key: 'priority', title: t.priority, sortable: true },
  ]

  return (
    <div className="space-y-6">
      <section className="demo-section">
        <h3 className="demo-title">{t.sorter}</h3>
        <DataTable
          columns={columns}
          data={SCORE_ROWS}
          sort={singleSort}
          onSortChange={setSingleSort}
        />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.multipleSorter}</h3>
        <DataTable
          columns={columns}
          data={SCORE_ROWS}
          sortMode="multiple"
          sorters={multiSorters}
          onSortersChange={setMultiSorters}
        />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.align}</h3>
        <DataTable
          columns={[
            { key: 'score', title: t.score, align: 'left' },
            { key: 'tasks', title: t.tasks, align: 'center' },
            { key: 'priority', title: t.priority, align: 'right' },
          ]}
          data={SCORE_ROWS.slice(0, 3)}
          bordered
        />
      </section>
    </div>
  )
}
