import { useState } from 'react'
import type { ReactNode } from 'react'
import { DataTable } from 'varlet-react'
import type { DataTableColumn, DataTableSortState } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

interface ScoreRow extends Record<string, unknown> {
  id: number
  team: string
  score: number
  tasks: number
  priority: number
}

const SCORE_ROWS: ScoreRow[] = [
  { id: 1, team: 'Alpha', score: 92, tasks: 16, priority: 2 },
  { id: 2, team: 'Beta', score: 92, tasks: 10, priority: 1 },
  { id: 3, team: 'Gamma', score: 78, tasks: 24, priority: 3 },
  { id: 4, team: 'Delta', score: 95, tasks: 18, priority: 2 },
]

export default function DataTableSortingDemo(): ReactNode {
  const [singleSort, setSingleSort] = useState<DataTableSortState | null>(null)
  const [multiSorters, setMultiSorters] = useState<DataTableSortState[]>([
    { key: 'score', order: 'desc' },
    { key: 'tasks', order: 'asc' },
  ])

  const t = useDemoLocale(
    {
      single: '单列排序（sortMode="single"）',
      multiple: '多列排序（sortMode="multiple"）',
      align: '列对齐（left / center / right）',
      team: '团队',
      score: '评分',
      tasks: '任务数',
      priority: '优先级',
      activePrefix: '当前排序：',
      none: '无',
    },
    {
      single: 'Single Column Sort',
      multiple: 'Multi-Column Sort (sortMode="multiple")',
      align: 'Column Alignment (left / center / right)',
      team: 'Team',
      score: 'Score',
      tasks: 'Tasks',
      priority: 'Priority',
      activePrefix: 'Active sorters: ',
      none: 'None',
    },
  )

  const columns: DataTableColumn<ScoreRow>[] = [
    { key: 'team', title: t.team, align: 'left', sortable: true },
    { key: 'score', title: t.score, align: 'center', sortable: true },
    { key: 'tasks', title: t.tasks, align: 'right', sortable: true },
    { key: 'priority', title: t.priority, align: 'right', sortable: true },
  ]

  return (
    <section className="demo-section space-y-5">
      <div>
        <h3 className="demo-title">{t.single}</h3>
        <DataTable
          columns={columns}
          data={SCORE_ROWS}
          sort={singleSort}
          onSortChange={setSingleSort}
        />
        <p className="demo-status mt-1.5">
          {t.activePrefix}
          {singleSort ? `${singleSort.key} (${singleSort.order})` : t.none}
        </p>
      </div>

      <div>
        <h3 className="demo-title">{t.multiple}</h3>
        <DataTable
          columns={columns}
          data={SCORE_ROWS}
          sortMode="multiple"
          sorters={multiSorters}
          onSortersChange={setMultiSorters}
        />
        <p className="demo-status mt-1.5">
          {t.activePrefix}
          {multiSorters.length > 0
            ? multiSorters.map((s) => `${s.key}:${s.order}`).join(', ')
            : t.none}
        </p>
      </div>

      <div>
        <h3 className="demo-title">{t.align}</h3>
        <DataTable
          columns={[
            { key: 'team', title: t.team, align: 'left' },
            { key: 'score', title: t.score, align: 'center' },
            { key: 'tasks', title: t.tasks, align: 'right' },
          ]}
          data={SCORE_ROWS.slice(0, 3)}
          bordered
        />
      </div>
    </section>
  )
}
