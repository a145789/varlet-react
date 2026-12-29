import { useState } from 'react'
import type { ReactNode } from 'react'
import { Code } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const SAMPLE_CODE = `import { Button } from 'varlet-react'

export function App() {
  return <Button color="primary">Hello Varlet React</Button>
}`

const LONG_LINE = `const message = 'This is a long code snippet demonstrating wordWrap and maxHeight scrolling inside the MD3 Code block component.'`

const zh = {
  basic: '基础用法与行号',
  wrap: '自动换行与最大高度',
  copiedPrefix: '最近复制字符数：',
}

const en = {
  basic: 'Basic Usage & Line Numbers',
  wrap: 'Word Wrap & Max Height',
  copiedPrefix: 'Last copied length: ',
}

export default function CodeBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [copiedLen, setCopiedLen] = useState<number | null>(null)

  return (
    <section className="demo-section space-y-5">
      <div>
        <h3 className="demo-title">{t.basic}</h3>
        <Code
          language="tsx"
          showLineNumbers
          code={SAMPLE_CODE}
          onCopy={(text) => setCopiedLen(text.length)}
        />
        {copiedLen !== null && (
          <p className="demo-status mt-2">
            {t.copiedPrefix}
            {copiedLen}
          </p>
        )}
      </div>

      <div>
        <h3 className="demo-title">{t.wrap}</h3>
        <Code language="ts" wordWrap maxHeight={96} code={LONG_LINE} />
      </div>
    </section>
  )
}
