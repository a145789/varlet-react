import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Field, Form, SegmentedButton, SegmentedButtons } from '@clencat/varlet-react'
import type { FormHandle } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  size: '尺寸',
  colors: '语义颜色',
  vertical: '垂直布局',
  formValidation: '表单验证',
  day: '天',
  week: '周',
  month: '月',
  chooseDay: '请选择天',
  validate: '验证',
}

const EN = {
  size: 'Size',
  colors: 'Colors',
  vertical: 'Vertical',
  formValidation: 'Form Validation',
  day: 'Day',
  week: 'Week',
  month: 'Month',
  chooseDay: 'Please choose day',
  validate: 'Validate',
}

export default function SegmentedButtonsVariantsDemo(): ReactNode {
  const formRef = useRef<FormHandle>(null)
  const [validationVal, setValidationVal] = useState<string>('')
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.size}</h3>
      <div className="flex flex-col items-start gap-4">
        <SegmentedButtons size="large" defaultValue="day" aria-label="Large">
          <SegmentedButton value="day">{t.day}</SegmentedButton>
          <SegmentedButton value="week">{t.week}</SegmentedButton>
          <SegmentedButton value="month">{t.month}</SegmentedButton>
        </SegmentedButtons>
        <SegmentedButtons size="normal" defaultValue="day" aria-label="Normal">
          <SegmentedButton value="day">{t.day}</SegmentedButton>
          <SegmentedButton value="week">{t.week}</SegmentedButton>
          <SegmentedButton value="month">{t.month}</SegmentedButton>
        </SegmentedButtons>
        <SegmentedButtons size="small" defaultValue="day" aria-label="Small">
          <SegmentedButton value="day">{t.day}</SegmentedButton>
          <SegmentedButton value="week">{t.week}</SegmentedButton>
          <SegmentedButton value="month">{t.month}</SegmentedButton>
        </SegmentedButtons>
      </div>

      <h3 className="demo-title">{t.colors}</h3>
      <SegmentedButtons color="info" defaultValue="week" aria-label={t.colors}>
        <SegmentedButton value="day">{t.day}</SegmentedButton>
        <SegmentedButton value="week">{t.week}</SegmentedButton>
        <SegmentedButton value="month">{t.month}</SegmentedButton>
      </SegmentedButtons>

      <h3 className="demo-title">{t.vertical}</h3>
      <div className="self-start">
        <SegmentedButtons direction="vertical" defaultValue="week" aria-label={t.vertical}>
          <SegmentedButton value="day">{t.day}</SegmentedButton>
          <SegmentedButton value="week">{t.week}</SegmentedButton>
          <SegmentedButton value="month">{t.month}</SegmentedButton>
        </SegmentedButtons>
      </div>

      <h3 className="demo-title">{t.formValidation}</h3>
      <Form ref={formRef} className="flex flex-col gap-3">
        <Field name="period" value={validationVal} rules={(val) => val === 'day' || t.chooseDay}>
          <SegmentedButtons
            value={validationVal}
            onValueChange={(val) => setValidationVal(String(val))}
            aria-label={t.formValidation}
          >
            <SegmentedButton value="day">{t.day}</SegmentedButton>
            <SegmentedButton value="week">{t.week}</SegmentedButton>
            <SegmentedButton value="month">{t.month}</SegmentedButton>
          </SegmentedButtons>
        </Field>
        <Button
          type="button"
          color="primary"
          block
          onClick={() => {
            void formRef.current?.validate()
          }}
        >
          {t.validate}
        </Button>
      </Form>
    </section>
  )
}
