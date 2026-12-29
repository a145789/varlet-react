import type { ReactNode } from 'react'
import { Icon, Tabs } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function TabsVerticalDemo(): ReactNode {
  const t = useDemoLocale(
    {
      title: '垂直布局',
      general: '通用',
      alerts: '通知',
      starred: '星标',
      panelGeneral: '工作区通用偏好与语言设置。',
      panelAlerts: '管理推送通知与邮件摘要。',
      panelStarred: '快速访问你标星的内容。',
    },
    {
      title: 'Vertical Orientation',
      general: 'General',
      alerts: 'Alerts',
      starred: 'Starred',
      panelGeneral: 'General workspace preferences and language settings.',
      panelAlerts: 'Manage push notifications and email summaries.',
      panelStarred: 'Quickly access your starred items.',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Tabs.Root
        defaultValue="general"
        orientation="vertical"
        color="primary"
        className="flex gap-4"
      >
        <Tabs.List>
          <Tabs.Tab value="general" icon={<Icon name="cog" size={18} />}>
            {t.general}
          </Tabs.Tab>
          <Tabs.Tab value="alerts" icon={<Icon name="bell" size={18} />}>
            {t.alerts}
          </Tabs.Tab>
          <Tabs.Tab value="starred" icon={<Icon name="star" size={18} />}>
            {t.starred}
          </Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
        <Tabs.Panel value="general" className="flex-1 p-2 text-sm text-on-surface-variant">
          {t.panelGeneral}
        </Tabs.Panel>
        <Tabs.Panel value="alerts" className="flex-1 p-2 text-sm text-on-surface-variant">
          {t.panelAlerts}
        </Tabs.Panel>
        <Tabs.Panel value="starred" className="flex-1 p-2 text-sm text-on-surface-variant">
          {t.panelStarred}
        </Tabs.Panel>
      </Tabs.Root>
    </section>
  )
}
