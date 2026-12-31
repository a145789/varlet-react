import type { ReactNode } from 'react'
import { Button, Result } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '自定义插画',
  customTitle: '自定义插画',
  action: '返回首页',
}

const EN = {
  title: 'Custom Image',
  customTitle: 'Custom Artwork',
  action: 'Go home',
}

export default function ResultCustomDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Result
        title={t.customTitle}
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
          <Button variant="tonal" color="primary">
            {t.action}
          </Button>
        }
      />
    </section>
  )
}
