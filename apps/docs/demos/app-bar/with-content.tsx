import { useState } from 'react'
import type { ReactNode } from 'react'
import { AppBar, Button, Icon, Tabs } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '扩展内容',
  option: '选项卡',
}

const EN = {
  title: 'Custom Content',
  option: 'OPTION',
}

export default function AppBarWithContentDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [tab, setTab] = useState<string | number>(0)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <AppBar
        round
        color="linear-gradient(to right top, rgba(29, 68, 147, 0.82) 0%, rgba(74, 198, 170, 0.92) 100%)"
        textColor="#ffffff"
        left={
          <Button
            variant="text"
            shape="round"
            size="small"
            className="text-inherit"
            aria-label="Back"
          >
            <Icon name="arrow-left" size={22} />
          </Button>
        }
        right={
          <div className="flex items-center">
            <Button
              variant="text"
              shape="round"
              size="small"
              className="text-inherit"
              aria-label="Search"
            >
              <Icon name="magnify" size={20} />
            </Button>
            <Button
              variant="text"
              shape="round"
              size="small"
              className="text-inherit"
              aria-label="Favorite"
            >
              <Icon name="heart" size={20} />
            </Button>
            <Button
              variant="text"
              shape="round"
              size="small"
              className="text-inherit"
              aria-label="More"
            >
              <Icon name="dots-vertical" size={20} />
            </Button>
          </div>
        }
      >
        <Tabs.Root value={tab} onValueChange={setTab} className="mt-12">
          <Tabs.List className="bg-transparent">
            <Tabs.Tab value={0} className="text-white/75 data-[active]:text-white">
              {t.option}
            </Tabs.Tab>
            <Tabs.Tab value={1} className="text-white/75 data-[active]:text-white">
              {t.option}
            </Tabs.Tab>
            <Tabs.Tab value={2} className="text-white/75 data-[active]:text-white">
              {t.option}
            </Tabs.Tab>
            <Tabs.Indicator className="bg-white" />
          </Tabs.List>
        </Tabs.Root>
      </AppBar>
    </section>
  )
}
