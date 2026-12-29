import { useState } from 'react'
import type { ReactNode } from 'react'
import { Icon, Switch, TreeMenu } from 'varlet-react'
import type { TreeMenuItem, TreeMenuKey } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function TreeMenuBasicDemo(): ReactNode {
  const [value, setValue] = useState<TreeMenuKey>('button')
  const [expandedKeys, setExpandedKeys] = useState<TreeMenuKey[]>(['components'])
  const [accordion, setAccordion] = useState(false)
  const t = useDemoLocale(
    {
      title: '树形导航菜单',
      accordion: '手风琴模式',
      active: '当前选中',
      overview: '概览',
      components: '组件',
      button: 'Button 按钮',
      tabs: 'Tabs 选项卡',
      dialog: 'Dialog 对话框（禁用）',
      guides: '指南',
      theme: '主题定制',
      migration: '迁移说明',
      meta: '更多',
      about: '关于项目',
    },
    {
      title: 'Tree Navigation Menu',
      accordion: 'Accordion mode',
      active: 'Active key',
      overview: 'Overview',
      components: 'Components',
      button: 'Button',
      tabs: 'Tabs',
      dialog: 'Dialog (Disabled)',
      guides: 'Guides',
      theme: 'Theming',
      migration: 'Migration',
      meta: 'More',
      about: 'About',
    },
  )

  const items: TreeMenuItem[] = [
    { key: 'overview', label: t.overview, icon: <Icon name="home" size={18} /> },
    {
      key: 'components',
      label: t.components,
      icon: <Icon name="format-list-checkbox" size={18} />,
      children: [
        { key: 'button', label: t.button },
        { key: 'tabs', label: t.tabs },
        { key: 'dialog', label: t.dialog, disabled: true },
      ],
    },
    {
      key: 'guides',
      label: t.guides,
      icon: <Icon name="file-document-outline" size={18} />,
      children: [
        { key: 'theme', label: t.theme },
        { key: 'migration', label: t.migration },
      ],
    },
    { key: 'divider-1', type: 'divider' },
    {
      key: 'meta',
      type: 'group',
      label: t.meta,
      children: [
        { key: 'about', label: t.about, icon: <Icon name="information-outline" size={18} /> },
      ],
    },
  ]

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="mb-3 flex items-center justify-between text-sm text-on-surface-variant">
        <span>{t.accordion}</span>
        <Switch checked={accordion} onCheckedChange={setAccordion} />
      </div>
      <TreeMenu
        items={items}
        value={value}
        onValueChange={(next) => setValue(next)}
        expandedKeys={expandedKeys}
        onExpandedKeysChange={setExpandedKeys}
        accordion={accordion}
        border
      />
      <p className="demo-status mt-2">
        {t.active}: {String(value)}
      </p>
    </section>
  )
}
