import type { ReactNode } from 'react'
import { Tabs } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function TabsIndicatorsDemo(): ReactNode {
  const t = useDemoLocale(
    {
      short: '短指示条（short）',
      reverse: '反转指示条（reverse）',
      reverseShort: '反转短指示条',
      verticalReverse: '垂直反转指示条',
      scrollableShort: '可滚动选项卡（短指示条）',
      option: '选项',
    },
    {
      short: 'Short Indicator',
      reverse: 'Reverse Indicator',
      reverseShort: 'Reverse Short Indicator',
      verticalReverse: 'Vertical Reverse Indicator',
      scrollableShort: 'Scrollable Tabs (Short Indicator)',
      option: 'Option ',
    },
  )

  return (
    <section className="demo-section">
      <div className="flex flex-col gap-5">
        <div>
          <h3 className="demo-title">{t.short}</h3>
          <Tabs.Root defaultValue={0} indicatorVariant="short">
            <Tabs.List>
              <Tabs.Tab value={0}>{t.option}1</Tabs.Tab>
              <Tabs.Tab value={1}>{t.option}2</Tabs.Tab>
              <Tabs.Tab value={2}>{t.option}3</Tabs.Tab>
              <Tabs.Indicator />
            </Tabs.List>
          </Tabs.Root>
        </div>

        <div>
          <h3 className="demo-title">{t.reverse}</h3>
          <Tabs.Root defaultValue={0} indicatorPosition="reverse">
            <Tabs.List>
              <Tabs.Tab value={0}>{t.option}1</Tabs.Tab>
              <Tabs.Tab value={1}>{t.option}2</Tabs.Tab>
              <Tabs.Tab value={2}>{t.option}3</Tabs.Tab>
              <Tabs.Indicator />
            </Tabs.List>
          </Tabs.Root>
        </div>

        <div>
          <h3 className="demo-title">{t.reverseShort}</h3>
          <Tabs.Root
            defaultValue={0}
            indicatorVariant="short"
            indicatorPosition="reverse"
            color="info"
          >
            <Tabs.List>
              <Tabs.Tab value={0}>{t.option}1</Tabs.Tab>
              <Tabs.Tab value={1}>{t.option}2</Tabs.Tab>
              <Tabs.Tab value={2}>{t.option}3</Tabs.Tab>
              <Tabs.Indicator />
            </Tabs.List>
          </Tabs.Root>
        </div>

        <div>
          <h3 className="demo-title">{t.verticalReverse}</h3>
          <div className="flex gap-6">
            <Tabs.Root defaultValue={0} orientation="vertical" indicatorPosition="reverse">
              <Tabs.List>
                <Tabs.Tab value={0}>{t.option}1</Tabs.Tab>
                <Tabs.Tab value={1}>{t.option}2</Tabs.Tab>
                <Tabs.Tab value={2}>{t.option}3</Tabs.Tab>
                <Tabs.Indicator />
              </Tabs.List>
            </Tabs.Root>

            <Tabs.Root
              defaultValue={0}
              orientation="vertical"
              indicatorVariant="short"
              indicatorPosition="reverse"
              color="success"
            >
              <Tabs.List>
                <Tabs.Tab value={0}>{t.option}1</Tabs.Tab>
                <Tabs.Tab value={1}>{t.option}2</Tabs.Tab>
                <Tabs.Tab value={2}>{t.option}3</Tabs.Tab>
                <Tabs.Indicator />
              </Tabs.List>
            </Tabs.Root>
          </div>
        </div>

        <div>
          <h3 className="demo-title">{t.scrollableShort}</h3>
          <Tabs.Root defaultValue={0} indicatorVariant="short" color="primary">
            <Tabs.List>
              {Array.from({ length: 8 }, (_, idx) => (
                <Tabs.Tab key={idx} value={idx}>
                  {t.option}
                  {idx + 1}
                </Tabs.Tab>
              ))}
              <Tabs.Indicator />
            </Tabs.List>
          </Tabs.Root>
        </div>
      </div>
    </section>
  )
}
