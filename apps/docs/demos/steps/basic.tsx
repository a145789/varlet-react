import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Icon, Step, Steps } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basicUsage: '基本使用',
  customStyle: '自定义样式',
  vertical: '垂直模式',
  errorState: '错误状态',
  next: '下一步',
  step1: '步骤1',
  step2: '步骤2',
  step3: '步骤3',
  step4: '步骤4',
}

const EN = {
  basicUsage: 'Basic Usage',
  customStyle: 'Custom Style',
  vertical: 'Vertical Mode',
  errorState: 'Error Status',
  next: 'next',
  step1: 'Step1',
  step2: 'Step2',
  step3: 'Step3',
  step4: 'Step4',
}

export default function StepsBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [active, setActive] = useState(0)

  const labels = [t.step1, t.step2, t.step3, t.step4]

  return (
    <div className="flex flex-col gap-6">
      <section className="demo-section">
        <h3 className="demo-title">{t.basicUsage}</h3>
        <Steps active={active} onClickStep={setActive}>
          {labels.map((label) => (
            <Step key={label} title={label} />
          ))}
        </Steps>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.customStyle}</h3>
        <Steps
          active={active}
          activeColor="var(--color-danger)"
          inactiveColor="var(--color-warning)"
          onClickStep={setActive}
        >
          {labels.map((label) => (
            <Step
              key={label}
              title={label}
              activeIcon={<Icon name="heart" size={14} />}
              currentIcon={<Icon name="fire" size={14} />}
              inactiveIcon={<Icon name="heart-half-full" size={14} />}
            />
          ))}
        </Steps>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.vertical}</h3>
        <Steps active={active} direction="vertical" onClickStep={setActive}>
          {labels.map((label) => (
            <Step key={label} title={label} />
          ))}
        </Steps>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.errorState}</h3>
        <Steps active={1}>
          <Step title={t.step1} />
          <Step title={t.step2} status="error" />
          <Step title={t.step3} />
        </Steps>
      </section>

      <Button color="primary" block onClick={() => setActive((prev) => (prev + 1) % 4)}>
        {t.next}
      </Button>
    </div>
  )
}
