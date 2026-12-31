import type { ReactNode } from 'react'
import { Button, Icon, Menu, snackbar } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '菜单分组',
  workspace: '工作区',
  account: '账户',
  profile: '查看资料',
  settings: '系统设置',
  resources: '资源',
  docs: '使用文档',
  help: '帮助中心',
}

const en = {
  sectionTitle: 'Grouped Items',
  workspace: 'Workspace',
  account: 'Account',
  profile: 'View Profile',
  settings: 'Settings',
  resources: 'Resources',
  docs: 'Documentation',
  help: 'Help Center',
}

export default function MenuGroupsDemo(): ReactNode {
  const t = useDemoLocale(zh, en)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <div>
        <Menu.Root>
          <Menu.Trigger render={<Button variant="outlined">{t.workspace}</Button>} />
          <Menu.Portal>
            <Menu.Positioner align="start">
              <Menu.Popup>
                <Menu.Group>
                  <Menu.GroupLabel>{t.account}</Menu.GroupLabel>
                  <Menu.Item
                    icon={<Icon name="account-circle" size={18} />}
                    onClick={() => snackbar.info(t.profile)}
                  >
                    {t.profile}
                  </Menu.Item>
                  <Menu.Item
                    icon={<Icon name="cog-outline" size={18} />}
                    onClick={() => snackbar.info(t.settings)}
                  >
                    {t.settings}
                  </Menu.Item>
                </Menu.Group>
                <Menu.Separator />
                <Menu.Group>
                  <Menu.GroupLabel>{t.resources}</Menu.GroupLabel>
                  <Menu.Item
                    icon={<Icon name="file-document-outline" size={18} />}
                    onClick={() => snackbar.info(t.docs)}
                  >
                    {t.docs}
                  </Menu.Item>
                  <Menu.Item
                    icon={<Icon name="help-circle-outline" size={18} />}
                    onClick={() => snackbar.info(t.help)}
                  >
                    {t.help}
                  </Menu.Item>
                </Menu.Group>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </div>
    </section>
  )
}
