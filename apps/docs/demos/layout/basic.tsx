import type { ReactNode } from 'react'
import { Col, Row } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  gridSystem: '栅格系统',
  offset: '偏移',
}

const EN = {
  gridSystem: 'Grid System',
  offset: 'Offset',
}

function GridCell({ label }: { label: string }): ReactNode {
  return (
    <div className="flex h-9 w-full items-center justify-center bg-primary text-xs font-medium text-on-primary">
      {label}
    </div>
  )
}

export default function LayoutBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="space-y-6">
      <section className="demo-section">
        <h3 className="demo-title">{t.gridSystem}</h3>
        <Row gutter={[10, 10]}>
          <Col span={8}>
            <GridCell label="span: 8" />
          </Col>
          <Col span={8}>
            <GridCell label="span: 8" />
          </Col>
          <Col span={8}>
            <GridCell label="span: 8" />
          </Col>
          <Col span={8}>
            <GridCell label="span: 8" />
          </Col>
          <Col span={8}>
            <GridCell label="span: 8" />
          </Col>
          <Col span={8}>
            <GridCell label="span: 8" />
          </Col>
        </Row>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.offset}</h3>
        <Row gutter={[10, 10]}>
          <Col span={16} offset={8}>
            <GridCell label="offset: 8 span: 16" />
          </Col>
          <Col span={8}>
            <GridCell label="span: 8" />
          </Col>
          <Col span={8}>
            <GridCell label="span: 8" />
          </Col>
          <Col span={8}>
            <GridCell label="span: 8" />
          </Col>
        </Row>
      </section>
    </div>
  )
}
