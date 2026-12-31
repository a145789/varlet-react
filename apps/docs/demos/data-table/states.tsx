import type { ReactNode } from 'react'
import { DataTable, Icon } from '@clencat/varlet-react'
import type { DataTableColumn } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

interface StaffRow extends Record<string, unknown> {
  id: number
  name: string
  role: string
  status: string
}

const ZH = {
  emptyText: '自定义空内容',
  emptyTip: '暂无匹配数据',
  loading: '加载状态',
  sizes: '尺寸',
  stripedAndBordered: '斑马纹与边框',
  name: '姓名',
  role: '角色',
  status: '状态',
  admin: '管理员',
  maintainer: '维护者',
  designer: '设计师',
  reviewer: '评审',
  online: '在线',
  offline: '离线',
  busy: '忙碌',
}

const EN = {
  emptyText: 'Custom Empty Content',
  emptyTip: 'No matching data',
  loading: 'Loading',
  sizes: 'Sizes',
  stripedAndBordered: 'Striped & Bordered',
  name: 'Name',
  role: 'Role',
  status: 'Status',
  admin: 'Admin',
  maintainer: 'Maintainer',
  designer: 'Designer',
  reviewer: 'Reviewer',
  online: 'Online',
  offline: 'Offline',
  busy: 'Busy',
}

export default function DataTableStatesDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  const columns: DataTableColumn<StaffRow>[] = [
    { key: 'name', title: t.name },
    { key: 'role', title: t.role },
    { key: 'status', title: t.status },
  ]

  const data: StaffRow[] = [
    { id: 1, name: 'Ada', role: t.admin, status: t.online },
    { id: 2, name: 'Linus', role: t.maintainer, status: t.offline },
    { id: 3, name: 'Taylor', role: t.designer, status: t.online },
    { id: 4, name: 'Evan', role: t.reviewer, status: t.busy },
  ]

  return (
    <div className="space-y-6">
      <section className="demo-section">
        <h3 className="demo-title">{t.emptyText}</h3>
        <DataTable
          columns={columns}
          data={[]}
          emptyText={
            <div className="inline-flex items-center gap-2 text-on-surface-variant">
              <Icon name="information" size={24} />
              <span>{t.emptyTip}</span>
            </div>
          }
        />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.loading}</h3>
        <DataTable columns={columns} data={[]} loading />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.sizes}</h3>
        <div className="space-y-3">
          <DataTable columns={columns} data={data} size="small" />
          <DataTable columns={columns} data={data} size="normal" />
          <DataTable columns={columns} data={data} size="large" />
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.stripedAndBordered}</h3>
        <DataTable columns={columns} data={data} striped bordered />
      </section>
    </div>
  )
}
