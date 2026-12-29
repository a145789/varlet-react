import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Space, Step, Steps } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  horizontal: '水平步骤条',
  vertical: '垂直步骤条',
  errorState: '错误状态',
  next: '下一步',
  reset: '重置',
  step1: '提交订单',
  step2: '付款成功',
  step3: '等待发货',
  step4: '完成收货',
  desc1: '2026-12-30 10:00',
  desc2: '正在核对支付信息',
  desc3: '仓库准备出库',
  errorDesc: '支付验证超时，请重试',
}

const en = {
  horizontal: 'Horizontal Steps',
  vertical: 'Vertical Steps',
  errorState: 'Error Status',
  next: 'Next Step',
  reset: 'Reset',
  step1: 'Submit Order',
  step2: 'Payment',
  step3: 'Shipping',
  step4: 'Complete',
  desc1: '2026-12-30 10:00',
  desc2: 'Verifying payment details',
  desc3: 'Preparing for dispatch',
  errorDesc: 'Verification timed out, please retry',
}

export default function StepsBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [active, setActive] = useState(1)

  return (
    <section className="demo-section space-y-6">
      <div>
        <h3 className="demo-title">{t.horizontal}</h3>
        <Steps active={active} onClickStep={setActive}>
          <Step title={t.step1} />
          <Step title={t.step2} />
          <Step title={t.step3} />
          <Step title={t.step4} />
        </Steps>
        <Space className="mt-4">
          <Button size="small" color="primary" onClick={() => setActive((prev) => (prev + 1) % 4)}>
            {t.next}
          </Button>
          <Button size="small" variant="outlined" onClick={() => setActive(0)}>
            {t.reset}
          </Button>
        </Space>
      </div>

      <div>
        <h3 className="demo-title">{t.vertical}</h3>
        <Steps active={1} direction="vertical">
          <Step title={t.step1} description={t.desc1} />
          <Step title={t.step2} description={t.desc2} />
          <Step title={t.step3} description={t.desc3} />
        </Steps>
      </div>

      <div>
        <h3 className="demo-title">{t.errorState}</h3>
        <Steps active={1}>
          <Step title={t.step1} />
          <Step title={t.step2} status="error" description={t.errorDesc} />
          <Step title={t.step3} />
        </Steps>
      </div>
    </section>
  )
}
