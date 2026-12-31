import type { ReactNode } from 'react'
import { Button, Icon, Menu, snackbar } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '图标与状态',
  actions: '操作菜单',
  copy: '复制链接',
  share: '分享',
  download: '下载',
  remove: '删除项目',
}

const en = {
  sectionTitle: 'Icons & States',
  actions: 'Actions',
  copy: 'Copy Link',
  share: 'Share',
  download: 'Download',
  remove: 'Delete Item',
}

export default function MenuIconsAndStatesDemo(): ReactNode {
  const t = useDemoLocale(zh, en)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <div>
        <Menu.Root>
          <Menu.Trigger
            render={
              <Button color="primary" startIcon={<Icon name="dots-vertical" />}>
                {t.actions}
              </Button>
            }
          />
          <Menu.Portal>
            <Menu.Positioner align="start">
              <Menu.Popup>
                <Menu.Item
                  icon={<Icon name="content-copy" size={18} />}
                  onClick={() => snackbar.info(t.copy)}
                >
                  {t.copy}
                </Menu.Item>
                <Menu.Item
                  icon={<Icon name="share-outline" size={18} />}
                  onClick={() => snackbar.info(t.share)}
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
                  onClick={() => snackbar.danger(t.remove)}
                >
                  {t.remove}
                </Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </div>
    </section>
  )
}
