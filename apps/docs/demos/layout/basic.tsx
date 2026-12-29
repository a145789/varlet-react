import type { ReactNode } from 'react'
import { Col, Row } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '基础栅格',
  gutterTitle: '间距与偏移',
}

const en = {
  sectionTitle: 'Basic Grid',
  gutterTitle: 'Gutter & Offset',
}

function GridCell({ label }: { label: string }): ReactNode {
  return (
    <div className="flex h-9 w-full items-center justify-center rounded-md bg-primary-container text-xs font-medium text-on-primary-container">
      {label}
    </div>
  )
}

export default function LayoutBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <div className="space-y-2.5">
        <Row gutter={8}>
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
        <Row gutter={8}>
          <Col span={12}>
            <GridCell label="span: 12" />
          </Col>
          <Col span={12}>
            <GridCell label="span: 12" />
          </Col>
        </Row>
      </div>

      <h3 className="demo-title mt-5">{t.gutterTitle}</h3>
      <Row gutter={[10, 10]}>
        <Col span={8}>
          <GridCell label="span: 8" />
        </Col>
        <Col span={8} offset={8}>
          <GridCell label="offset: 8" />
        </Col>
        <Col span={6} offset={6}>
          <GridCell label="6 / off 6" />
        </Col>
        <Col span={6} offset={6}>
          <GridCell label="6 / off 6" />
        </Col>
      </Row>
    </section>
  )
}
