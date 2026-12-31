import { useState } from 'react'
import type { ReactNode } from 'react'
import { Avatar, Input, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  fontSize: '文字自适应',
}

const EN = {
  fontSize: 'Text Adaptive',
}

export default function AvatarBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [text, setText] = useState('VARLET')

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.fontSize}</h3>
      <Space direction="column" size={12}>
        <Space align="center" size={[12, 12]}>
          <Avatar>{text}</Avatar>
          <Avatar round={false}>{text}</Avatar>
        </Space>
        <Input value={text} onValueChange={setText} variant="outlined" size="small" />
      </Space>
    </section>
  )
}
