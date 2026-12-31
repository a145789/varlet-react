import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Cell, Dialog, Icon, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '自定义插槽',
  customSlots: '自定义插槽',
  compoundTrigger: '复合组件 Dialog.Root',
  title: '兰亭序',
  message: '兰亭临帖 行书如行云流水',
  close: '关闭',
}

const en = {
  sectionTitle: 'Custom Slots',
  customSlots: 'Custom Slots',
  compoundTrigger: 'Dialog.Root',
  title: 'Beat It',
  message: "Don't Wanna See No Blood, Don't Be A Macho Man",
  close: 'Close',
}

export default function DialogCompoundDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [slotOpen, setSlotOpen] = useState(false)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Space direction="column" size={11}>
        <Button color="warning" block onClick={() => setSlotOpen(true)}>
          {t.customSlots}
        </Button>

        <Dialog.Root>
          <Dialog.Trigger
            render={
              <Button variant="outlined" color="primary" block>
                {t.compoundTrigger}
              </Button>
            }
          />
          <Dialog.Portal>
            <Dialog.Backdrop />
            <Dialog.Viewport className="fixed inset-0 z-1001 flex items-center justify-center p-6">
              <Dialog.Popup className="p-6">
                <Dialog.Title>{t.title}</Dialog.Title>
                <Dialog.Description className="mt-2">{t.message}</Dialog.Description>
                <div className="mt-5 flex justify-end gap-2">
                  <Dialog.Close
                    render={
                      <Button variant="text" color="primary">
                        {t.close}
                      </Button>
                    }
                  />
                </div>
              </Dialog.Popup>
            </Dialog.Viewport>
          </Dialog.Portal>
        </Dialog.Root>
      </Space>

      <Dialog
        open={slotOpen}
        onOpenChange={setSlotOpen}
        title={<Icon name="information" size={24} className="text-primary" />}
      >
        <div className="-mx-6">
          <Cell title={t.message} border />
          <Cell title={t.message} border />
          <Cell title={t.message} />
        </div>
      </Dialog>
    </section>
  )
}
