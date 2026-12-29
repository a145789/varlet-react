import type { ReactNode } from 'react'
import { Button, Icon, Link, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '链接模式与图标',
  withIcon: '带前置图标',
  external: '外部链接 (href)',
  slotTitle: '包裹按钮',
  buttonText: '跳转首页',
}

const EN = {
  title: 'Link Mode & Icons',
  withIcon: 'With Start Icon',
  external: 'External Link (href)',
  slotTitle: 'Button Slot',
  buttonText: 'Go Home',
}

export default function LinkIconsAndExternalDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.title}</h3>
        <Space size={[12, 16]}>
          <Link
            color="primary"
            href="#icon-link"
            startIcon={<Icon name="chevron-right" size={16} />}
            onClick={(e) => e.preventDefault()}
          >
            {t.withIcon}
          </Link>
          <Link
            color="info"
            href="https://varletjs.org"
            external
            endIcon={<Icon name="share-outline" size={16} />}
          >
            {t.external}
          </Link>
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.slotTitle}</h3>
        <Link href="https://varletjs.org" external underline="none">
          <Button color="primary" size="small">
            {t.buttonText}
          </Button>
        </Link>
      </section>
    </div>
  )
}
