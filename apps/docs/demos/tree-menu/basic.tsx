import { useState } from 'react'
import type { ReactNode } from 'react'
import { Icon, TreeMenu } from '@clencat/varlet-react'
import type { TreeMenuItem, TreeMenuKey } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basicUsage: '基本使用',
  accordion: '手风琴',
  menuGroup: '菜单分组',
  disabled: '禁用',
  customIndent: '自定义缩进',
  overview: '概览',
  workspace: '工作台',
  projects: '项目',
  tasks: '任务',
  settings: '设置',
  profile: '个人资料',
  security: '安全',
  archived: '归档',
  main: '主要',
  management: '管理',
}

const EN = {
  basicUsage: 'Basic Usage',
  accordion: 'Accordion',
  menuGroup: 'Menu Group',
  disabled: 'Disabled',
  customIndent: 'Custom Indent',
  overview: 'Overview',
  workspace: 'Workspace',
  projects: 'Projects',
  tasks: 'Tasks',
  settings: 'Settings',
  profile: 'Profile',
  security: 'Security',
  archived: 'Archived',
  main: 'Main',
  management: 'Management',
}

export default function TreeMenuBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [basicVal, setBasicVal] = useState<TreeMenuKey>('overview')
  const [accordionVal, setAccordionVal] = useState<TreeMenuKey>('projects')
  const [groupVal, setGroupVal] = useState<TreeMenuKey>('overview')
  const [disabledVal, setDisabledVal] = useState<TreeMenuKey>('profile')
  const [indentVal, setIndentVal] = useState<TreeMenuKey>('projects')

  const items: TreeMenuItem[] = [
    { key: 'overview', label: t.overview, icon: <Icon name="home" size={18} /> },
    {
      key: 'workspace',
      label: t.workspace,
      icon: <Icon name="notebook" size={18} />,
      children: [
        { key: 'projects', label: t.projects, icon: <Icon name="star" size={18} /> },
        { key: 'tasks', label: t.tasks, icon: <Icon name="check" size={18} /> },
      ],
    },
    {
      key: 'settings',
      label: t.settings,
      icon: <Icon name="cog" size={18} />,
      children: [
        { key: 'profile', label: t.profile, icon: <Icon name="account-circle" size={18} /> },
        { key: 'security', label: t.security, icon: <Icon name="warning" size={18} /> },
      ],
    },
  ]

  const groupItems: TreeMenuItem[] = [
    {
      key: 'main',
      type: 'group',
      label: t.main,
      children: [
        { key: 'overview', label: t.overview, icon: <Icon name="home" size={18} /> },
        { key: 'workspace', label: t.workspace, icon: <Icon name="notebook" size={18} /> },
      ],
    },
    { key: 'main-divider', type: 'divider' },
    {
      key: 'management',
      type: 'group',
      label: t.management,
      children: [
        { key: 'settings', label: t.settings, icon: <Icon name="cog" size={18} /> },
        { key: 'security', label: t.security, icon: <Icon name="warning" size={18} /> },
      ],
    },
  ]

  const disabledItems: TreeMenuItem[] = [
    {
      key: 'settings',
      label: t.settings,
      icon: <Icon name="cog" size={18} />,
      children: [
        { key: 'profile', label: t.profile, icon: <Icon name="account-circle" size={18} /> },
        {
          key: 'security',
          label: t.security,
          icon: <Icon name="warning" size={18} />,
          disabled: true,
        },
      ],
    },
    {
      key: 'archived',
      label: t.archived,
      icon: <Icon name="delete" size={18} />,
      disabled: true,
    },
  ]

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.basicUsage}</h3>
        <TreeMenu
          items={items}
          value={basicVal}
          onValueChange={setBasicVal}
          defaultExpandedKeys={['workspace']}
        />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.accordion}</h3>
        <TreeMenu
          items={items}
          value={accordionVal}
          onValueChange={setAccordionVal}
          defaultExpandedKeys={['workspace']}
          accordion
        />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.menuGroup}</h3>
        <TreeMenu items={groupItems} value={groupVal} onValueChange={setGroupVal} />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.disabled}</h3>
        <TreeMenu
          items={disabledItems}
          value={disabledVal}
          onValueChange={setDisabledVal}
          defaultExpandedKeys={['settings']}
        />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.customIndent}</h3>
        <TreeMenu
          items={items}
          value={indentVal}
          onValueChange={setIndentVal}
          defaultExpandedKeys={['workspace']}
          indent={32}
        />
      </section>
    </div>
  )
}
