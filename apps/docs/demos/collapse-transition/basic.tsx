import { useState } from 'react'
import type { ReactNode } from 'react'
import { CollapseTransition, Divider, Switch } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '基本使用',
  body: '不要温和地走进那良夜，老年应当在日暮时燃烧咆哮；怒斥，怒斥光明的消逝。虽然智慧的人临终时懂得黑暗有理，因为他们的话没有迸发出闪电，他们 也并不温和地走进那个良夜。善良的人，当最后一浪过去，高呼他们脆弱的善行 可能曾会多么光辉地在绿色的海湾里舞蹈，怒斥，怒斥光明的消逝。',
}

const en = {
  sectionTitle: 'Basic Usage',
  body: 'Do not go gentle into that good night, Old age should burn and rave at close of day; Rage, rage against the dying of the light. Though wise men at their end know dark is right, Because their words had forked no lightning they Do not go gentle into that good night. Good men, the last wave by, crying how bright Their frail deeds might have danced in a green bay, Rage, rage against the dying of the light.',
}

export default function CollapseTransitionBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [expand, setExpand] = useState(true)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Switch checked={expand} onCheckedChange={setExpand} />
      <Divider />
      <CollapseTransition expand={expand}>
        <div className="text-sm leading-relaxed text-on-surface">{t.body}</div>
      </CollapseTransition>
    </section>
  )
}
