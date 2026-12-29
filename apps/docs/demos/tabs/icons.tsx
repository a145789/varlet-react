import type { ReactNode } from 'react'
import { Icon, Tabs } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function TabsIconsDemo(): ReactNode {
  const t = useDemoLocale(
    {
      title: '带图标（主变体纵向 / 次变体横向）',
      info: '信息',
      warn: '警告',
      error: '错误',
      panelInfo: '主变体默认将图标置于文案上方。',
      panelWarn: '切换不同选项卡查看平滑过渡的指示条。',
      panelError: '也可以切换为 variant="secondary" 让图标与文字同行显示。',
    },
    {
      title: 'With Icons (Stacked & Inline)',
      info: 'Info',
      warn: 'Warning',
      error: 'Error',
      panelInfo: 'Primary tabs stack icons vertically above the label.',
      panelWarn: 'Switch tabs to see the animated MD3 indicator bar.',
      panelError: 'Use variant="secondary" for inline horizontal icon placement.',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-4">
        <Tabs.Root defaultValue="info" variant="primary" color="primary">
          <Tabs.List>
            <Tabs.Tab value="info" icon={<Icon name="information" size={18} />}>
              {t.info}
            </Tabs.Tab>
            <Tabs.Tab value="warn" icon={<Icon name="warning" size={18} />}>
              {t.warn}
            </Tabs.Tab>
            <Tabs.Tab value="error" icon={<Icon name="error" size={18} />}>
              {t.error}
            </Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
          <Tabs.Panel value="info" className="py-3 text-sm text-on-surface-variant">
            {t.panelInfo}
          </Tabs.Panel>
          <Tabs.Panel value="warn" className="py-3 text-sm text-on-surface-variant">
            {t.panelWarn}
          </Tabs.Panel>
          <Tabs.Panel value="error" className="py-3 text-sm text-on-surface-variant">
            {t.panelError}
          </Tabs.Panel>
        </Tabs.Root>

        <Tabs.Root defaultValue="info" variant="secondary" color="info">
          <Tabs.List>
            <Tabs.Tab value="info" icon={<Icon name="information" size={18} />}>
              {t.info}
            </Tabs.Tab>
            <Tabs.Tab value="warn" icon={<Icon name="warning" size={18} />}>
              {t.warn}
            </Tabs.Tab>
            <Tabs.Tab value="error" icon={<Icon name="error" size={18} />}>
              {t.error}
            </Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
        </Tabs.Root>
      </div>
    </section>
  )
}
