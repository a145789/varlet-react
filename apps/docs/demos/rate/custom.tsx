import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Field, Form, Icon, Rate } from '@clencat/varlet-react'
import type { FormHandle } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  customTotalRating: '自定义评分总数',
  customRatingIconStyle: '自定义评分图标样式',
  customRatingIconSizeAndGap: '自定义评分图标尺寸与间隔',
  disabledAndReadonly: '禁用与只读',
  validate: '字段校验',
  errorMessage: '必须大于2',
  validateBtn: '校验',
}

const EN = {
  customTotalRating: 'Customize Total Rating',
  customRatingIconStyle: 'Customize Rating Icon Style',
  customRatingIconSizeAndGap: 'Customize Rating Icon Size And Gap',
  disabledAndReadonly: 'Disabled And Readonly',
  validate: 'Validate',
  errorMessage: 'It has to be greater than 2',
  validateBtn: 'Validate',
}

export default function RateCustomDemo(): ReactNode {
  const formRef = useRef<FormHandle>(null)
  const [ruleScore, setRuleScore] = useState(3)
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.customTotalRating}</h3>
      <Rate count={8} defaultValue={3} />

      <h3 className="demo-title">{t.customRatingIconStyle}</h3>
      <Rate
        defaultValue={3}
        color="danger"
        emptyColor="var(--color-danger)"
        icon={<Icon name="heart" size={24} />}
        emptyIcon={<Icon name="heart-outline" size={24} />}
      />

      <h3 className="demo-title">{t.customRatingIconSizeAndGap}</h3>
      <Rate defaultValue={3} size={30} gap={6} />

      <h3 className="demo-title">{t.disabledAndReadonly}</h3>
      <div className="flex flex-col gap-2">
        <Rate defaultValue={3} disabled />
        <Rate defaultValue={3} readOnly />
      </div>

      <h3 className="demo-title">{t.validate}</h3>
      <Form ref={formRef} className="flex flex-col gap-3">
        <Field name="rate" value={ruleScore} rules={(val) => Number(val) >= 3 || t.errorMessage}>
          <Rate value={ruleScore} onValueChange={setRuleScore} />
        </Field>
        <div className="demo-row">
          <Button
            type="button"
            color="primary"
            size="small"
            onClick={() => {
              void formRef.current?.validate()
            }}
          >
            {t.validateBtn}
          </Button>
        </div>
      </Form>
    </section>
  )
}
