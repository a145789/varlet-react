import type { ReactNode } from 'react'
import { Chip, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  sizeTitle: '纸片尺寸',
  shapeTitle: '非圆角纸片',
  blockTitle: '块级纸片',
  normal: '常规纸片',
  small: '小型纸片',
  mini: '迷你纸片',
  large: '大型纸片',
  nonRound: '非圆角纸片',
  block: '块级纸片',
}

const EN = {
  sizeTitle: 'Chip Size',
  shapeTitle: 'Non Round Chip',
  blockTitle: 'Block Chip',
  normal: 'Normal Chip',
  small: 'Small Chip',
  mini: 'Mini Chip',
  large: 'Large Chip',
  nonRound: 'Non Round Chip',
  block: 'Block Chip',
}

export default function ChipSizesAndShapesDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.sizeTitle}</h3>
        <Space align="center" size={[10, 10]}>
          <Chip color="primary">{t.normal}</Chip>
          <Chip color="success" size="small">
            {t.small}
          </Chip>
          <Chip color="warning" size="mini">
            {t.mini}
          </Chip>
          <Chip color="danger" size="large">
            {t.large}
          </Chip>
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.shapeTitle}</h3>
        <Chip round={false} color="primary">
          {t.nonRound}
        </Chip>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.blockTitle}</h3>
        <Chip block color="primary">
          {t.block}
        </Chip>
      </section>
    </div>
  )
}
