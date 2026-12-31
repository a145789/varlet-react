import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Overlay, snackbar } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '点击事件',
  clickOverlay: '点击遮罩层',
}

const en = {
  sectionTitle: 'Click Event',
  clickOverlay: 'Click Overlay',
}

export default function OverlayOptionsDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [clickOpen, setClickOpen] = useState(false)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Button color="primary" block onClick={() => setClickOpen(true)}>
        {t.clickOverlay}
      </Button>
      <Overlay
        open={clickOpen}
        onOpenChange={setClickOpen}
        onClick={() => snackbar.success('click')}
      />
    </section>
  )
}
