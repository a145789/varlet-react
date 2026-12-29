import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Overlay, Space, snackbar } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '点击事件与高级选项',
  clickOverlay: '点击遮罩层事件',
  noClickClose: '禁用点击关闭（closeOnClick=false）',
  noScrollLock: '不锁定滚动 & 自定义层级',
  clickedMsg: 'click',
  lockedHint: '已禁用点击遮罩层关闭，请点击下方按钮关闭。',
  scrollHint: 'lockScroll={false}，背景页面仍可滚动（zIndex: 1200）。',
  close: '关闭',
}

const en = {
  sectionTitle: 'Click Event & Options',
  clickOverlay: 'Click Overlay Event',
  noClickClose: 'Disable Click Close',
  noScrollLock: 'Unlock Scroll & Custom zIndex',
  clickedMsg: 'click',
  lockedHint: 'Backdrop click is disabled. Use the button below to dismiss.',
  scrollHint: 'lockScroll={false} allows background scrolling (zIndex: 1200).',
  close: 'Close',
}

export default function OverlayOptionsDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [clickOpen, setClickOpen] = useState(false)
  const [lockedOpen, setLockedOpen] = useState(false)
  const [unlockedOpen, setUnlockedOpen] = useState(false)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Space direction="column" size={11}>
        <Button color="primary" block onClick={() => setClickOpen(true)}>
          {t.clickOverlay}
        </Button>
        <Button variant="outlined" color="warning" block onClick={() => setLockedOpen(true)}>
          {t.noClickClose}
        </Button>
        <Button variant="tonal" color="primary" block onClick={() => setUnlockedOpen(true)}>
          {t.noScrollLock}
        </Button>
      </Space>

      <Overlay
        open={clickOpen}
        onOpenChange={setClickOpen}
        onClick={() => snackbar.success(t.clickedMsg)}
      />

      <Overlay open={lockedOpen} onOpenChange={setLockedOpen} closeOnClick={false}>
        <div className="w-[300px] max-w-[calc(100vw-32px)] rounded-[28px] bg-surface-container-highest p-6 text-on-surface shadow-lg">
          <p className="m-0 text-sm leading-relaxed">{t.lockedHint}</p>
          <div className="mt-4 flex justify-end">
            <Button variant="text" color="primary" onClick={() => setLockedOpen(false)}>
              {t.close}
            </Button>
          </div>
        </div>
      </Overlay>

      <Overlay
        open={unlockedOpen}
        onOpenChange={setUnlockedOpen}
        lockScroll={false}
        zIndex={1200}
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.32)' }}
      >
        <div className="w-[300px] max-w-[calc(100vw-32px)] rounded-[28px] bg-surface-container-highest p-6 text-on-surface shadow-lg">
          <p className="m-0 text-sm leading-relaxed">{t.scrollHint}</p>
          <div className="mt-4 flex justify-end">
            <Button variant="text" color="primary" onClick={() => setUnlockedOpen(false)}>
              {t.close}
            </Button>
          </div>
        </div>
      </Overlay>
    </section>
  )
}
