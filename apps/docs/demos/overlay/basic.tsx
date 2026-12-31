import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Overlay } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '基本使用',
  showOverlay: '显示遮罩层',
}

const en = {
  sectionTitle: 'Basic Usage',
  showOverlay: 'Show Overlay',
}

export default function OverlayBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [open, setOpen] = useState(false)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Button color="primary" block onClick={() => setOpen(true)}>
        {t.showOverlay}
      </Button>
      <Overlay open={open} onOpenChange={setOpen} />
    </section>
  )
}
