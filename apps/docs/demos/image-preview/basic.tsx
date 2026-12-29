import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, ImagePreview, Space, imagePreview } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const IMAGES = [
  'https://varletjs.org/varlet/cat.jpg',
  'https://varletjs.org/varlet/cat2.jpg',
  'https://varletjs.org/varlet/cat3.jpg',
]

const zh = {
  sectionTitle: '基础与函数式调用',
  declarative: '组件调用',
  imperative: '函数调用',
  withClose: '显示关闭按钮',
  tip: '支持滚轮 / 双击缩放、左右滑动与 Esc / 方向键切换。',
}

const en = {
  sectionTitle: 'Declarative & Imperative Preview',
  declarative: 'Declarative Preview',
  imperative: 'Imperative Call',
  withClose: 'With Close Button',
  tip: 'Supports wheel / double-tap zoom, drag swipe, and Esc / Arrow keys.',
}

export default function ImagePreviewBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [open, setOpen] = useState(false)

  return (
    <section className="demo-section space-y-3">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Space wrap>
        <Button color="primary" onClick={() => setOpen(true)}>
          {t.declarative}
        </Button>
        <Button
          variant="tonal"
          onClick={() => imagePreview.open({ images: IMAGES, initialIndex: 1 })}
        >
          {t.imperative}
        </Button>
        <Button
          variant="outlined"
          onClick={() => imagePreview.open({ images: IMAGES, closeable: true })}
        >
          {t.withClose}
        </Button>
      </Space>
      <p className="demo-status">{t.tip}</p>

      <ImagePreview open={open} onOpenChange={setOpen} images={IMAGES} closeable />
    </section>
  )
}
