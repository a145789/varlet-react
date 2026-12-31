import type { ReactNode } from 'react'
import { Pagination } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  simple: '简约模式',
  basic: '普通模式',
  basicUsage: '基本使用',
  hideSize: '隐藏 size 切换器',
  showTotal: '显示总数',
  disabled: '禁用',
  quickJumper: '快速跳转',
  totalLabel: (total: number): string => `共 ${total} 条`,
}

const EN = {
  simple: 'Simple Mode',
  basic: 'Basic Mode',
  basicUsage: 'Basic Usage',
  hideSize: 'Hide Size Changer',
  showTotal: 'Show Total',
  disabled: 'Disabled',
  quickJumper: 'Quick Jumper',
  totalLabel: (total: number): string => `${total} items`,
}

export default function PaginationBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.simple}</h3>
      </section>
      <section className="demo-section">
        <h3 className="demo-title">{t.basicUsage}</h3>
        <Pagination simple defaultCurrent={1} total={20} showSizeChanger />
      </section>
      <section className="demo-section">
        <h3 className="demo-title">{t.hideSize}</h3>
        <Pagination simple defaultCurrent={1} total={20} showSizeChanger={false} />
      </section>
      <section className="demo-section">
        <h3 className="demo-title">{t.showTotal}</h3>
        <Pagination
          simple
          defaultCurrent={1}
          total={20}
          showSizeChanger={false}
          showTotal={(total) => t.totalLabel(total)}
        />
      </section>
      <section className="demo-section">
        <h3 className="demo-title">{t.disabled}</h3>
        <Pagination simple defaultCurrent={1} total={20} showSizeChanger disabled />
      </section>

      <section className="demo-section mt-2">
        <h3 className="demo-title">{t.basic}</h3>
      </section>
      <section className="demo-section">
        <h3 className="demo-title">{t.basicUsage}</h3>
        <Pagination simple={false} defaultCurrent={1} total={20} showSizeChanger />
      </section>
      <section className="demo-section">
        <h3 className="demo-title">{t.hideSize}</h3>
        <Pagination simple={false} defaultCurrent={1} total={20} showSizeChanger={false} />
      </section>
      <section className="demo-section">
        <h3 className="demo-title">{t.showTotal}</h3>
        <Pagination
          simple={false}
          defaultCurrent={1}
          total={20}
          showSizeChanger={false}
          showTotal={(total) => t.totalLabel(total)}
        />
      </section>
      <section className="demo-section">
        <h3 className="demo-title">{t.disabled}</h3>
        <Pagination simple={false} defaultCurrent={1} total={20} showSizeChanger disabled />
      </section>
      <section className="demo-section">
        <h3 className="demo-title">{t.quickJumper}</h3>
        <Pagination
          simple={false}
          defaultCurrent={1}
          total={20}
          showSizeChanger={false}
          showQuickJumper
        />
      </section>
    </div>
  )
}
