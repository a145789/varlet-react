import type { ReactNode } from 'react'
import { Button, ButtonGroup, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  direction: '垂直方向',
  sizes: '不同尺寸',
  top: '顶部',
  center: '中间',
  bottom: '底部',
  a: '操作 A',
  b: '操作 B',
  c: '操作 C',
}

const EN = {
  direction: 'Vertical Direction',
  sizes: 'Sizes',
  top: 'Top',
  center: 'Center',
  bottom: 'Bottom',
  a: 'Action A',
  b: 'Action B',
  c: 'Action C',
}

export default function ButtonGroupDirectionSizeDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.direction}</h3>
        <Space size={16}>
          <ButtonGroup direction="column" color="primary" elevation={1}>
            <Button>{t.top}</Button>
            <Button>{t.center}</Button>
            <Button>{t.bottom}</Button>
          </ButtonGroup>
          <ButtonGroup direction="column" mode="text" color="info">
            <Button>{t.top}</Button>
            <Button>{t.center}</Button>
            <Button>{t.bottom}</Button>
          </ButtonGroup>
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.sizes}</h3>
        <Space direction="column" size={12}>
          <ButtonGroup size="mini" color="primary">
            <Button>{t.a}</Button>
            <Button>{t.b}</Button>
          </ButtonGroup>
          <ButtonGroup size="small" color="primary">
            <Button>{t.a}</Button>
            <Button>{t.b}</Button>
          </ButtonGroup>
          <ButtonGroup size="large" color="primary">
            <Button>{t.a}</Button>
            <Button>{t.b}</Button>
            <Button>{t.c}</Button>
          </ButtonGroup>
        </Space>
      </section>
    </div>
  )
}
