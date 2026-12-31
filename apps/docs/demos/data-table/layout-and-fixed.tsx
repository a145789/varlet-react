import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, DataTable, Space } from '@clencat/varlet-react'
import type { DataTableColumn, DataTableTableLayout } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

interface StaffRow extends Record<string, unknown> {
  id: number
  name: string
  role: string
  department: string
  location: string
  status: string
}

const ZH = {
  fixedHeaderAndColumns: '固定表头/列',
  layout: '表格布局',
  name: '姓名',
  role: '角色',
  department: '部门',
  city: '城市',
  status: '状态',
  user: '用户',
  lead: '负责人',
  platform: '平台',
  experience: '体验',
  infrastructure: '基础设施',
  online: '在线',
  offline: '离线',
  busy: '忙碌',
}

const EN = {
  fixedHeaderAndColumns: 'Fixed Header / Columns',
  layout: 'Table Layout',
  name: 'Name',
  role: 'Role',
  department: 'Dept',
  city: 'City',
  status: 'Status',
  user: 'User',
  lead: 'Lead',
  platform: 'Platform',
  experience: 'Exp',
  infrastructure: 'Infra',
  online: 'Online',
  offline: 'Offline',
  busy: 'Busy',
}

export default function DataTableLayoutAndFixedDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [layout, setLayout] = useState<DataTableTableLayout>('fixed')

  const scrollColumns: DataTableColumn<StaffRow>[] = [
    { key: 'name', title: t.name, fixed: 'left', width: 104 },
    { key: 'role', title: t.role, width: 126 },
    { key: 'department', title: t.department, width: 120 },
    { key: 'location', title: t.city, width: 100 },
    { key: 'status', title: t.status, fixed: 'right', width: 96 },
  ]

  const scrollData: StaffRow[] = Array.from({ length: 24 }, (_, index) => ({
    id: index + 1,
    name: `${t.user} ${index + 1}`,
    role: index % 2 === 0 ? `FE ${t.lead}` : t.platform,
    department: index % 2 === 0 ? t.experience : t.infrastructure,
    location: ['HZ', 'SH', 'SZ'][index % 3] ?? 'HZ',
    status: index % 3 === 0 ? t.online : index % 3 === 1 ? t.offline : t.busy,
  }))

  return (
    <div className="space-y-6">
      <section className="demo-section">
        <h3 className="demo-title">{t.fixedHeaderAndColumns}</h3>
        <DataTable
          columns={scrollColumns}
          data={scrollData}
          height={320}
          fixedHeader
          tableLayout="fixed"
        />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.layout}</h3>
        <Space className="mb-3" size={8}>
          <Button
            size="small"
            color={layout === 'fixed' ? 'primary' : 'default'}
            variant={layout === 'fixed' ? 'filled' : 'outlined'}
            onClick={() => setLayout('fixed')}
          >
            fixed
          </Button>
          <Button
            size="small"
            color={layout === 'auto' ? 'primary' : 'default'}
            variant={layout === 'auto' ? 'filled' : 'outlined'}
            onClick={() => setLayout('auto')}
          >
            auto
          </Button>
        </Space>
        <DataTable
          columns={scrollColumns.slice(0, 3)}
          data={scrollData.slice(0, 3)}
          tableLayout={layout}
          bordered
        />
      </section>
    </div>
  )
}
