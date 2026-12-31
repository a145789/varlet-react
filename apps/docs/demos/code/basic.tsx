import type { ReactNode } from 'react'
import { Code, Space, snackbar } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  basic: '基本使用',
  wrap: '自动换行',
  copied: '已复制',
}

const en = {
  basic: 'Basic Usage',
  wrap: 'Word Wrap',
  copied: 'Copied',
}

export default function CodeBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.basic}</h3>
        <Space direction="column" size={12}>
          <Code
            language="javascript"
            code="console.log('Hello Varlet UI')"
            onCopy={() => snackbar.success(t.copied)}
          />
          <Code
            language="python"
            code="print('Hello Varlet UI')"
            onCopy={() => snackbar.success(t.copied)}
          />
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.wrap}</h3>
        <Code
          language="javascript"
          wordWrap
          code="console.log('Hello Varlet UI');console.log('Hello Varlet UI');"
          onCopy={() => snackbar.success(t.copied)}
        />
      </section>
    </div>
  )
}
