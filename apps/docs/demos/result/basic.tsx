import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Popup, Result, Space } from 'varlet-react'
import type { ButtonColor, ResultType } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

interface ResultItemConfig {
  type: ResultType
  buttonColor?: ButtonColor
  background?: string
  textColor?: string
}

const RESULT_CONFIGS: readonly ResultItemConfig[] = [
  { type: 'success', buttonColor: 'success' },
  { type: 'warning', buttonColor: 'warning' },
  { type: 'info', buttonColor: 'info' },
  { type: 'error', buttonColor: 'danger' },
  { type: 'question', background: '#607d8b', textColor: '#fff' },
  { type: 'empty', background: '#9e9e9e', textColor: '#fff' },
]

const ZH = {
  basicUsage: '基本使用',
  typeTitle: '类型',
  success: '成功',
  warning: '警告',
  info: '信息',
  error: '错误',
  question: '疑问',
  empty: '空值',
  description: '嗨~ 我是结果页的一段描述~',
  button: '知道了',
}

const EN = {
  basicUsage: 'Basic Usage',
  typeTitle: 'Type',
  success: 'Success',
  warning: 'Warning',
  info: 'Info',
  error: 'Error',
  question: 'Question',
  empty: 'Empty',
  description: 'Hi~ I am a description of the result page~',
  button: 'OK',
}

export default function ResultBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [activeType, setActiveType] = useState<ResultType | null>(null)
  const activeConfig = RESULT_CONFIGS.find((item) => item.type === activeType) ?? null

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.basicUsage}</h3>
        <div className="rounded-xl bg-surface-container-low">
          <Result
            type="success"
            title={t.success}
            description={t.description}
            footer={
              <Button color="success" size="small">
                {t.button}
              </Button>
            }
          />
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.typeTitle}</h3>
        <Space direction="column" size="large">
          {RESULT_CONFIGS.map((item) => (
            <Button
              key={item.type}
              block
              color={item.buttonColor}
              background={item.background}
              textColor={item.textColor}
              onClick={() => setActiveType(item.type)}
            >
              {t[item.type]}
            </Button>
          ))}
        </Space>

        <Popup
          open={activeConfig !== null}
          onOpenChange={(open) => {
            if (!open) {
              setActiveType(null)
            }
          }}
          className="w-[75vmin] max-w-[340px] bg-transparent p-0 shadow-none"
        >
          {activeConfig && (
            <div className="rounded-2xl bg-surface-container-high">
              <Result
                type={activeConfig.type}
                title={t[activeConfig.type]}
                description={t.description}
                footer={
                  <Button
                    color={activeConfig.buttonColor}
                    background={activeConfig.background}
                    textColor={activeConfig.textColor}
                    onClick={() => setActiveType(null)}
                  >
                    {t.button}
                  </Button>
                }
              />
            </div>
          )}
        </Popup>
      </section>
    </div>
  )
}
