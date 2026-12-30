import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Result, Switch } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '自定义图片与动画',
  customTitle: '自定义插画',
  customDesc: '可通过 image 自定义插画内容，并通过 imageSize 或 animation 控制内置图标大小与动画。',
  animationLabel: '开启动画',
  replay: '重播动画',
  action: '返回首页',
}

const EN = {
  title: 'Custom Image & Animation',
  customTitle: 'Custom Artwork',
  customDesc:
    'Replace the built-in illustration with image, and customize built-in icon size or animation with imageSize and animation.',
  animationLabel: 'Enable animation',
  replay: 'Replay animation',
  action: 'Go home',
}

export default function ResultCustomDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [animation, setAnimation] = useState(true)
  const [replayKey, setReplayKey] = useState(0)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-4">
        <div className="rounded-xl bg-surface-container-low">
          <Result
            title={t.customTitle}
            description={t.customDesc}
            image={
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary-container text-on-primary-container">
                <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" aria-hidden="true">
                  <path
                    d="M12 3l2.6 5.3 5.9.8-4.2 4.1 1 5.8L12 16.2 6.7 19l1-5.8-4.2-4.1 5.9-.8L12 3z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            }
            footer={
              <Button variant="tonal" color="primary" size="small">
                {t.action}
              </Button>
            }
          />
        </div>

        <div className="rounded-xl bg-surface-container-low p-3">
          <div className="mb-2 flex items-center justify-between gap-2 px-1">
            <label className="flex items-center gap-2 text-xs text-on-surface-variant">
              <Switch checked={animation} onCheckedChange={setAnimation} size="small" />
              <span>{t.animationLabel}</span>
            </label>
            <Button
              size="mini"
              variant="outlined"
              color="primary"
              onClick={() => setReplayKey((prev) => prev + 1)}
            >
              {t.replay}
            </Button>
          </div>
          <Result
            key={`${replayKey}-${String(animation)}`}
            type="success"
            imageSize={100}
            animation={animation}
            title="imageSize: 100"
            description={`animation: ${String(animation)}`}
          />
        </div>
      </div>
    </section>
  )
}
