import { useState } from 'react'
import type { ReactNode } from 'react'
import { DataTable, Pagination } from '@clencat/varlet-react'
import type { DataTableColumn } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

interface Staff extends Record<string, unknown> {
  id: number
  name: string
  role: string
  status: string
}

const ZH = {
  basicUsage: '基本使用',
  customRender: '自定义列渲染',
  customHeader: '自定义表头',
  localPagination: '前端分页',
  selection: '选择列',
  selectedRows: '已选行',
  name: '姓名',
  role: '角色',
  status: '状态',
  admin: '管理员',
  maintainer: '维护者',
  designer: '设计师',
  reviewer: '评审',
  engineer: '工程师',
  operator: '操作员',
  online: '在线',
  offline: '离线',
  busy: '忙碌',
  user: '用户',
}

const EN = {
  basicUsage: 'Basic Usage',
  customRender: 'Custom Column Render',
  customHeader: 'Custom Header',
  localPagination: 'Frontend Pagination',
  selection: 'Selection',
  selectedRows: 'Selected Rows',
  name: 'Name',
  role: 'Role',
  status: 'Status',
  admin: 'Admin',
  maintainer: 'Maintainer',
  designer: 'Designer',
  reviewer: 'Reviewer',
  engineer: 'Engineer',
  operator: 'Operator',
  online: 'Online',
  offline: 'Offline',
  busy: 'Busy',
  user: 'User',
}

export default function DataTableBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [selectedKeys, setSelectedKeys] = useState<(string | number)[]>([1, 3])
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(5)

  const data: Staff[] = [
    { id: 1, name: 'Ada', role: t.admin, status: t.online },
    { id: 2, name: 'Linus', role: t.maintainer, status: t.offline },
    { id: 3, name: 'Taylor', role: t.designer, status: t.online },
    { id: 4, name: 'Evan', role: t.reviewer, status: t.busy },
  ]

  const manyRows: Staff[] = Array.from({ length: 24 }, (_, index) => ({
    id: index + 1,
    name: `${t.user} ${index + 1}`,
    role: index % 2 === 0 ? t.engineer : t.operator,
    status: index % 3 === 0 ? t.online : t.offline,
  }))

  const columns: DataTableColumn<Staff>[] = [
    { key: 'name', title: t.name },
    { key: 'role', title: t.role },
    { key: 'status', title: t.status },
  ]

  const renderColumns: DataTableColumn<Staff>[] = [
    { key: 'name', title: t.name },
    {
      key: 'status',
      title: t.status,
      render: (value) => (
        <span className={value === t.online ? 'text-success' : 'text-on-surface-variant/60'}>
          {String(value)}
        </span>
      ),
    },
  ]

  const customHeaderColumns: DataTableColumn<Staff>[] = [
    { key: 'name', title: <span className="text-primary">{t.name}</span> },
    { key: 'role', title: <span className="text-success">{t.role}</span> },
    { key: 'status', title: <span className="text-warning">{t.status}</span> },
  ]

  const pageData = manyRows.slice((page - 1) * pageSize, page * pageSize)
  const selectedRowNames = data
    .filter((row) => selectedKeys.includes(row.id))
    .map((row) => row.name)
    .join(', ')

  return (
    <div className="space-y-6">
      <section className="demo-section">
        <h3 className="demo-title">{t.basicUsage}</h3>
        <DataTable columns={columns} data={data} />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.customRender}</h3>
        <DataTable columns={renderColumns} data={data} />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.customHeader}</h3>
        <DataTable columns={customHeaderColumns} data={data} />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.localPagination}</h3>
        <DataTable
          columns={columns}
          data={pageData}
          pagination={
            <Pagination
              total={manyRows.length}
              current={page}
              size={pageSize}
              sizeOption={[5, 10]}
              showSizeChanger
              onChange={(nextPage, nextSize) => {
                setPage(nextPage)
                setPageSize(nextSize)
              }}
            />
          }
        />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.selection}</h3>
        <DataTable
          columns={columns}
          data={data}
          selectable
          selectedRowKeys={selectedKeys}
          onSelectedRowKeysChange={(keys) => setSelectedKeys(keys)}
        />
        <div className="mt-2 text-sm text-on-surface-variant">
          {t.selectedRows}: {selectedRowNames || '-'}
        </div>
      </section>
    </div>
  )
}
