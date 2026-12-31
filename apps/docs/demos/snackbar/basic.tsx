import type { ReactNode } from 'react'
import { Button, Icon, Space, snackbar } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '函数调用',
  basicUsage: '基本使用',
  duration: '显示时长',
  bottomDisplay: '底部显示',
  custom: '自定义',
  text: '这是一个消息条！！',
  close: '关闭',
}

const en = {
  sectionTitle: 'Function Call',
  basicUsage: 'Basic Usage',
  duration: 'Display Duration',
  bottomDisplay: 'Bottom Display',
  custom: 'Custom',
  text: "Hello, I'm a snackbar",
  close: 'Close',
}

export default function SnackbarBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)

  function openCustom(): void {
    const handle = snackbar.open({
      content: (
        <span className="inline-flex items-center gap-2">
          <Icon name="heart" size={18} />
          <span>Hello, Varlet</span>
        </span>
      ),
      action: (
        <Button size="mini" variant="text" color="primary" onClick={() => handle.close()}>
          {t.close}
        </Button>
      ),
    })
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Space direction="column" size={11}>
        <Button color="warning" block onClick={() => snackbar.open(t.text)}>
          {t.basicUsage}
        </Button>
        <Button
          color="warning"
          block
          onClick={() => snackbar.open({ content: t.text, duration: 1000 })}
        >
          {t.duration}
        </Button>
        <Button
          color="warning"
          block
          onClick={() => snackbar.open({ content: t.text, position: 'bottom' })}
        >
          {t.bottomDisplay}
        </Button>
        <Button color="warning" block onClick={openCustom}>
          {t.custom}
        </Button>
      </Space>
    </section>
  )
}
