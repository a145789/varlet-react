import { useState } from 'react'
import type { ReactNode } from 'react'
import { Tabs } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basic: '基本使用',
  disabled: '禁用选项',
  scroll: '开启滚动',
  viewRelation: '视图联动',
  option: '选项',
  text1: '呜啦啦啦火车笛，随着奔腾的马蹄。\n小妹妹吹着口琴，夕阳下美了剪影。',
  text2: '很多人不长眼睛，嚣张都靠武器。\n赤手空拳就缩成蚂蚁。',
  text3: '你们一起上，我在赶时间。\n正义呼唤我，美女需要我。',
}

const EN = {
  basic: 'Basic Usage',
  disabled: 'Tab Disabled',
  scroll: 'Enable Scroll',
  viewRelation: 'View Relation',
  option: 'Option ',
  text1: 'The way she came into the place.\nI knew right then and there.',
  text2: 'The girl was persuasive.\nThe girl I could not trust.',
  text3: "She's so dangerous.\nThe girl is so dangerous.",
}

export default function TabsBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [relation, setRelation] = useState<string | number>(0)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.basic}</h3>
        <Tabs.Root defaultValue={0}>
          <Tabs.List>
            <Tabs.Tab value={0}>{t.option}1</Tabs.Tab>
            <Tabs.Tab value={1}>{t.option}2</Tabs.Tab>
            <Tabs.Tab value={2}>{t.option}3</Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
        </Tabs.Root>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.disabled}</h3>
        <Tabs.Root defaultValue={0} color="primary">
          <Tabs.List>
            <Tabs.Tab value={0}>{t.option}1</Tabs.Tab>
            <Tabs.Tab value={1}>{t.option}2</Tabs.Tab>
            <Tabs.Tab value={2} disabled>
              {t.disabled}
            </Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
        </Tabs.Root>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.scroll}</h3>
        <Tabs.Root defaultValue={0} color="primary">
          <Tabs.List className="overflow-x-auto">
            {Array.from({ length: 8 }, (_, idx) => (
              <Tabs.Tab key={idx} value={idx}>
                {t.option}
                {idx + 1}
              </Tabs.Tab>
            ))}
            <Tabs.Indicator />
          </Tabs.List>
        </Tabs.Root>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.viewRelation}</h3>
        <Tabs.Root value={relation} onValueChange={setRelation} color="primary">
          <Tabs.List>
            <Tabs.Tab value={0}>{t.option}1</Tabs.Tab>
            <Tabs.Tab value={1}>{t.option}2</Tabs.Tab>
            <Tabs.Tab value={2}>{t.option}3</Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
          <Tabs.Panel value={0} className="whitespace-pre-line py-2 text-sm text-on-surface">
            {t.text1}
          </Tabs.Panel>
          <Tabs.Panel value={1} className="whitespace-pre-line py-2 text-sm text-on-surface">
            {t.text2}
          </Tabs.Panel>
          <Tabs.Panel value={2} className="whitespace-pre-line py-2 text-sm text-on-surface">
            {t.text3}
          </Tabs.Panel>
        </Tabs.Root>
      </section>
    </div>
  )
}
