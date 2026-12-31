import type { ReactNode } from 'react'
import { Tabs } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  short: '短指示器',
  reverse: '指示器位置反转',
  option: '选项',
}

const EN = {
  short: 'Short Indicator',
  reverse: 'Indicator Position Reverse',
  option: 'Option ',
}

export default function TabsIndicatorsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.short}</h3>
        <Tabs.Root defaultValue={0} indicatorVariant="short">
          <Tabs.List>
            <Tabs.Tab value={0}>{t.option}1</Tabs.Tab>
            <Tabs.Tab value={1}>{t.option}2</Tabs.Tab>
            <Tabs.Tab value={2}>{t.option}3</Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
        </Tabs.Root>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.reverse}</h3>
        <div className="flex flex-col gap-4">
          <Tabs.Root defaultValue={0} indicatorPosition="reverse">
            <Tabs.List>
              <Tabs.Tab value={0}>{t.option}1</Tabs.Tab>
              <Tabs.Tab value={1}>{t.option}2</Tabs.Tab>
              <Tabs.Tab value={2}>{t.option}3</Tabs.Tab>
              <Tabs.Indicator />
            </Tabs.List>
          </Tabs.Root>

          <Tabs.Root
            defaultValue={0}
            indicatorVariant="short"
            indicatorPosition="reverse"
            color="primary"
          >
            <Tabs.List>
              <Tabs.Tab value={0}>{t.option}1</Tabs.Tab>
              <Tabs.Tab value={1}>{t.option}2</Tabs.Tab>
              <Tabs.Tab value={2}>{t.option}3</Tabs.Tab>
              <Tabs.Indicator />
            </Tabs.List>
          </Tabs.Root>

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
              color="primary"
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
      </section>
    </div>
  )
}
