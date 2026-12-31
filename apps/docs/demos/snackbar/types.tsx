import type { ReactNode } from 'react'
import { Button, Space, snackbar } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: 'Snackbar 类型',
  success: '成功',
  warning: '警告',
  info: '消息',
  error: '错误',
  loading: '加载',
  text: '这是一个消息条！！',
  wait: '等待中...',
  loaded: '加载成功！！',
}

const en = {
  sectionTitle: 'Snackbar Type',
  success: 'Success',
  warning: 'Warning',
  info: 'Info',
  error: 'Error',
  loading: 'Loading',
  text: "Hello, I'm a snackbar",
  wait: 'waiting...',
  loaded: 'Loaded',
}

export default function SnackbarTypesDemo(): ReactNode {
  const t = useDemoLocale(zh, en)

  function openLoading(): void {
    const handle = snackbar.loading(t.wait)
    window.setTimeout(() => {
      handle.close()
      snackbar.success(t.loaded)
    }, 2000)
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Space direction="column" size={11}>
        <Button color="success" block onClick={() => snackbar.success(t.text)}>
          {t.success}
        </Button>
        <Button color="warning" block onClick={() => snackbar.warning(t.text)}>
          {t.warning}
        </Button>
        <Button color="info" block onClick={() => snackbar.info(t.text)}>
          {t.info}
        </Button>
        <Button color="danger" block onClick={() => snackbar.danger(t.text)}>
          {t.error}
        </Button>
        <Button color="primary" block onClick={openLoading}>
          {t.loading}
        </Button>
      </Space>
    </section>
  )
}
