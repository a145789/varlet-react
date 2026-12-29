import { useState } from 'react'
import type { ReactNode } from 'react'
import { Pagination } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  basic: '基础分页',
  full: '条数切换与快速跳转',
  simple: '简洁模式',
  disabled: '禁用状态',
  totalLabel: (total: number, range: readonly [number, number]): string =>
    `共 ${total} 条（第 ${range[0]}-${range[1]} 条）`,
}

const en = {
  basic: 'Basic Pagination',
  full: 'Size Changer & Quick Jumper',
  simple: 'Simple Mode',
  disabled: 'Disabled',
  totalLabel: (total: number, range: readonly [number, number]): string =>
    `${range[0]}-${range[1]} of ${total}`,
}

export default function PaginationBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [current, setCurrent] = useState(2)
  const [size, setSize] = useState(10)

  return (
    <section className="demo-section space-y-5">
      <div>
        <h3 className="demo-title">{t.basic}</h3>
        <Pagination total={60} defaultSize={10} />
      </div>

      <div>
        <h3 className="demo-title">{t.full}</h3>
        <Pagination
          total={120}
          current={current}
          size={size}
          showSizeChanger
          showQuickJumper
          showTotal={t.totalLabel}
          onCurrentChange={setCurrent}
          onSizeChange={setSize}
        />
      </div>

      <div>
        <h3 className="demo-title">{t.simple}</h3>
        <Pagination total={50} defaultSize={10} simple />
      </div>

      <div>
        <h3 className="demo-title">{t.disabled}</h3>
        <Pagination total={40} defaultSize={10} disabled />
      </div>
    </section>
  )
}
