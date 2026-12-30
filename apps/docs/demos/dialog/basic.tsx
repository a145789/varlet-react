import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Dialog, Space, snackbar } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '组件调用',
  basicUsage: '基本使用',
  customActionButtons: '自定义操作按钮',
  centerAlign: '消息居中对齐',
  rightAlign: '消息右对齐',
  title: '兰亭序',
  message: '兰亭临帖，行书如行云流水。',
  confirm: '确认',
  cancel: '取消',
  closed: '已关闭',
}

const en = {
  sectionTitle: 'Component Call',
  basicUsage: 'Basic Usage',
  customActionButtons: 'Custom Action Buttons',
  centerAlign: 'Centered Message',
  rightAlign: 'Right-Aligned Message',
  title: 'Beat It',
  message: "Don't wanna see no blood, don't be a macho man.",
  confirm: 'confirm',
  cancel: 'cancel',
  closed: 'closed',
}

export default function DialogBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [basicOpen, setBasicOpen] = useState(false)
  const [customOpen, setCustomOpen] = useState(false)
  const [centerOpen, setCenterOpen] = useState(false)
  const [rightOpen, setRightOpen] = useState(false)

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
        <Button color="warning" block onClick={() => setCenterOpen(true)}>
          {t.centerAlign}
        </Button>
        <Button color="warning" block onClick={() => setRightOpen(true)}>
          {t.rightAlign}
        </Button>
      </Space>

      <Dialog
        open={basicOpen}
        onOpenChange={setBasicOpen}
        title={t.title}
        message={t.message}
        showCloseButton
        onConfirm={() => snackbar.success(t.confirm)}
        onCancel={() => snackbar.danger(t.cancel)}
        onClose={() => snackbar.info(t.closed)}
      />

      <Dialog
        open={customOpen}
        onOpenChange={setCustomOpen}
        title={t.title}
        message={t.message}
        confirmButtonProps={{ color: 'primary', variant: 'filled' }}
        cancelButtonProps={{ color: 'primary', variant: 'outlined' }}
      />

      <Dialog
        open={centerOpen}
        onOpenChange={setCenterOpen}
        title={t.title}
        message={t.message}
        messageAlign="center"
      />

      <Dialog
        open={rightOpen}
        onOpenChange={setRightOpen}
        title={t.title}
        message={t.message}
        messageAlign="right"
      />
    </section>
  )
}
