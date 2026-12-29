import { useState } from 'react'
import type { ReactNode } from 'react'
import { Chip, DataTable, Pagination } from 'varlet-react'
import type { DataTableColumn } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

interface Member extends Record<string, unknown> {
  id: number
  name: string
  role: string
  score: number
  status: 'active' | 'pending'
}

const MEMBERS: Member[] = [
  { id: 1, name: 'Alice', role: 'Design', score: 96, status: 'active' },
  { id: 2, name: 'Bob', role: 'Frontend', score: 88, status: 'active' },
  { id: 3, name: 'Charlie', role: 'Backend', score: 92, status: 'pending' },
  { id: 4, name: 'Diana', role: 'QA', score: 85, status: 'active' },
]

const zh = {
  sectionTitle: '排序、多选与分页插槽',
  name: '姓名',
  role: '角色',
  score: '评分',
  status: '状态',
  active: '在线',
  pending: '待审核',
  selectedPrefix: '已选择行 ID：',
  none: '无',
}

const en = {
  sectionTitle: 'Sorting, Selection & Pagination Slot',
  name: 'Name',
  role: 'Role',
  score: 'Score',
  status: 'Status',
  active: 'Active',
  pending: 'Pending',
  selectedPrefix: 'Selected IDs: ',
  none: 'None',
}

export default function DataTableBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [selectedKeys, setSelectedKeys] = useState<(string | number)[]>([])
  const [page, setPage] = useState(1)

  const columns: DataTableColumn<Member>[] = [
    { key: 'name', title: t.name, sortable: true },
    { key: 'role', title: t.role },
    { key: 'score', title: t.score, align: 'right', sortable: true },
    {
      key: 'status',
      title: t.status,
      align: 'center',
      render: (value) => (
        <Chip size="small" color={value === 'active' ? 'success' : 'warning'} variant="tonal">
          {value === 'active' ? t.active : t.pending}
        </Chip>
      ),
    },
  ]

  const pageData = MEMBERS.slice((page - 1) * 2, page * 2)

  return (
    <section className="demo-section space-y-3">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <DataTable
        columns={columns}
        data={pageData}
        selectable
        selectedRowKeys={selectedKeys}
        onSelectedRowKeysChange={(keys) => setSelectedKeys(keys)}
        bordered
        hoverable
        pagination={
          <Pagination
            total={MEMBERS.length}
            current={page}
            size={2}
            simple
            onCurrentChange={setPage}
          />
        }
      />
      <p className="demo-status">
        {t.selectedPrefix}
        {selectedKeys.length > 0 ? selectedKeys.join(', ') : t.none}
      </p>
    </section>
  )
}
