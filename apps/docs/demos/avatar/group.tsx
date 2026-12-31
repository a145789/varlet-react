import type { ReactNode } from 'react'
import { Avatar, AvatarGroup } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

function makeAvatar(from: string, to: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${from}"/><stop offset="100%" stop-color="${to}"/></linearGradient></defs><rect width="100" height="100" fill="url(#g)"/><circle cx="50" cy="38" r="16" fill="#fff" fill-opacity="0.9"/><path d="M20 88c4-18 16-28 30-28s26 10 30 28" fill="#fff" fill-opacity="0.9"/></svg>`,
  )}`
}

const IMG_1 = makeAvatar('#6750A4', '#D0BCFF')
const IMG_2 = makeAvatar('#0288D1', '#81D4FA')
const IMG_3 = makeAvatar('#2E7D32', '#A5D6A7')
const IMG_4 = makeAvatar('#ED6C02', '#FFCC80')

const ZH = {
  horizontal: '头像水平分组',
  vertical: '头像垂直分组',
}

const EN = {
  horizontal: 'Avatar Horizontal Group',
  vertical: 'Avatar Vertical Group',
}

export default function AvatarGroupDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.horizontal}</h3>
        <AvatarGroup max={3}>
          <Avatar src={IMG_1} bordered alt="A" />
          <Avatar src={IMG_2} bordered alt="B" />
          <Avatar src={IMG_3} bordered alt="C" />
          <Avatar src={IMG_4} bordered alt="D" />
          <Avatar bordered>E</Avatar>
        </AvatarGroup>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.vertical}</h3>
        <AvatarGroup vertical>
          <Avatar src={IMG_1} bordered alt="A" />
          <Avatar src={IMG_2} bordered alt="B" />
          <Avatar src={IMG_3} bordered alt="C" />
          <Avatar bordered>+2</Avatar>
        </AvatarGroup>
      </section>
    </div>
  )
}
