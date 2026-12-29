import type { ReactNode } from 'react'
import { Button, ButtonGroup, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basic: '基础用法',
  colors: '语义色彩',
  variants: '视觉变体',
  prev: '上一页',
  current: '当前',
  next: '下一页',
  left: '左',
  middle: '中',
  right: '右',
}

const EN = {
  basic: 'Basic Usage',
  colors: 'Semantic Colors',
  variants: 'Variants',
  prev: 'Prev',
  current: 'Now',
  next: 'Next',
  left: 'Left',
  middle: 'Mid',
  right: 'Right',
}

export default function ButtonGroupBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.basic}</h3>
        <ButtonGroup color="primary" elevation={2}>
          <Button>{t.prev}</Button>
          <Button>{t.current}</Button>
          <Button>{t.next}</Button>
        </ButtonGroup>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.colors}</h3>
        <Space direction="column" size={12}>
          <ButtonGroup color="info">
            <Button>{t.left}</Button>
            <Button>{t.middle}</Button>
            <Button>{t.right}</Button>
          </ButtonGroup>
          <ButtonGroup color="success">
            <Button>{t.left}</Button>
            <Button>{t.middle}</Button>
            <Button>{t.right}</Button>
          </ButtonGroup>
          <ButtonGroup color="danger">
            <Button>{t.left}</Button>
            <Button>{t.middle}</Button>
            <Button>{t.right}</Button>
          </ButtonGroup>
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.variants}</h3>
        <Space direction="column" size={12}>
          <ButtonGroup variant="tonal" color="primary">
            <Button>{t.left}</Button>
            <Button>{t.middle}</Button>
            <Button>{t.right}</Button>
          </ButtonGroup>
          <ButtonGroup variant="outlined" color="primary">
            <Button>{t.left}</Button>
            <Button>{t.middle}</Button>
            <Button>{t.right}</Button>
          </ButtonGroup>
        </Space>
      </section>
    </div>
  )
}
