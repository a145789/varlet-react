import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Dialog, Space, snackbar } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '组件调用',
  basicUsage: '基本使用',
  customActionButtons: '自定义操作按钮',
  title: '兰亭序',
  message: '兰亭临帖 行书如行云流水',
}

const en = {
  sectionTitle: 'Component Call',
  basicUsage: 'Basic Usage',
  customActionButtons: 'Custom Action Buttons',
  title: 'Beat It',
  message: "Don't Wanna See No Blood, Don't Be A Macho Man",
}

export default function DialogBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [basicOpen, setBasicOpen] = useState(false)
  const [customOpen, setCustomOpen] = useState(false)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Space direction="column" size={11}>
        <Button color="warning" block onClick={() => setBasicOpen(true)}>
          {t.basicUsage}
        </Button>
        <Button color="warning" block onClick={() => setCustomOpen(true)}>
          {t.customActionButtons}
        </Button>
      </Space>

      <Dialog
        open={basicOpen}
        onOpenChange={setBasicOpen}
        title={t.title}
        message={t.message}
        onConfirm={() => snackbar.success('confirm')}
        onCancel={() => snackbar.danger('cancel')}
        onClose={() => snackbar.info('closed')}
      />

      <Dialog
        open={customOpen}
        onOpenChange={setCustomOpen}
        title={t.title}
        message={t.message}
        confirmButtonProps={{ color: 'primary', variant: 'filled' }}
        cancelButtonProps={{ color: 'primary', variant: 'outlined' }}
      />
    </section>
  )
}
