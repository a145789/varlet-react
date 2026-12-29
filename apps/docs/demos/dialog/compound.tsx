import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Cell, Dialog, Icon, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '自定义插槽与复合组件',
  customSlots: '自定义插槽',
  compoundTrigger: '复合组件 Dialog.Root',
  message: '兰亭临帖，行书如行云流水。',
  customLayout: '自定义布局',
  compoundDesc:
    '自由组合 Dialog.Root、Trigger、Portal、Backdrop、Popup、Title、Description 与 Close。',
  close: '关闭',
}

const en = {
  sectionTitle: 'Custom Slots & Compound API',
  customSlots: 'Custom Slots',
  compoundTrigger: 'Compound Dialog.Root',
  message: "Don't wanna see no blood, don't be a macho man.",
  customLayout: 'Custom Layout',
  compoundDesc:
    'Compose Dialog.Root, Trigger, Portal, Backdrop, Popup, Title, Description, and Close for complete control.',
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
                <Dialog.Title>{t.customLayout}</Dialog.Title>
                <Dialog.Description className="mt-2">{t.compoundDesc}</Dialog.Description>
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
        title={
          <span className="inline-flex items-center gap-2 text-primary">
            <Icon name="information" size={24} />
          </span>
        }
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
