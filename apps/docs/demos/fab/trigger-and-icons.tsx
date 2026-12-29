import type { ReactNode } from 'react'
import { Button, Fab, Icon } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '悬停触发、自定义图标与禁用',
  hint: '左侧悬停展开，右侧为禁用状态。',
  mail: '邮件',
  chat: '聊天',
}

const EN = {
  title: 'Hover Trigger, Custom Icons & Disabled',
  hint: 'Hover the left FAB; right FAB is disabled.',
  mail: 'Mail',
  chat: 'Chat',
}

export default function FabTriggerAndIconsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="relative h-52 w-full rounded-xl border border-outline/20 bg-surface-container-low p-4">
        <p className="demo-status">{t.hint}</p>
        <Fab
          fixed={false}
          className="absolute bottom-4 left-4"
          trigger="hover"
          color="success"
          inactiveIcon={<Icon name="menu" size={22} />}
          activeIcon={<Icon name="window-close" size={22} />}
        >
          <Button shape="round" color="info" size="small" aria-label={t.mail}>
            <Icon name="email-outline" size={18} />
          </Button>
          <Button shape="round" color="primary" size="small" aria-label={t.chat}>
            <Icon name="chat-processing-outline" size={18} />
          </Button>
        </Fab>
        <Fab fixed={false} className="absolute bottom-4 right-4" disabled />
      </div>
    </section>
  )
}
