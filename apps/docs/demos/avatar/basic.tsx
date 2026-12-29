import { useState } from 'react'
import type { ReactNode } from 'react'
import { Avatar, Input, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const AVATAR_IMAGE = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#6750A4"/><stop offset="100%" stop-color="#D0BCFF"/></linearGradient></defs><rect width="120" height="120" fill="url(#g)"/><circle cx="60" cy="46" r="20" fill="#fff" fill-opacity="0.92"/><path d="M24 106c4-22 20-34 36-34s32 12 36 34" fill="#fff" fill-opacity="0.92"/></svg>`,
)}`

const ZH = {
  imageTitle: '图片与文字自适应',
  placeholder: '输入文字预览',
}

const EN = {
  imageTitle: 'Image & Adaptive Text',
  placeholder: 'Type text to preview',
}

export default function AvatarBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [text, setText] = useState('VARLET')

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.imageTitle}</h3>
      <Space align="center" size={[12, 12]}>
        <Avatar src={AVATAR_IMAGE} alt="Varlet" />
        <Avatar>{text}</Avatar>
        <Avatar round={false}>{text}</Avatar>
      </Space>
      <Input
        value={text}
        onValueChange={setText}
        variant="outlined"
        size="small"
        placeholder={t.placeholder}
      />
    </section>
  )
}
