import type { ReactNode } from 'react'
import { Button, Icon, Space, snackbar } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '函数调用',
  basicUsage: '基本使用',
  duration: '显示时长（1s）',
  bottomDisplay: '底部显示',
  verticalAction: '垂直排列',
  custom: '自定义图标与操作',
  clear: '清空消息条',
  text: '这是一个消息条！！',
  customText: 'Hello, Varlet',
  close: '关闭',
  undo: '撤销',
}

const en = {
  sectionTitle: 'Function Call',
  basicUsage: 'Basic Usage',
  duration: 'Display Duration (1s)',
  bottomDisplay: 'Bottom Display',
  verticalAction: 'Multi-Line Action',
  custom: 'Custom Icon & Action',
  clear: 'Clear Active',
  text: "Hello, I'm a snackbar",
  customText: 'Hello, Varlet',
  close: 'Close',
  undo: 'Undo',
}

export default function SnackbarBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)

  function openCustom(): void {
    const handle = snackbar.open({
      content: (
        <span className="inline-flex items-center gap-2">
          <Icon name="heart" size={18} />
          <span>{t.customText}</span>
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
        <Button
          color="warning"
          block
          onClick={() =>
            snackbar.open({
              content: t.text,
              vertical: true,
              action: (
                <Button size="mini" variant="text" color="primary" onClick={() => snackbar.clear()}>
                  {t.undo}
                </Button>
              ),
            })
          }
        >
          {t.verticalAction}
        </Button>
        <Button color="warning" block onClick={openCustom}>
          {t.custom}
        </Button>
        <Button variant="outlined" color="default" block onClick={() => snackbar.clear()}>
          {t.clear}
        </Button>
      </Space>
    </section>
  )
}
