import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Icon, Menu, Space, snackbar } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '图标、禁用、危险操作与受控状态',
  actions: '操作菜单',
  largeRadius: '大圆角 & 受控事件',
  copy: '复制链接',
  share: '分享',
  download: '下载（已禁用）',
  remove: '删除项目',
  disabledMenu: '禁用菜单',
  openedMsg: '菜单已打开',
  closedMsg: '菜单已关闭',
  lastPrefix: '最近操作：',
  none: '无',
}

const en = {
  sectionTitle: 'Icons, States, Radius & Controlled',
  actions: 'Actions',
  largeRadius: 'Large Radius & Controlled',
  copy: 'Copy Link',
  share: 'Share',
  download: 'Download (Disabled)',
  remove: 'Delete Item',
  disabledMenu: 'Disabled',
  openedMsg: 'Menu opened',
  closedMsg: 'Menu closed',
  lastPrefix: 'Last action: ',
  none: 'None',
}

export default function MenuIconsAndStatesDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [lastAction, setLastAction] = useState<string | null>(null)
  const [open, setOpen] = useState(false)

  function handleOpenChange(nextOpen: boolean): void {
    setOpen(nextOpen)
    if (nextOpen) {
      snackbar.info(t.openedMsg)
    } else {
      snackbar.warning(t.closedMsg)
    }
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Space wrap size="small">
        <Menu.Root>
          <Menu.Trigger
            render={
              <Button variant="tonal" color="primary" startIcon={<Icon name="dots-vertical" />}>
                {t.actions}
              </Button>
            }
          />
          <Menu.Portal>
            <Menu.Positioner align="start">
              <Menu.Popup>
                <Menu.Item
                  icon={<Icon name="content-copy" size={18} />}
                  onClick={() => setLastAction(t.copy)}
                >
                  {t.copy}
                </Menu.Item>
                <Menu.Item
                  icon={<Icon name="share-outline" size={18} />}
                  onClick={() => setLastAction(t.share)}
                >
                  {t.share}
                </Menu.Item>
                <Menu.Item icon={<Icon name="download" size={18} />} disabled>
                  {t.download}
                </Menu.Item>
                <Menu.Separator />
                <Menu.Item
                  icon={<Icon name="trash-can-outline" size={18} />}
                  danger
                  onClick={() => setLastAction(t.remove)}
                >
                  {t.remove}
                </Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>

        <Menu.Root open={open} onOpenChange={handleOpenChange}>
          <Menu.Trigger
            render={
              <Button variant="outlined" color="primary">
                {t.largeRadius}
              </Button>
            }
          />
          <Menu.Portal>
            <Menu.Positioner align="start">
              <Menu.Popup className="rounded-2xl">
                <Menu.Item onClick={() => setLastAction(t.copy)}>{t.copy}</Menu.Item>
                <Menu.Item onClick={() => setLastAction(t.share)}>{t.share}</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>

        <Menu.Root disabled>
          <Menu.Trigger
            render={
              <Button color="primary" disabled>
                {t.disabledMenu}
              </Button>
            }
          />
          <Menu.Portal>
            <Menu.Positioner align="start">
              <Menu.Popup>
                <Menu.Item>{t.copy}</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Space>

      <p className="demo-status">
        {t.lastPrefix}
        {lastAction ?? t.none}
      </p>
    </section>
  )
}
