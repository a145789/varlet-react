import { useState } from 'react'
import type { ReactNode } from 'react'
import { Tabs } from '@clencat/varlet-react'
import type { TabsValue } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  viewRelation: '视图联动',
  option: '选项',
  text1:
    '呜啦啦啦火车笛，随着奔腾的马蹄。\n小妹妹吹着口琴，夕阳下美了剪影。\n我用子弹写日记，介绍完了风景。\n接下来换介绍我自己。\n我虽然是个牛仔，在酒吧只点牛奶。\n为什么不喝啤酒，因为啤酒伤身体。',
  text2:
    '很多人不长眼睛，嚣张都靠武器。\n赤手空拳就缩成蚂蚁。\n不用麻烦了，不用麻烦了。\n不用麻烦，不用麻烦了，不用麻烦了。',
  text3:
    '你们一起上，我在赶时间。\n每天决斗观众都累了，英雄也累了。\n不用麻烦了，不用麻烦了。\n副歌不长你们有几个，一起上好了。\n正义呼唤我，美女需要我。\n牛仔很忙的。',
}

const EN = {
  viewRelation: 'View Relation',
  option: 'Option',
  text1:
    'The way she came into the place.\nI knew right then and there.\nthere was something different about this girl.',
  text2:
    'The girl was persuasive.\nthe girl I could not trust.\nThe girl was bad.\nthe girl was dangerous.\nI never know.',
  text3:
    "She's so dangerous.\nthe girl is so dangerous.\nTake away my money, throw away my time.\nYou can call me honey.\nbut you're no damn good for me.",
}

export default function TabsViewRelationDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [active, setActive] = useState<TabsValue>(0)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.viewRelation}</h3>
      <Tabs.Root
        value={active}
        onValueChange={setActive}
        elevation
        color="var(--color-primary)"
        activeColor="var(--color-on-primary)"
        inactiveColor="var(--color-on-info)"
        offsetTop={50}
      >
        <Tabs.List>
          <Tabs.Tab value={0}>{t.option}1</Tabs.Tab>
          <Tabs.Tab value={1}>{t.option}2</Tabs.Tab>
          <Tabs.Tab value={2}>{t.option}3</Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
        <Tabs.Panel value={0} className="my-2">
          {t.text1}
        </Tabs.Panel>
        <Tabs.Panel value={1} className="my-2">
          {t.text2}
        </Tabs.Panel>
        <Tabs.Panel value={2} className="my-2">
          {t.text3}
        </Tabs.Panel>
      </Tabs.Root>
    </section>
  )
}
