import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Icon, Snackbar, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '组件调用',
  basicUsage: '基本使用',
  multiLine: '垂直排列',
  bottomDisplay: '底部显示',
  longDuration: '显示时长',
  customIcon: '自定义图标',
  text: '这是一个消息条！！',
  close: '关闭',
}

const en = {
  sectionTitle: 'Component Call',
  basicUsage: 'Basic Usage',
  multiLine: 'Multi-Line',
  bottomDisplay: 'Bottom Display',
  longDuration: 'Display Duration',
  customIcon: 'Custom Icon',
  text: "Hello, I'm a snackbar",
  close: 'Close',
}

type ActiveKey = 'basic' | 'vertical' | 'bottom' | 'duration' | 'icon' | null

export default function SnackbarDeclarativeDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [active, setActive] = useState<ActiveKey>(null)

  function toggle(key: Exclude<ActiveKey, null>): void {
    setActive((prev) => (prev === key ? null : key))
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Space direction="column" size={11}>
        <Button color="primary" block onClick={() => toggle('basic')}>
          {t.basicUsage}
        </Button>
        <Button color="primary" block onClick={() => toggle('vertical')}>
          {t.multiLine}
        </Button>
        <Button color="primary" block onClick={() => toggle('bottom')}>
          {t.bottomDisplay}
        </Button>
        <Button color="primary" block onClick={() => toggle('duration')}>
          {t.longDuration}
        </Button>
        <Button color="primary" block onClick={() => toggle('icon')}>
          {t.customIcon}
        </Button>
      </Space>

      <Snackbar
        open={active === 'basic'}
        onOpenChange={(next) => !next && setActive(null)}
        content={t.text}
      />

      <Snackbar
        open={active === 'vertical'}
        onOpenChange={(next) => !next && setActive(null)}
        vertical
        content={t.text}
        action={
          <Button size="mini" variant="text" color="primary" onClick={() => setActive(null)}>
            {t.close}
          </Button>
        }
      />

      <Snackbar
        open={active === 'bottom'}
        onOpenChange={(next) => !next && setActive(null)}
        position="bottom"
        type="success"
        content={t.text}
        action={
          <Button size="mini" variant="text" color="default" onClick={() => setActive(null)}>
            {t.close}
          </Button>
        }
      />

      <Snackbar
        open={active === 'duration'}
        onOpenChange={(next) => !next && setActive(null)}
        duration={10000}
        content={t.text}
      />

      <Snackbar
        open={active === 'icon'}
        onOpenChange={(next) => !next && setActive(null)}
        content={
          <span className="inline-flex items-center gap-2">
            <Icon name="heart-outline" size={18} />
            <span>{t.text}</span>
          </span>
        }
      />
    </section>
  )
}
