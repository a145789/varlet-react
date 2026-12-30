import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, DataTable } from 'varlet-react'
import type { DataTableColumn } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

interface RowItem extends Record<string, unknown> {
  id: number
  name: string
  role: string
}

const ROWS: RowItem[] = [
  { id: 1, name: 'Ada', role: 'Admin' },
  { id: 2, name: 'Linus', role: 'Maintainer' },
  { id: 3, name: 'Taylor', role: 'Designer' },
]

export default function DataTableStatesDemo(): ReactNode {
  const [loading, setLoading] = useState(true)
  const [size, setSize] = useState<'small' | 'normal' | 'large'>('small')
  const t = useDemoLocale(
    {
      loading: '加载遮罩（loading）',
      empty: '自定义空态（emptyText）',
      sizes: '表格密度与斑马纹',
      toggleLoading: '切换加载状态',
      emptyMsg: '暂无匹配记录',
      name: '姓名',
      role: '角色',
    },
    {
      loading: 'Loading Overlay',
      empty: 'Custom Empty State',
      sizes: 'Sizes & Striped Rows',
      toggleLoading: 'Toggle Loading',
      emptyMsg: 'No matching records',
      name: 'Name',
      role: 'Role',
    },
  )

  const columns: DataTableColumn<RowItem>[] = [
    { key: 'name', title: t.name },
    { key: 'role', title: t.role },
  ]

  return (
    <section className="demo-section space-y-5">
      <div>
        <h3 className="demo-title">{t.loading}</h3>
        <div className="mb-2">
          <Button type="button" size="small" variant="tonal" onClick={() => setLoading((v) => !v)}>
            {t.toggleLoading}
          </Button>
        </div>
        <DataTable columns={columns} data={ROWS} loading={loading} />
      </div>

      <div>
        <h3 className="demo-title">{t.empty}</h3>
        <DataTable columns={columns} data={[]} emptyText={t.emptyMsg} bordered />
      </div>

      <div>
        <h3 className="demo-title">{t.sizes}</h3>
        <div className="mb-2 flex gap-2">
          {(['small', 'normal', 'large'] as const).map((preset) => (
            <Button
              key={preset}
              type="button"
              size="small"
              variant={size === preset ? 'filled' : 'outlined'}
              onClick={() => setSize(preset)}
            >
              {preset}
            </Button>
          ))}
        </div>
        <DataTable columns={columns} data={ROWS} size={size} striped />
      </div>
    </section>
  )
}
