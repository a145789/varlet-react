import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, DataTable } from 'varlet-react'
import type { DataTableColumn, DataTableTableLayout } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

interface StaffRow extends Record<string, unknown> {
  id: number
  name: string
  role: string
  department: string
  city: string
  status: string
}

const STAFF_ROWS: StaffRow[] = Array.from({ length: 8 }, (_, index) => ({
  id: index + 1,
  name: `User ${index + 1}`,
  role: index % 2 === 0 ? 'Frontend Engineer' : 'Platform Lead',
  department: index % 2 === 0 ? 'Experience' : 'Infrastructure',
  city: ['HZ', 'SH', 'SZ'][index % 3] ?? 'HZ',
  status: index % 3 === 0 ? 'Online' : 'Offline',
}))

export default function DataTableLayoutAndFixedDemo(): ReactNode {
  const [layout, setLayout] = useState<DataTableTableLayout>('fixed')
  const t = useDemoLocale(
    {
      layout: '表格布局（tableLayout）',
      fixed: '固定表头与固定列',
      toggleFixed: '固定（fixed）',
      toggleAuto: '自动（auto）',
      name: '姓名',
      role: '角色',
      dept: '部门',
      city: '城市',
      status: '状态',
    },
    {
      layout: 'Table Layout (tableLayout)',
      fixed: 'Fixed Header & Fixed Columns',
      toggleFixed: 'fixed',
      toggleAuto: 'auto',
      name: 'Name',
      role: 'Role',
      dept: 'Department',
      city: 'City',
      status: 'Status',
    },
  )

  const fixedColumns: DataTableColumn<StaffRow>[] = [
    { key: 'name', title: t.name, fixed: 'left', width: 96 },
    { key: 'role', title: t.role, width: 150 },
    { key: 'department', title: t.dept, width: 130 },
    { key: 'city', title: t.city, width: 88 },
    { key: 'status', title: t.status, fixed: 'right', width: 88, align: 'center' },
  ]

  return (
    <section className="demo-section space-y-5">
      <div>
        <h3 className="demo-title">{t.layout}</h3>
        <div className="mb-3 flex gap-2">
          <Button
            type="button"
            size="small"
            variant={layout === 'fixed' ? 'filled' : 'outlined'}
            onClick={() => setLayout('fixed')}
          >
            {t.toggleFixed}
          </Button>
          <Button
            type="button"
            size="small"
            variant={layout === 'auto' ? 'filled' : 'outlined'}
            onClick={() => setLayout('auto')}
          >
            {t.toggleAuto}
          </Button>
        </div>
        <DataTable
          columns={fixedColumns.slice(0, 3)}
          data={STAFF_ROWS.slice(0, 3)}
          tableLayout={layout}
          bordered
        />
      </div>

      <div>
        <h3 className="demo-title">{t.fixed}</h3>
        <DataTable
          columns={fixedColumns}
          data={STAFF_ROWS}
          height={220}
          fixedHeader
          tableLayout="fixed"
          striped
        />
      </div>
    </section>
  )
}
