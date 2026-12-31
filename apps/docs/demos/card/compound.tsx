import type { ReactNode } from 'react'
import { Button, Card, Divider } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  sectionTitle: '组合模式',
  title: '本草纲目',
  subtitle: '我表情悠哉 跳个大概',
  body: '如果华佗再世,崇洋都被医治,外邦来学汉字,激发我民族意识。',
  action1: '操作 1',
  action2: '操作 2',
}

const EN = {
  sectionTitle: 'Compound Mode',
  title: 'Dangerous',
  subtitle: 'The girl was dangerous',
  body: 'The way she came into the place I knew right then and there.',
  action1: 'ACTION 1',
  action2: 'ACTION 2',
}

export default function CardCompoundDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Card variant="outlined">
        <Card.Header>
          <div className="text-[18px] font-medium text-on-surface">{t.title}</div>
          <div className="text-xs text-on-surface-variant">{t.subtitle}</div>
        </Card.Header>
        <Divider />
        <Card.Body>{t.body}</Card.Body>
        <Card.Footer>
          <Button variant="text" color="default" size="small">
            {t.action1}
          </Button>
          <Button color="primary" size="small">
            {t.action2}
          </Button>
        </Card.Footer>
      </Card>
    </section>
  )
}
