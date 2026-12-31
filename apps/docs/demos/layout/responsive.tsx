import type { ReactNode } from 'react'
import { Col, Row } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  alignment: '对齐',
  responsive: '响应式断点',
}

const EN = {
  alignment: 'Alignment',
  responsive: 'Responsive Breakpoints',
}

function GridCell({ label }: { label: string }): ReactNode {
  return (
    <div className="flex h-9 w-full items-center justify-center bg-primary text-xs font-medium text-on-primary">
      {label}
    </div>
  )
}

export default function LayoutResponsiveDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="space-y-6">
      <section className="demo-section">
        <h3 className="demo-title">{t.alignment}</h3>
        <div className="space-y-2.5">
          <Row gutter={[20, 10]}>
            <Col span={8}>
              <GridCell label="span: 8" />
            </Col>
            <Col span={8}>
              <GridCell label="span: 8" />
            </Col>
          </Row>
          <Row justify="center" gutter={[20, 10]}>
            <Col span={8}>
              <GridCell label="span: 8" />
            </Col>
            <Col span={8}>
              <GridCell label="span: 8" />
            </Col>
          </Row>
          <Row justify="flex-end" gutter={[20, 10]}>
            <Col span={8}>
              <GridCell label="span: 8" />
            </Col>
            <Col span={8}>
              <GridCell label="span: 8" />
            </Col>
          </Row>
          <Row justify="space-around" gutter={[20, 10]}>
            <Col span={8}>
              <GridCell label="span: 8" />
            </Col>
            <Col span={8}>
              <GridCell label="span: 8" />
            </Col>
          </Row>
          <Row justify="space-between" gutter={[20, 10]}>
            <Col span={8}>
              <GridCell label="span: 8" />
            </Col>
            <Col span={8}>
              <GridCell label="span: 8" />
            </Col>
          </Row>
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.responsive}</h3>
        <Row gutter={[10, 10]}>
          <Col xs={12} sm={8} md={6} lg={4}>
            <GridCell label="A" />
          </Col>
          <Col xs={12} sm={8} md={6} lg={4}>
            <GridCell label="B" />
          </Col>
          <Col xs={12} sm={8} md={6} lg={4}>
            <GridCell label="C" />
          </Col>
          <Col xs={12} sm={8} md={6} lg={4}>
            <GridCell label="D" />
          </Col>
        </Row>
      </section>
    </div>
  )
}
