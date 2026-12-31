import { useState } from 'react'
import type { ReactNode } from 'react'
import { Icon, Rate, snackbar } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basicUsage: '基本使用',
  halfStar: '使用半星',
  clearable: '可清空',
  listenEvent: '监听事件',
}

const EN = {
  basicUsage: 'Basic Usage',
  halfStar: 'Allow Half Rating',
  clearable: 'Can Be Cleared',
  listenEvent: 'Listen Event',
}

export default function RateBasicDemo(): ReactNode {
  const [score, setScore] = useState(3)
  const [halfScore, setHalfScore] = useState(3.5)
  const [clearScore, setClearScore] = useState(3.5)
  const [eventScore, setEventScore] = useState(3)
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.basicUsage}</h3>
      <div className="flex flex-col gap-2">
        <Rate value={score} onValueChange={setScore} />
        <Rate
          value={score}
          onValueChange={setScore}
          icon={<Icon name="thumb-up" size={24} />}
          emptyIcon={<Icon name="thumb-up-outline" size={24} />}
        />
      </div>

      <h3 className="demo-title">{t.halfStar}</h3>
      <Rate count={8} value={halfScore} onValueChange={setHalfScore} half />

      <h3 className="demo-title">{t.clearable}</h3>
      <Rate value={clearScore} onValueChange={setClearScore} clearable half />

      <h3 className="demo-title">{t.listenEvent}</h3>
      <Rate
        value={eventScore}
        onValueChange={(next) => {
          setEventScore(next)
          snackbar.info(`click ${next}`)
        }}
      />
    </section>
  )
}
