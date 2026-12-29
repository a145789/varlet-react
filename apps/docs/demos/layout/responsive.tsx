import type { ReactNode } from 'react'
import { Col, Row } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '响应式断点',
  hint: '调整视口宽度查看 xs / sm / md / lg 栅格变化。',
  alignTitle: '对齐方式',
}

const en = {
  sectionTitle: 'Responsive Breakpoints',
  hint: 'Resize the viewport to observe xs / sm / md / lg column shifts.',
  alignTitle: 'Alignment',
}

export default function LayoutResponsiveDemo(): ReactNode {
  const t = useDemoLocale(zh, en)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <p className="mb-3 text-xs text-on-surface-variant">{t.hint}</p>
      <Row gutter={[8, 8]}>
        <Col xs={12} sm={8} md={6} lg={4}>
          <div className="flex h-9 w-full items-center justify-center rounded-md bg-info-container text-xs text-on-info-container">
            A
          </div>
        </Col>
        <Col xs={12} sm={8} md={6} lg={4}>
          <div className="flex h-9 w-full items-center justify-center rounded-md bg-success-container text-xs text-on-success-container">
            B
          </div>
        </Col>
        <Col xs={12} sm={8} md={6} lg={4}>
          <div className="flex h-9 w-full items-center justify-center rounded-md bg-warning-container text-xs text-on-warning-container">
            C
          </div>
        </Col>
        <Col xs={12} sm={8} md={6} lg={4}>
          <div className="flex h-9 w-full items-center justify-center rounded-md bg-danger-container text-xs text-on-danger-container">
            D
          </div>
        </Col>
      </Row>

      <h3 className="demo-title mt-5">{t.alignTitle}</h3>
      <Row
        justify="space-between"
        align="center"
        className="rounded-lg bg-surface-container-low p-2"
      >
        <Col span={6}>
          <div className="flex h-8 w-full items-center justify-center rounded bg-primary-container text-xs text-on-primary-container">
            6
          </div>
        </Col>
        <Col span={6}>
          <div className="flex h-12 w-full items-center justify-center rounded bg-primary-container text-xs text-on-primary-container">
            6
          </div>
        </Col>
        <Col span={6}>
          <div className="flex h-8 w-full items-center justify-center rounded bg-primary-container text-xs text-on-primary-container">
            6
          </div>
        </Col>
      </Row>
    </section>
  )
}
