import type { ReactNode } from 'react'
import { Button, Card, Divider } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  sectionTitle: '组合模式',
  headerTitle: '复合卡片标题',
  headerSub: 'Card.Header / Body / Footer',
  bodyText: '通过复合子组件自由组合标题、正文、分割线与底部操作区，满足复杂卡片布局。',
  cancel: '取消',
  confirm: '确定',
}

const EN = {
  sectionTitle: 'Compound Mode',
  headerTitle: 'Compound Card Title',
  headerSub: 'Card.Header / Body / Footer',
  bodyText:
    'Compose Card.Header, Card.Body, Divider, and Card.Footer freely for custom card structures.',
  cancel: 'Cancel',
  confirm: 'Confirm',
}

export default function CardCompoundDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Card variant="outlined">
        <Card.Header>
          <div className="text-[18px] font-medium text-on-surface">{t.headerTitle}</div>
          <div className="text-xs text-on-surface-variant">{t.headerSub}</div>
        </Card.Header>
        <Divider />
        <Card.Body>{t.bodyText}</Card.Body>
        <Card.Footer>
          <Button variant="text" color="default" size="small">
            {t.cancel}
          </Button>
          <Button color="primary" size="small">
            {t.confirm}
          </Button>
        </Card.Footer>
      </Card>
    </section>
  )
}
