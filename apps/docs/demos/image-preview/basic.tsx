import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, ImagePreview, Space, imagePreview, snackbar } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const IMAGES = ['https://varletjs.org/varlet/cat.jpg', 'https://varletjs.org/varlet/cat2.jpg']
const SINGLE_IMAGE = ['https://varletjs.org/varlet/cat.jpg']

const zh = {
  functionCall: '函数调用',
  componentCall: '组件调用',
  preview: '基本使用',
  callback: '处理回调函数',
  basicUse: '基本使用',
  initialPosition: '指定初始位置',
  closeable: '展示关闭按钮',
  closeEvent: '监听关闭事件',
  shutdownEvent: '触发了关闭事件。',
}

const en = {
  functionCall: 'Function Call',
  componentCall: 'Component Call',
  preview: 'Basic usage',
  callback: 'Handle callback function',
  basicUse: 'Basic usage',
  initialPosition: 'Specify initial position',
  closeable: 'Display the close button',
  closeEvent: 'Listen for close event',
  shutdownEvent: 'The shutdown event was triggered.',
}

export default function ImagePreviewBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [show, setShow] = useState(false)
  const [currentShow, setCurrentShow] = useState(false)
  const [closeShow, setCloseShow] = useState(false)
  const [closeEventShow, setCloseEventShow] = useState(false)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.functionCall}</h3>
        <Space direction="column" size={14}>
          <Button color="primary" block onClick={() => imagePreview.open({ images: SINGLE_IMAGE })}>
            {t.preview}
          </Button>
          <Button
            color="primary"
            block
            onClick={() =>
              imagePreview.open({
                images: IMAGES,
                onChange: (index) => snackbar.open(String(index)),
              })
            }
          >
            {t.callback}
          </Button>
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.componentCall}</h3>
        <Space direction="column" size={14}>
          <Button color="warning" block onClick={() => setShow(true)}>
            {t.basicUse}
          </Button>
          <Button color="warning" block onClick={() => setCurrentShow(true)}>
            {t.initialPosition}
          </Button>
          <Button color="warning" block onClick={() => setCloseShow(true)}>
            {t.closeable}
          </Button>
          <Button color="warning" block onClick={() => setCloseEventShow(true)}>
            {t.closeEvent}
          </Button>
        </Space>
      </section>

      <ImagePreview open={show} onOpenChange={setShow} images={SINGLE_IMAGE} />
      <ImagePreview
        open={currentShow}
        onOpenChange={setCurrentShow}
        images={IMAGES}
        initialIndex={1}
      />
      <ImagePreview open={closeShow} onOpenChange={setCloseShow} images={IMAGES} closeable />
      <ImagePreview
        open={closeEventShow}
        onOpenChange={setCloseEventShow}
        images={IMAGES}
        onClose={() => snackbar.open({ content: t.shutdownEvent, duration: 1000 })}
      />
    </div>
  )
}
