import type { ReactNode } from 'react'
import { Avatar, Icon, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const AVATAR_IMAGE = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#00897B"/><stop offset="100%" stop-color="#80CBC4"/></linearGradient></defs><rect width="120" height="120" fill="url(#g)"/><circle cx="60" cy="46" r="20" fill="#fff" fill-opacity="0.9"/><path d="M24 106c4-22 20-34 36-34s32 12 36 34" fill="#fff" fill-opacity="0.9"/></svg>`,
)}`

const ZH = {
  colorTitle: '背景颜色与图标',
  borderTitle: '边框样式',
}

const EN = {
  colorTitle: 'Background Color & Icon',
  borderTitle: 'Bordered Style',
}

export default function AvatarBorderedDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.colorTitle}</h3>
        <Space align="center" size={[12, 12]}>
          <Avatar color="var(--color-warning)" className="text-on-warning">
            <Icon name="fire" size={22} />
          </Avatar>
          <Avatar color="var(--color-danger)" className="text-on-danger">
            VR
          </Avatar>
          <Avatar color="var(--color-info)" className="text-on-info">
            <Icon name="account-circle" size={22} />
          </Avatar>
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.borderTitle}</h3>
        <Space align="center" size={[12, 12]}>
          <Avatar src={AVATAR_IMAGE} bordered alt="bordered" />
          <Avatar src={AVATAR_IMAGE} bordered borderColor="var(--color-primary)" alt="primary" />
          <Avatar
            src={AVATAR_IMAGE}
            round={false}
            bordered
            borderColor="var(--color-success)"
            alt="success"
          />
        </Space>
      </section>
    </div>
  )
}
