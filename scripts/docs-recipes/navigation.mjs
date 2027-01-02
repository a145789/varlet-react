export default {
  tabs: {
    title: 'Tabs',
    zh: {
      summary:
        '`Tabs` 基于 `@base-ui/react/tabs` 封装，通过 `Tabs.Root`、`Tabs.List`、`Tabs.Tab`、`Tabs.Indicator`、`Tabs.Panel` 提供可访问的选项卡切换、指示器动画、面板滑动与吸顶能力。',
      notes: [
        '`Tabs.Root` 的 `defaultValue` 默认为 `0`，`value`/`defaultValue` 为 `string | number`；`onValueChange(value)` 在切换时触发，`onTabClick(value, event)` 在点击可用标签（即使已激活）时触发。',
        '`orientation` 默认 `"horizontal"`（可设为 `"vertical"`），`itemDirection` 默认 `"horizontal"`（可设为 `"vertical"` 让图标与文字垂直排列）；`indicatorVariant` 默认 `"full"`，设为 `"short"` 渲染 3px 厚、32px 居中的短指示器，也可在 `<Tabs.Indicator short />` 单独覆盖。',
        '`sticky` 默认 `false`，启用后由 `<Sticky>` 包裹 `Tabs.List`，可配合 `stickyCssMode`（默认 `false`）、`stickyZIndex`（默认 `10`）与 `offsetTop`（默认 `0`）。`actionsRef` 接收 `TabsHandle`（不是元素 ref），暴露 `resize()`（重新测量指示器并滚动当前标签居中）与 `resizeSticky()`；`Tabs.Root` 的 `ref` 仍指向根 `div`。',
        '`canSwipe` 默认 `true`，在 `<Tabs.Panel>` 上水平拖动超过阈值（面板宽度的 20%，限制在 40–80px）可切换标签；`animated` 默认 `true`，`loop` 默认 `false`。面板可用 `canSwipe`/`animated`/`loop` 单独覆盖，`keepMounted` 默认 `false` 控制非激活面板是否保留挂载。',
        '`Tabs.Tab` 必填 `value`，支持 `icon`、`disabled`、`ripple`（默认 `true`，遵循 `<VarletProvider ripple>`）；`Tabs.List` 支持 `activateOnFocus`（默认 `false`）与 `loopFocus`（默认 `true`）。可用 `color`、`activeColor`、`inactiveColor`、`disabledColor`、`indicatorColor`、`indicatorSize`、`indicatorPosition`、`elevation`（`true` 映射为 level 4）、`scrollable`（默认 `"auto"`）、`fixedBottom`、`safeArea` 定制外观；根元素输出 `data-tabs-root`、`data-item-direction`、`data-indicator-position`、`data-indicator-variant`、`data-scrollable`，指示器带 `data-short`，面板带 `data-can-swipe`/`data-animated`。',
      ],
      examples: [
        {
          title: '面板、滑动与命令式句柄',
          code: `import { useRef, useState } from 'react'
import { Button, Tabs } from '@clencat/varlet-react'
import type { TabsHandle, TabsValue } from '@clencat/varlet-react'

export default function TabsPanelsExample() {
  const [value, setValue] = useState<TabsValue>('overview')
  const actionsRef = useRef<TabsHandle | null>(null)

  return (
    <div className="flex flex-col gap-3">
      <Tabs.Root
        value={value}
        onValueChange={setValue}
        canSwipe
        loop
        actionsRef={actionsRef}
        className="w-full max-w-md rounded-shape-md bg-surface-container-low"
      >
        <Tabs.List>
          <Tabs.Tab value="overview">概览</Tabs.Tab>
          <Tabs.Tab value="details">详情</Tabs.Tab>
          <Tabs.Tab value="settings">设置</Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
        <Tabs.Panel value="overview" className="p-4 text-sm text-on-surface">
          在面板上左右拖动即可切换标签，已启用循环切换。
        </Tabs.Panel>
        <Tabs.Panel value="details" className="p-4 text-sm text-on-surface">
          通过 actionsRef 暴露的 resize() 可以重新测量指示器位置。
        </Tabs.Panel>
        <Tabs.Panel value="settings" className="p-4 text-sm text-on-surface">
          面板也可以单独设置 canSwipe、animated 与 loop。
        </Tabs.Panel>
      </Tabs.Root>
      <Button size="small" variant="tonal" onClick={() => actionsRef.current?.resize()}>
        重新计算指示器
      </Button>
    </div>
  )
}`,
        },
        {
          title: '短指示器与吸顶',
          code: `import { useRef, useState } from 'react'
import { Button, Tabs } from '@clencat/varlet-react'
import type { TabsHandle, TabsValue } from '@clencat/varlet-react'

export default function TabsStickyShortExample() {
  const [value, setValue] = useState<TabsValue>('a')
  const actionsRef = useRef<TabsHandle | null>(null)

  return (
    <div className="flex flex-col gap-3">
      <div className="h-56 overflow-y-auto rounded-shape-md bg-surface-container-low">
        <Tabs.Root
          value={value}
          onValueChange={setValue}
          sticky
          stickyZIndex={10}
          offsetTop={0}
          indicatorVariant="short"
          indicatorPosition="reverse"
          elevation={2}
          actionsRef={actionsRef}
        >
          <Tabs.List>
            <Tabs.Tab value="a">概览</Tabs.Tab>
            <Tabs.Tab value="b">详情</Tabs.Tab>
            <Tabs.Tab value="c">设置</Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
          <Tabs.Panel value="a" className="h-64 p-4 text-sm text-on-surface">
            概览面板内容，向下滚动即可看到标签栏吸顶。
          </Tabs.Panel>
          <Tabs.Panel value="b" className="h-64 p-4 text-sm text-on-surface">
            详情面板内容，向下滚动即可看到标签栏吸顶。
          </Tabs.Panel>
          <Tabs.Panel value="c" className="h-64 p-4 text-sm text-on-surface">
            设置面板内容，向下滚动即可看到标签栏吸顶。
          </Tabs.Panel>
        </Tabs.Root>
      </div>
      <Button size="small" variant="outlined" onClick={() => actionsRef.current?.resizeSticky()}>
        刷新吸顶位置
      </Button>
    </div>
  )
}`,
        },
        {
          title: '图标标签、禁用项与自定义样式',
          code: `import { useState } from 'react'
import { Icon, Tabs } from '@clencat/varlet-react'
import type { TabsValue } from '@clencat/varlet-react'

export default function TabsIconsDisabledExample() {
  const [value, setValue] = useState<TabsValue>(0)

  return (
    <Tabs.Root
      value={value}
      onValueChange={setValue}
      elevation
      color="var(--color-primary)"
      activeColor="var(--color-on-primary)"
      inactiveColor="var(--color-on-info)"
      className="w-full max-w-md"
    >
      <Tabs.List activateOnFocus loopFocus>
        <Tabs.Tab value={0} icon={<Icon name="home" size={18} />}>
          首页
        </Tabs.Tab>
        <Tabs.Tab value={1} icon={<Icon name="magnify" size={18} />}>
          搜索
        </Tabs.Tab>
        <Tabs.Tab value={2} icon={<Icon name="cog" size={18} />} disabled>
          不可用
        </Tabs.Tab>
        <Tabs.Indicator short />
      </Tabs.List>
      <Tabs.Panel value={0} className="p-4 text-sm text-on-surface">
        首页面板
      </Tabs.Panel>
      <Tabs.Panel value={1} className="p-4 text-sm text-on-surface">
        搜索面板
      </Tabs.Panel>
      <Tabs.Panel value={2} className="p-4 text-sm text-on-surface">
        不可用面板
      </Tabs.Panel>
    </Tabs.Root>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Tabs` wraps `@base-ui/react/tabs` and exposes `Tabs.Root`, `Tabs.List`, `Tabs.Tab`, `Tabs.Indicator`, and `Tabs.Panel` for accessible tab switching with animated indicators, swipeable panels, and sticky tab strips.',
      notes: [
        '`Tabs.Root` defaults `defaultValue` to `0`, and `value`/`defaultValue` accept `string | number`. `onValueChange(value)` fires when the active tab changes, while `onTabClick(value, event)` fires whenever an enabled tab is clicked, even if already active.',
        '`orientation` defaults to `"horizontal"` (can be `"vertical"`), and `itemDirection` defaults to `"horizontal"` (`"vertical"` stacks icon and label). `indicatorVariant` defaults to `"full"`; setting it to `"short"` renders a 3px thick, 32px centered indicator, which can be overridden per `<Tabs.Indicator short />`.',
        '`sticky` defaults to `false`; enabling it wraps `Tabs.List` in `<Sticky>` and works with `stickyCssMode` (default `false`), `stickyZIndex` (default `10`), and `offsetTop` (default `0`). `actionsRef` receives a `TabsHandle` (not an element ref) exposing `resize()` to remeasure the indicator and center the active tab, and `resizeSticky()` to refresh sticky positioning; `Tabs.Root` `ref` still points to the root `div`.',
        '`canSwipe` defaults to `true`; dragging horizontally on a `<Tabs.Panel>` past the threshold (20% of panel width, clamped to 40–80px) switches tabs. `animated` defaults to `true` and `loop` defaults to `false`. Each panel can override `canSwipe`/`animated`/`loop`, and `keepMounted` defaults to `false` for inactive panels.',
        '`Tabs.Tab` requires `value` and supports `icon`, `disabled`, and `ripple` (default `true`, honoring `<VarletProvider ripple>`). `Tabs.List` supports `activateOnFocus` (default `false`) and `loopFocus` (default `true`). Customize with `color`, `activeColor`, `inactiveColor`, `disabledColor`, `indicatorColor`, `indicatorSize`, `indicatorPosition`, `elevation` (`true` maps to level 4), `scrollable` (default `"auto"`), `fixedBottom`, and `safeArea`; the root emits `data-tabs-root`, `data-item-direction`, `data-indicator-position`, `data-indicator-variant`, `data-scrollable`, the indicator emits `data-short`, and panels emit `data-can-swipe`/`data-animated`.',
      ],
      examples: [
        {
          title: 'Panels, Swiping & Imperative Handle',
          code: `import { useRef, useState } from 'react'
import { Button, Tabs } from '@clencat/varlet-react'
import type { TabsHandle, TabsValue } from '@clencat/varlet-react'

export default function TabsPanelsExample() {
  const [value, setValue] = useState<TabsValue>('overview')
  const actionsRef = useRef<TabsHandle | null>(null)

  return (
    <div className="flex flex-col gap-3">
      <Tabs.Root
        value={value}
        onValueChange={setValue}
        canSwipe
        loop
        actionsRef={actionsRef}
        className="w-full max-w-md rounded-shape-md bg-surface-container-low"
      >
        <Tabs.List>
          <Tabs.Tab value="overview">Overview</Tabs.Tab>
          <Tabs.Tab value="details">Details</Tabs.Tab>
          <Tabs.Tab value="settings">Settings</Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
        <Tabs.Panel value="overview" className="p-4 text-sm text-on-surface">
          Drag horizontally on the panel to switch tabs with looping enabled.
        </Tabs.Panel>
        <Tabs.Panel value="details" className="p-4 text-sm text-on-surface">
          Call resize() through actionsRef to remeasure the indicator.
        </Tabs.Panel>
        <Tabs.Panel value="settings" className="p-4 text-sm text-on-surface">
          Each panel can override canSwipe, animated, and loop independently.
        </Tabs.Panel>
      </Tabs.Root>
      <Button size="small" variant="tonal" onClick={() => actionsRef.current?.resize()}>
        Recalculate indicator
      </Button>
    </div>
  )
}`,
        },
        {
          title: 'Short Indicator & Sticky Strip',
          code: `import { useRef, useState } from 'react'
import { Button, Tabs } from '@clencat/varlet-react'
import type { TabsHandle, TabsValue } from '@clencat/varlet-react'

export default function TabsStickyShortExample() {
  const [value, setValue] = useState<TabsValue>('a')
  const actionsRef = useRef<TabsHandle | null>(null)

  return (
    <div className="flex flex-col gap-3">
      <div className="h-56 overflow-y-auto rounded-shape-md bg-surface-container-low">
        <Tabs.Root
          value={value}
          onValueChange={setValue}
          sticky
          stickyZIndex={10}
          offsetTop={0}
          indicatorVariant="short"
          indicatorPosition="reverse"
          elevation={2}
          actionsRef={actionsRef}
        >
          <Tabs.List>
            <Tabs.Tab value="a">General</Tabs.Tab>
            <Tabs.Tab value="b">Details</Tabs.Tab>
            <Tabs.Tab value="c">Settings</Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
          <Tabs.Panel value="a" className="h-64 p-4 text-sm text-on-surface">
            General panel content. Scroll down to see the tab strip stick to the top.
          </Tabs.Panel>
          <Tabs.Panel value="b" className="h-64 p-4 text-sm text-on-surface">
            Details panel content. Scroll down to see the tab strip stick to the top.
          </Tabs.Panel>
          <Tabs.Panel value="c" className="h-64 p-4 text-sm text-on-surface">
            Settings panel content. Scroll down to see the tab strip stick to the top.
          </Tabs.Panel>
        </Tabs.Root>
      </div>
      <Button size="small" variant="outlined" onClick={() => actionsRef.current?.resizeSticky()}>
        Refresh sticky position
      </Button>
    </div>
  )
}`,
        },
        {
          title: 'Icon Tabs, Disabled State & Custom Colors',
          code: `import { useState } from 'react'
import { Icon, Tabs } from '@clencat/varlet-react'
import type { TabsValue } from '@clencat/varlet-react'

export default function TabsIconsDisabledExample() {
  const [value, setValue] = useState<TabsValue>(0)

  return (
    <Tabs.Root
      value={value}
      onValueChange={setValue}
      elevation
      color="var(--color-primary)"
      activeColor="var(--color-on-primary)"
      inactiveColor="var(--color-on-info)"
      className="w-full max-w-md"
    >
      <Tabs.List activateOnFocus loopFocus>
        <Tabs.Tab value={0} icon={<Icon name="home" size={18} />}>
          Home
        </Tabs.Tab>
        <Tabs.Tab value={1} icon={<Icon name="magnify" size={18} />}>
          Search
        </Tabs.Tab>
        <Tabs.Tab value={2} icon={<Icon name="cog" size={18} />} disabled>
          Disabled
        </Tabs.Tab>
        <Tabs.Indicator short />
      </Tabs.List>
      <Tabs.Panel value={0} className="p-4 text-sm text-on-surface">
        Home panel
      </Tabs.Panel>
      <Tabs.Panel value={1} className="p-4 text-sm text-on-surface">
        Search panel
      </Tabs.Panel>
      <Tabs.Panel value={2} className="p-4 text-sm text-on-surface">
        Disabled panel
      </Tabs.Panel>
    </Tabs.Root>
  )
}`,
        },
      ],
    },
  },
  'index-bar': {
    title: 'IndexBar',
    zh: {
      summary:
        '`IndexBar` 是基于分区锚点的索引跳转组件，配合 `IndexAnchor` 自动生成右侧索引栏，支持吸顶表头、指针拖动 scrub、自定义标签渲染以及通过 `ref` 命令式滚动。',
      notes: [
        '`IndexBar` 按 DOM 顺序自动收集内部 `IndexAnchor` 并生成右侧索引栏。`sticky` 默认 `true`（JS 管理 `position: fixed` 表头），`stickyCssMode` 默认 `false` 可切换为原生 CSS `position: sticky`，`stickyOffsetTop` 默认 `0`。',
        '`listPosition` 默认 `"fixed"`；在局部滚动容器中使用时设为 `"absolute"` 并给外层定位容器添加 `relative`。`hideList` 默认 `false` 用于隐藏右侧索引栏；`zIndex` 默认 `1`，吸顶表头使用该值、索引栏使用 `zIndex + 2`。',
        '`duration` 默认 `0`（立即跳转），设为毫秒数后使用缓动滚动；`renderAnchorName(index)` 可自定义索引栏标签；`onChange(value)` 在滚动或拖动导致活跃锚点变化时触发，`onClick(value)` 在索引栏锚点被按下/选中时触发。',
        '`ref` 是 `IndexBarHandle`（暴露 `scrollTo(index)`），不是 DOM 元素；`IndexAnchor` 的 `ref` 指向区块根 `div`，`index` 必填，`children` 覆盖默认表头内容（未提供时显示 `index`）。',
        '右侧索引栏支持指针拖动 scrub：按下时触发 `onClick` 并跳转，拖动经过其他锚点时实时跳转（不重复触发 `onClick`）；`highlightColor` 同时作用于活跃索引项与活跃表头文字。根与锚点输出 `data-sticky-mode`（`"fixed"`/`"css"`），索引栏为 `data-index-rail`，索引项带 `data-index-item`/`data-active`（附 `aria-current`），锚点带 `data-index-anchor`。',
      ],
      examples: [
        {
          title: '局部滚动容器中的索引栏',
          code: `import { Cell, IndexAnchor, IndexBar } from '@clencat/varlet-react'

const LETTERS = Array.from({ length: 12 }, (_, index) => String.fromCharCode(65 + index))

export default function IndexBarLocalScrollExample() {
  return (
    <div className="relative h-72 overflow-y-auto rounded-shape-md bg-surface">
      <IndexBar listPosition="absolute" duration={240}>
        {LETTERS.map((letter) => (
          <div key={letter}>
            <IndexAnchor
              index={letter}
              className="flex h-10 items-center bg-primary-container px-3 text-sm text-on-primary-container"
            >
              {letter} 分组
            </IndexAnchor>
            <Cell title={letter + ' 条目一'} />
            <Cell title={letter + ' 条目二'} />
            <Cell title={letter + ' 条目三'} />
          </div>
        ))}
      </IndexBar>
    </div>
  )
}`,
        },
        {
          title: '命令式 scrollTo 与受控回调',
          code: `import { useRef, useState } from 'react'
import { Button, Cell, IndexAnchor, IndexBar } from '@clencat/varlet-react'
import type { IndexBarHandle, IndexBarValue } from '@clencat/varlet-react'

const SECTIONS = [
  { index: 'A', title: 'Alpha' },
  { index: 'B', title: 'Beta' },
  { index: 'C', title: 'Gamma' },
  { index: 'D', title: 'Delta' },
]

export default function IndexBarHandleExample() {
  const indexBarRef = useRef<IndexBarHandle | null>(null)
  const [active, setActive] = useState<IndexBarValue>('A')

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        {SECTIONS.map((section) => (
          <Button
            key={section.index}
            size="small"
            color="primary"
            variant={active === section.index ? 'filled' : 'outlined'}
            onClick={() => indexBarRef.current?.scrollTo(section.index)}
          >
            {section.index}
          </Button>
        ))}
      </div>
      <div className="relative h-64 overflow-y-auto rounded-shape-md bg-surface">
        <IndexBar
          ref={indexBarRef}
          listPosition="absolute"
          duration={300}
          highlightColor="var(--color-primary)"
          renderAnchorName={(index) => '#' + String(index)}
          onChange={setActive}
          onClick={(value) => setActive(value)}
        >
          {SECTIONS.map((section) => (
            <div key={section.index}>
              <IndexAnchor index={section.index}>{section.title}</IndexAnchor>
              <Cell title={section.title + ' content 1'} />
              <Cell title={section.title + ' content 2'} />
              <Cell title={section.title + ' content 3'} />
            </div>
          ))}
        </IndexBar>
      </div>
      <span className="text-xs text-on-surface-variant">当前区段：{String(active)}</span>
    </div>
  )
}`,
        },
        {
          title: '原生 CSS sticky 表头',
          code: `import { Cell, IndexAnchor, IndexBar } from '@clencat/varlet-react'

const SECTIONS = ['A', 'B', 'C', 'D']

export default function IndexBarCssStickyExample() {
  return (
    <div className="relative h-72 overflow-y-auto rounded-shape-md bg-surface">
      <IndexBar
        listPosition="absolute"
        stickyCssMode
        stickyOffsetTop={0}
        duration={200}
        highlightColor="var(--color-primary)"
      >
        {SECTIONS.map((letter) => (
          <div key={letter}>
            <IndexAnchor index={letter} className="flex h-10 items-center px-3 text-sm">
              分组 {letter}
            </IndexAnchor>
            <Cell title={letter + ' 内容一'} />
            <Cell title={letter + ' 内容二'} />
            <Cell title={letter + ' 内容三'} />
            <Cell title={letter + ' 内容四'} />
          </div>
        ))}
      </IndexBar>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`IndexBar` is a section anchor jump list that pairs with `IndexAnchor` to build a right-side index rail automatically, with sticky headers, pointer drag scrubbing, custom anchor rendering, and imperative scrolling through `ref`.',
      notes: [
        '`IndexBar` collects nested `IndexAnchor` elements in DOM order and builds the right-side index rail. `sticky` defaults to `true` (JS-managed `position: fixed` headers); `stickyCssMode` defaults to `false` and switches to native CSS `position: sticky`; `stickyOffsetTop` defaults to `0`.',
        '`listPosition` defaults to `"fixed"`. When embedding inside a local scroll container, set it to `"absolute"` and make the outer container `relative`. `hideList` defaults to `false` to hide the rail. `zIndex` defaults to `1`; headers use this value and the rail uses `zIndex + 2`.',
        '`duration` defaults to `0` (instant jump); a millisecond value enables eased scrolling. `renderAnchorName(index)` customizes rail labels. `onChange(value)` fires when the active anchor changes while scrolling or scrubbing, and `onClick(value)` fires when a rail anchor is pressed or selected.',
        '`ref` is an `IndexBarHandle` exposing `scrollTo(index)`, not a DOM element. `IndexAnchor` `ref` points to the section root `div`; `index` is required and `children` overrides the default header content (which falls back to `index`).',
        'The right-side rail supports pointer drag scrubbing: pointer down triggers `onClick` and jumps, while dragging across other anchors jumps in real time without repeating `onClick`. `highlightColor` applies to both the active rail item and active header text. The root and anchors emit `data-sticky-mode` (`"fixed"`/`"css"`), the rail emits `data-index-rail`, rail items emit `data-index-item`/`data-active` (with `aria-current`), and anchors emit `data-index-anchor`.',
      ],
      examples: [
        {
          title: 'Index Bar in a Local Scroll Container',
          code: `import { Cell, IndexAnchor, IndexBar } from '@clencat/varlet-react'

const LETTERS = Array.from({ length: 12 }, (_, index) => String.fromCharCode(65 + index))

export default function IndexBarLocalScrollExample() {
  return (
    <div className="relative h-72 overflow-y-auto rounded-shape-md bg-surface">
      <IndexBar listPosition="absolute" duration={240}>
        {LETTERS.map((letter) => (
          <div key={letter}>
            <IndexAnchor
              index={letter}
              className="flex h-10 items-center bg-primary-container px-3 text-sm text-on-primary-container"
            >
              Group {letter}
            </IndexAnchor>
            <Cell title={letter + ' item one'} />
            <Cell title={letter + ' item two'} />
            <Cell title={letter + ' item three'} />
          </div>
        ))}
      </IndexBar>
    </div>
  )
}`,
        },
        {
          title: 'Imperative scrollTo & Controlled Callbacks',
          code: `import { useRef, useState } from 'react'
import { Button, Cell, IndexAnchor, IndexBar } from '@clencat/varlet-react'
import type { IndexBarHandle, IndexBarValue } from '@clencat/varlet-react'

const SECTIONS = [
  { index: 'A', title: 'Alpha' },
  { index: 'B', title: 'Beta' },
  { index: 'C', title: 'Gamma' },
  { index: 'D', title: 'Delta' },
]

export default function IndexBarHandleExample() {
  const indexBarRef = useRef<IndexBarHandle | null>(null)
  const [active, setActive] = useState<IndexBarValue>('A')

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        {SECTIONS.map((section) => (
          <Button
            key={section.index}
            size="small"
            color="primary"
            variant={active === section.index ? 'filled' : 'outlined'}
            onClick={() => indexBarRef.current?.scrollTo(section.index)}
          >
            {section.index}
          </Button>
        ))}
      </div>
      <div className="relative h-64 overflow-y-auto rounded-shape-md bg-surface">
        <IndexBar
          ref={indexBarRef}
          listPosition="absolute"
          duration={300}
          highlightColor="var(--color-primary)"
          renderAnchorName={(index) => '#' + String(index)}
          onChange={setActive}
          onClick={(value) => setActive(value)}
        >
          {SECTIONS.map((section) => (
            <div key={section.index}>
              <IndexAnchor index={section.index}>{section.title}</IndexAnchor>
              <Cell title={section.title + ' content 1'} />
              <Cell title={section.title + ' content 2'} />
              <Cell title={section.title + ' content 3'} />
            </div>
          ))}
        </IndexBar>
      </div>
      <span className="text-xs text-on-surface-variant">Active section: {String(active)}</span>
    </div>
  )
}`,
        },
        {
          title: 'Native CSS Sticky Headers',
          code: `import { Cell, IndexAnchor, IndexBar } from '@clencat/varlet-react'

const SECTIONS = ['A', 'B', 'C', 'D']

export default function IndexBarCssStickyExample() {
  return (
    <div className="relative h-72 overflow-y-auto rounded-shape-md bg-surface">
      <IndexBar
        listPosition="absolute"
        stickyCssMode
        stickyOffsetTop={0}
        duration={200}
        highlightColor="var(--color-primary)"
      >
        {SECTIONS.map((letter) => (
          <div key={letter}>
            <IndexAnchor index={letter} className="flex h-10 items-center px-3 text-sm">
              Group {letter}
            </IndexAnchor>
            <Cell title={letter + ' content one'} />
            <Cell title={letter + ' content two'} />
            <Cell title={letter + ' content three'} />
            <Cell title={letter + ' content four'} />
          </div>
        ))}
      </IndexBar>
    </div>
  )
}`,
        },
      ],
    },
  },
  'app-bar': {
    title: 'AppBar',
    zh: {
      summary:
        '`AppBar` 提供 MD3 顶部应用栏，支持标题对齐、工具栏尺寸、左右操作槽、背景预设或自定义颜色、背景图与渐变、边框/圆角/阴影，以及固定定位和扩展内容区域。',
      notes: [
        '`title`、`left`、`right` 渲染工具栏标题与左右槽位；`titlePosition` 默认 `"left"`，可选 `"left"`/`"center"`/`"right"`；`size` 默认 `"normal"`（54px），`"large"` 为 64px。',
        '`color` 默认 `"primary"`，支持预设 `"default"`/`"primary"`/`"surface"` 或任意 CSS 颜色；`textColor` 覆盖文字颜色；`image` 配合 `imageLinearGradient`（如 `"to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.2)"`）渲染带渐变遮罩的背景图；`border` 默认 `false`，`round` 默认 `false`，`elevation` 默认 `true`（`true` 映射为 level 3）。',
        '`fixed` 与 `placeholder` 默认 `false`；仅当两者同时启用时会在 `<header>` 后渲染等高占位元素，并通过 `ResizeObserver` 同步高度。`sticky` 默认 `false`，`safeAreaTop` 默认 `false`，`zIndex` 可覆盖层级。根 `<header>` 输出 `data-title-position`、`data-size` 及条件性的 `data-fixed`/`data-sticky`/`data-round`/`data-border`，占位元素带 `data-placeholder`。',
        '`children` 渲染在工具栏下方的扩展内容区；`classNames` 支持 `root`/`left`/`title`/`right`/`content`/`placeholder` 插槽；`ref` 指向 `<header>` 元素，其余原生属性透传。',
      ],
      examples: [
        {
          title: '标题对齐、左右槽位与尺寸',
          code: `import { AppBar, Button, Icon } from '@clencat/varlet-react'

export default function AppBarSlotsExample() {
  return (
    <div className="flex flex-col gap-4">
      <AppBar
        title="工作台"
        titlePosition="center"
        left={
          <Button
            variant="text"
            shape="round"
            size="small"
            className="text-inherit"
            aria-label="返回"
          >
            <Icon name="arrow-left" size={22} />
          </Button>
        }
        right={
          <Button
            variant="text"
            shape="round"
            size="small"
            className="text-inherit"
            aria-label="更多"
          >
            <Icon name="dots-vertical" size={20} />
          </Button>
        }
      />
      <AppBar
        size="large"
        title="大尺寸标题"
        color="surface"
        elevation={false}
        border
        left={
          <Button
            variant="text"
            shape="round"
            size="small"
            className="text-inherit"
            aria-label="菜单"
          >
            <Icon name="menu" size={20} />
          </Button>
        }
      />
      <AppBar title="右对齐标题" titlePosition="right" color="default" />
    </div>
  )
}`,
        },
        {
          title: '圆角、背景图与自定义渐变',
          code: `import { AppBar } from '@clencat/varlet-react'

const COVER = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="240"><rect width="800" height="240" fill="#3a7afe"/></svg>')

export default function AppBarBackgroundExample() {
  return (
    <div className="flex flex-col gap-4">
      <AppBar
        title="图片背景应用栏"
        color="primary"
        image={COVER}
        imageLinearGradient="to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.1)"
        textColor="#ffffff"
        round
      />
      <AppBar
        title="自定义渐变"
        color="linear-gradient(to right top, rgba(29, 68, 147, 0.9), rgba(74, 198, 170, 0.9))"
        textColor="#ffffff"
        round
        elevation={2}
      />
      <AppBar title="表面色无阴影" color="surface" elevation={false} border />
    </div>
  )
}`,
        },
        {
          title: '固定定位、占位与扩展内容',
          code: `import { AppBar, Button, Icon } from '@clencat/varlet-react'

export default function AppBarFixedContentExample() {
  return (
    <div className="h-64 overflow-y-auto rounded-shape-md bg-surface">
      <AppBar
        fixed
        placeholder
        border
        safeAreaTop
        title="固定应用栏"
        classNames={{ content: 'border-t border-outline-variant' }}
        left={
          <Button
            variant="text"
            shape="round"
            size="small"
            className="text-inherit"
            aria-label="返回"
          >
            <Icon name="arrow-left" size={22} />
          </Button>
        }
      >
        <div className="px-4 py-2 text-xs text-on-surface-variant">扩展内容区域</div>
      </AppBar>
      <div className="flex flex-col gap-3 p-4 text-sm text-on-surface">
        <div>固定应用栏下方会渲染等高占位元素，避免内容被遮挡。</div>
        <div>滚动容器中的内容会自动随高度变化同步占位。</div>
      </div>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`AppBar` is an MD3 top app bar supporting title alignment, toolbar sizes, leading/trailing slots, preset or custom colors, background images with gradients, borders/round corners/elevation, fixed positioning, and an extension content area.',
      notes: [
        '`title`, `left`, and `right` render the toolbar title and side slots. `titlePosition` defaults to `"left"` and accepts `"left"`/`"center"`/`"right"`. `size` defaults to `"normal"` (54px); `"large"` is 64px.',
        '`color` defaults to `"primary"` and accepts presets `"default"`/`"primary"`/`"surface"` or any CSS color. `textColor` overrides text color. `image` with `imageLinearGradient` (for example `"to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.2)"`) renders a cover background image with a gradient overlay. `border` defaults to `false`, `round` defaults to `false`, and `elevation` defaults to `true` (`true` maps to level 3).',
        '`fixed` and `placeholder` default to `false`. Only when both are enabled is a spacer rendered after the `<header>` with its height synced through `ResizeObserver`. `sticky` defaults to `false`, `safeAreaTop` defaults to `false`, and `zIndex` can override stacking. The root `<header>` emits `data-title-position`, `data-size`, and conditional `data-fixed`/`data-sticky`/`data-round`/`data-border`, while the spacer carries `data-placeholder`.',
        '`children` renders below the toolbar as extension content. `classNames` supports `root`/`left`/`title`/`right`/`content`/`placeholder` slots. `ref` points to the `<header>` element and native attributes are forwarded.',
      ],
      examples: [
        {
          title: 'Title Alignment, Slots & Sizes',
          code: `import { AppBar, Button, Icon } from '@clencat/varlet-react'

export default function AppBarSlotsExample() {
  return (
    <div className="flex flex-col gap-4">
      <AppBar
        title="Workspace"
        titlePosition="center"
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
          <Button
            variant="text"
            shape="round"
            size="small"
            className="text-inherit"
            aria-label="More"
          >
            <Icon name="dots-vertical" size={20} />
          </Button>
        }
      />
      <AppBar
        size="large"
        title="Large Title"
        color="surface"
        elevation={false}
        border
        left={
          <Button
            variant="text"
            shape="round"
            size="small"
            className="text-inherit"
            aria-label="Menu"
          >
            <Icon name="menu" size={20} />
          </Button>
        }
      />
      <AppBar title="Right Aligned" titlePosition="right" color="default" />
    </div>
  )
}`,
        },
        {
          title: 'Round Corners, Background Image & Gradients',
          code: `import { AppBar } from '@clencat/varlet-react'

const COVER = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="240"><rect width="800" height="240" fill="#3a7afe"/></svg>')

export default function AppBarBackgroundExample() {
  return (
    <div className="flex flex-col gap-4">
      <AppBar
        title="Image Background App Bar"
        color="primary"
        image={COVER}
        imageLinearGradient="to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.1)"
        textColor="#ffffff"
        round
      />
      <AppBar
        title="Custom Gradient"
        color="linear-gradient(to right top, rgba(29, 68, 147, 0.9), rgba(74, 198, 170, 0.9))"
        textColor="#ffffff"
        round
        elevation={2}
      />
      <AppBar title="Surface Without Shadow" color="surface" elevation={false} border />
    </div>
  )
}`,
        },
        {
          title: 'Fixed Positioning, Placeholder & Extension Content',
          code: `import { AppBar, Button, Icon } from '@clencat/varlet-react'

export default function AppBarFixedContentExample() {
  return (
    <div className="h-64 overflow-y-auto rounded-shape-md bg-surface">
      <AppBar
        fixed
        placeholder
        border
        safeAreaTop
        title="Fixed App Bar"
        classNames={{ content: 'border-t border-outline-variant' }}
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
      >
        <div className="px-4 py-2 text-xs text-on-surface-variant">Extension content</div>
      </AppBar>
      <div className="flex flex-col gap-3 p-4 text-sm text-on-surface">
        <div>A placeholder spacer is rendered after a fixed app bar to prevent content overlap.</div>
        <div>The spacer height stays in sync when the app bar height changes.</div>
      </div>
    </div>
  )
}`,
        },
      ],
    },
  },
  'bottom-navigation': {
    title: 'BottomNavigation',
    zh: {
      summary:
        '`BottomNavigation` 是 MD3 底部导航栏，由 `BottomNavigation.Root` 与 `BottomNavigation.Item` 组成，支持受控/非受控值、切换前守卫、胶囊指示器、徽标、禁用项、固定定位、占位与居中 FAB。',
      notes: [
        '`BottomNavigation.Root` 的 `value`/`defaultValue` 为 `string | number`，`onValueChange(value)` 在切换时触发；`beforeChange(nextValue)` 可返回 `false`（或 resolve 为 `false` 的 Promise）阻止切换，返回其他值或 `void` 则允许切换。',
        '`variant` 默认 `false`，设为 `true` 启用 MD3 胶囊指示器（最小高度 66px）；`animated` 默认 `true`；`fixed` 与 `placeholder` 默认 `false`（仅两者同时为 true 时渲染等高占位元素）；`border` 与 `safeArea` 默认 `false`；`elevation` 默认 `false`（`true` 映射为 level 3）；`zIndex` 可覆盖层级。根 `<nav>` 输出 `data-variant`/`data-animated`/`data-fixed`/`data-border`，Item 输出 `data-active`/`data-disabled` 及 `data-variant`/`data-animated`（激活项附 `aria-current="page"`），占位元素带 `data-placeholder`。',
        '`BottomNavigation.Item` 必填 `value`，支持 `label`（未提供时回退 `children`）、`icon`、`badge`（`true` 渲染圆点、数字/字符串渲染 `<Badge>`、其他节点自定义）以及 `disabled`。菜单项内置 `useRipple`，禁用项或 `<VarletProvider ripple={false}>` 时不会出现波纹。',
        '`fab` 渲染为居中悬浮在导航栏顶部边缘的节点；`ref` 指向根 `<nav>`，Item 的 `ref` 指向 `<button>`，其余原生属性透传。',
      ],
      examples: [
        {
          title: '基础受控导航',
          code: `import { useState } from 'react'
import { BottomNavigation, Icon } from '@clencat/varlet-react'
import type { BottomNavigationValue } from '@clencat/varlet-react'

export default function BottomNavigationBasicExample() {
  const [value, setValue] = useState<BottomNavigationValue>('home')

  return (
    <div className="flex flex-col gap-3">
      <div className="rounded-shape-md bg-surface-container-low p-4 text-sm text-on-surface">
        当前页面：{String(value)}
      </div>
      <BottomNavigation.Root value={value} onValueChange={setValue} border elevation>
        <BottomNavigation.Item
          value="home"
          label="首页"
          icon={<Icon name="home" size={22} />}
        />
        <BottomNavigation.Item
          value="search"
          label="搜索"
          icon={<Icon name="magnify" size={22} />}
        />
        <BottomNavigation.Item
          value="account"
          label="我的"
          icon={<Icon name="account-circle" size={22} />}
        />
      </BottomNavigation.Root>
    </div>
  )
}`,
        },
        {
          title: '胶囊指示器、徽标与 FAB',
          code: `import { useState } from 'react'
import { BottomNavigation, Button, Icon } from '@clencat/varlet-react'
import type { BottomNavigationValue } from '@clencat/varlet-react'

export default function BottomNavigationVariantExample() {
  const [value, setValue] = useState<BottomNavigationValue>('home')
  const [created, setCreated] = useState(0)

  return (
    <div className="flex flex-col gap-3 pt-4">
      <BottomNavigation.Root
        value={value}
        onValueChange={setValue}
        variant
        border
        safeArea
        fab={
          <Button
            shape="fab"
            color="primary"
            aria-label="新建"
            onClick={() => setCreated((count) => count + 1)}
          >
            <Icon name="plus" size={24} />
          </Button>
        }
      >
        <BottomNavigation.Item
          value="home"
          label="首页"
          icon={<Icon name="home" size={22} />}
        />
        <BottomNavigation.Item
          value="search"
          label="搜索"
          icon={<Icon name="magnify" size={22} />}
          badge={3}
        />
        <BottomNavigation.Item
          value="favorite"
          label="收藏"
          icon={<Icon name="heart" size={22} />}
          badge
        />
        <BottomNavigation.Item
          value="account"
          label="我的"
          icon={<Icon name="account-circle" size={22} />}
          disabled
        />
      </BottomNavigation.Root>
      <span className="text-xs text-on-surface-variant">
        当前值：{String(value)}，已新建 {created} 次
      </span>
    </div>
  )
}`,
        },
        {
          title: '切换前守卫 beforeChange',
          code: `import { useState } from 'react'
import { BottomNavigation, Button, Icon } from '@clencat/varlet-react'
import type { BottomNavigationValue } from '@clencat/varlet-react'

export default function BottomNavigationGuardExample() {
  const [value, setValue] = useState<BottomNavigationValue>('home')
  const [locked, setLocked] = useState(true)
  const [message, setMessage] = useState('点击“我的”查看守卫拦截')

  async function guard(next: BottomNavigationValue) {
    if (next === 'account' && locked) {
      await new Promise((resolve) => setTimeout(resolve, 500))
      setMessage('已拦截切换到“我的”，请先解锁')
      return false
    }
    return true
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm text-on-surface">{message}</span>
        <Button size="small" variant="tonal" onClick={() => setLocked((prev) => !prev)}>
          {locked ? '解锁“我的”' : '锁定“我的”'}
        </Button>
      </div>
      <BottomNavigation.Root value={value} onValueChange={setValue} beforeChange={guard} border>
        <BottomNavigation.Item
          value="home"
          label="首页"
          icon={<Icon name="home" size={22} />}
        />
        <BottomNavigation.Item
          value="search"
          label="搜索"
          icon={<Icon name="magnify" size={22} />}
        />
        <BottomNavigation.Item
          value="account"
          label="我的"
          icon={<Icon name="account-circle" size={22} />}
        />
      </BottomNavigation.Root>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`BottomNavigation` is an MD3 bottom navigation bar composed of `BottomNavigation.Root` and `BottomNavigation.Item`, supporting controlled/uncontrolled values, a `beforeChange` guard, pill indicator variant, badges, disabled items, fixed positioning, placeholders, and a centered FAB slot.',
      notes: [
        '`BottomNavigation.Root` accepts `string | number` `value`/`defaultValue` and calls `onValueChange(value)` on change. `beforeChange(nextValue)` can return `false` (or a Promise resolving to `false`) to cancel the switch; any other value or `void` allows it.',
        '`variant` defaults to `false`; `true` enables the MD3 active pill indicator (66px minimum height). `animated` defaults to `true`. `fixed` and `placeholder` default to `false` (a spacer is rendered only when both are true). `border` and `safeArea` default to `false`. `elevation` defaults to `false` (`true` maps to level 3). `zIndex` overrides stacking. The root `<nav>` emits `data-variant`/`data-animated`/`data-fixed`/`data-border`, items emit `data-active`/`data-disabled` plus `data-variant`/`data-animated` (active items also set `aria-current="page"`), and the spacer carries `data-placeholder`.',
        '`BottomNavigation.Item` requires `value` and supports `label` (falls back to `children`), `icon`, `badge` (`true` renders a dot, a number/string renders `<Badge>`, other nodes render custom content), and `disabled`. Items use `useRipple` internally; ripples are suppressed when disabled or when `<VarletProvider ripple={false}>`.',
        '`fab` renders a node floating centered on the top edge of the bar. `ref` points to the root `<nav>`, item `ref` points to the `<button>`, and native attributes are forwarded.',
      ],
      examples: [
        {
          title: 'Basic Controlled Navigation',
          code: `import { useState } from 'react'
import { BottomNavigation, Icon } from '@clencat/varlet-react'
import type { BottomNavigationValue } from '@clencat/varlet-react'

export default function BottomNavigationBasicExample() {
  const [value, setValue] = useState<BottomNavigationValue>('home')

  return (
    <div className="flex flex-col gap-3">
      <div className="rounded-shape-md bg-surface-container-low p-4 text-sm text-on-surface">
        Active page: {String(value)}
      </div>
      <BottomNavigation.Root value={value} onValueChange={setValue} border elevation>
        <BottomNavigation.Item
          value="home"
          label="Home"
          icon={<Icon name="home" size={22} />}
        />
        <BottomNavigation.Item
          value="search"
          label="Search"
          icon={<Icon name="magnify" size={22} />}
        />
        <BottomNavigation.Item
          value="account"
          label="Account"
          icon={<Icon name="account-circle" size={22} />}
        />
      </BottomNavigation.Root>
    </div>
  )
}`,
        },
        {
          title: 'Pill Variant, Badges & FAB',
          code: `import { useState } from 'react'
import { BottomNavigation, Button, Icon } from '@clencat/varlet-react'
import type { BottomNavigationValue } from '@clencat/varlet-react'

export default function BottomNavigationVariantExample() {
  const [value, setValue] = useState<BottomNavigationValue>('home')
  const [created, setCreated] = useState(0)

  return (
    <div className="flex flex-col gap-3 pt-4">
      <BottomNavigation.Root
        value={value}
        onValueChange={setValue}
        variant
        border
        safeArea
        fab={
          <Button
            shape="fab"
            color="primary"
            aria-label="Create"
            onClick={() => setCreated((count) => count + 1)}
          >
            <Icon name="plus" size={24} />
          </Button>
        }
      >
        <BottomNavigation.Item
          value="home"
          label="Home"
          icon={<Icon name="home" size={22} />}
        />
        <BottomNavigation.Item
          value="search"
          label="Search"
          icon={<Icon name="magnify" size={22} />}
          badge={3}
        />
        <BottomNavigation.Item
          value="favorite"
          label="Favorite"
          icon={<Icon name="heart" size={22} />}
          badge
        />
        <BottomNavigation.Item
          value="account"
          label="Account"
          icon={<Icon name="account-circle" size={22} />}
          disabled
        />
      </BottomNavigation.Root>
      <span className="text-xs text-on-surface-variant">
        Active: {String(value)}, created {created} times
      </span>
    </div>
  )
}`,
        },
        {
          title: 'beforeChange Guard',
          code: `import { useState } from 'react'
import { BottomNavigation, Button, Icon } from '@clencat/varlet-react'
import type { BottomNavigationValue } from '@clencat/varlet-react'

export default function BottomNavigationGuardExample() {
  const [value, setValue] = useState<BottomNavigationValue>('home')
  const [locked, setLocked] = useState(true)
  const [message, setMessage] = useState('Tap Account to see the guard cancel the switch')

  async function guard(next: BottomNavigationValue) {
    if (next === 'account' && locked) {
      await new Promise((resolve) => setTimeout(resolve, 500))
      setMessage('Switched to Account was cancelled, unlock it first')
      return false
    }
    return true
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm text-on-surface">{message}</span>
        <Button size="small" variant="tonal" onClick={() => setLocked((prev) => !prev)}>
          {locked ? 'Unlock Account' : 'Lock Account'}
        </Button>
      </div>
      <BottomNavigation.Root value={value} onValueChange={setValue} beforeChange={guard} border>
        <BottomNavigation.Item
          value="home"
          label="Home"
          icon={<Icon name="home" size={22} />}
        />
        <BottomNavigation.Item
          value="search"
          label="Search"
          icon={<Icon name="magnify" size={22} />}
        />
        <BottomNavigation.Item
          value="account"
          label="Account"
          icon={<Icon name="account-circle" size={22} />}
        />
      </BottomNavigation.Root>
    </div>
  )
}`,
        },
      ],
    },
  },
  'rail-navigation': {
    title: 'RailNavigation',
    zh: {
      summary:
        '`RailNavigation` 是 MD3 侧边导航栏，配合独立导出的 `RailNavigationItem` 使用，支持紧凑与展开两种布局、图标/激活图标、徽标、标签显隐、水波纹以及顶部/底部插槽。',
      notes: [
        '导出的是 `RailNavigation` 与 `RailNavigationItem` 两个独立组件（不是 `RailNavigation.Item`）。`value`/`defaultValue` 为 `string | number`，`onValueChange(value)` 在选中变化时触发。',
        '`expanded` 默认 `false`（紧凑垂直模式；`true` 为展开水平模式，根宽度 220px）；`showLabel` 默认 `true`；`ripple` 默认 `false`；`border` 与 `safeArea` 默认 `false`；`start`/`end` 渲染在顶部与底部插槽。',
        '`RailNavigationItem` 必填 `value`，支持 `label`（缺省回退 `children`）、`icon`、`activeIcon`（激活时替换 `icon`，未提供时继续使用 `icon`）、`badge`（紧凑模式叠加在图标上，展开模式显示为右侧尾随徽标）以及 `disabled`。',
        '水波纹需在 `RailNavigation` 上显式设置 `ripple` 开启；禁用项不显示波纹，且 `useRipple` 同时遵循 `<VarletProvider ripple>` 全局开关。根 `<aside>` 输出 `data-expanded`/`data-border`，Item 输出 `data-active`/`data-disabled`（激活项附 `aria-current="page"`），圆点徽标带 `data-dot`。',
        '`ref` 指向根 `<aside>` 元素，Item `ref` 指向 `<button>`，其余原生属性透传。',
      ],
      examples: [
        {
          title: '基础受控导航',
          code: `import { useState } from 'react'
import { Icon, RailNavigation, RailNavigationItem } from '@clencat/varlet-react'
import type { RailNavigationValue } from '@clencat/varlet-react'

export default function RailNavigationBasicExample() {
  const [value, setValue] = useState<RailNavigationValue>('home')

  return (
    <div className="flex gap-4">
      <RailNavigation
        value={value}
        onValueChange={setValue}
        border
        className="h-72 rounded-shape-md"
      >
        <RailNavigationItem
          value="home"
          label="首页"
          icon={<Icon name="home" size={20} />}
        />
        <RailNavigationItem
          value="search"
          label="搜索"
          icon={<Icon name="magnify" size={20} />}
        />
        <RailNavigationItem
          value="favorite"
          label="收藏"
          icon={<Icon name="heart" size={20} />}
        />
        <RailNavigationItem
          value="account"
          label="我的"
          icon={<Icon name="account-circle" size={20} />}
        />
      </RailNavigation>
      <div className="flex-1 rounded-shape-md bg-surface-container-low p-4 text-sm text-on-surface">
        当前目的地：{String(value)}
      </div>
    </div>
  )
}`,
        },
        {
          title: '展开模式、激活图标、徽标与水波纹',
          code: `import { useState } from 'react'
import { Icon, RailNavigation, RailNavigationItem, Switch } from '@clencat/varlet-react'
import type { RailNavigationValue } from '@clencat/varlet-react'

export default function RailNavigationExpandedExample() {
  const [expanded, setExpanded] = useState(true)
  const [value, setValue] = useState<RailNavigationValue>('home')

  return (
    <div className="flex flex-col items-start gap-3">
      <div className="flex items-center gap-2 text-sm text-on-surface">
        <Switch checked={expanded} onCheckedChange={setExpanded} variant="md3" />
        <span>展开导航栏</span>
      </div>
      <RailNavigation
        value={value}
        onValueChange={setValue}
        expanded={expanded}
        showLabel
        ripple
        border
        className="h-80 rounded-shape-md"
      >
        <RailNavigationItem
          value="home"
          label="首页"
          icon={<Icon name="home" size={20} />}
          activeIcon={<Icon name="home" size={20} className="text-primary" />}
        />
        <RailNavigationItem
          value="search"
          label="搜索"
          icon={<Icon name="magnify" size={20} />}
          badge={3}
        />
        <RailNavigationItem
          value="favorite"
          label="收藏"
          icon={<Icon name="heart" size={20} />}
          badge
        />
        <RailNavigationItem
          value="account"
          label="我的"
          icon={<Icon name="account-circle" size={20} />}
          disabled
        />
      </RailNavigation>
    </div>
  )
}`,
        },
        {
          title: '顶部/底部插槽与收起切换',
          code: `import { useState } from 'react'
import { Button, Icon, RailNavigation, RailNavigationItem, Tooltip } from '@clencat/varlet-react'
import type { RailNavigationValue } from '@clencat/varlet-react'

export default function RailNavigationSlotsExample() {
  const [expanded, setExpanded] = useState(false)
  const [value, setValue] = useState<RailNavigationValue>('home')

  return (
    <RailNavigation
      value={value}
      onValueChange={setValue}
      expanded={expanded}
      showLabel={expanded}
      border
      className="h-80 rounded-shape-md"
      start={
        <Button
          variant="tonal"
          color="primary"
          shape="round"
          aria-label="切换展开状态"
          onClick={() => setExpanded((prev) => !prev)}
        >
          <Icon name="menu" size={20} />
        </Button>
      }
      end={
        <Button variant="text" shape="round" aria-label="设置">
          <Icon name="cog" size={20} />
        </Button>
      }
    >
      <Tooltip content="首页" side="right" disabled={expanded}>
        <RailNavigationItem
          value="home"
          label="首页"
          icon={<Icon name="home" size={20} />}
        />
      </Tooltip>
      <Tooltip content="搜索" side="right" disabled={expanded}>
        <RailNavigationItem
          value="search"
          label="搜索"
          icon={<Icon name="magnify" size={20} />}
        />
      </Tooltip>
      <Tooltip content="收藏" side="right" disabled={expanded}>
        <RailNavigationItem
          value="favorite"
          label="收藏"
          icon={<Icon name="heart" size={20} />}
        />
      </Tooltip>
    </RailNavigation>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`RailNavigation` is an MD3 side navigation rail that pairs with the separately exported `RailNavigationItem`, supporting compact and expanded layouts, icon/activeIcon, badges, label visibility, ripples, and start/end slots.',
      notes: [
        'The library exports `RailNavigation` and `RailNavigationItem` as separate components (not `RailNavigation.Item`). `value`/`defaultValue` accept `string | number`, and `onValueChange(value)` fires when the active destination changes.',
        '`expanded` defaults to `false` (compact vertical mode; `true` is expanded horizontal mode with a 220px root width). `showLabel` defaults to `true`, `ripple` defaults to `false`, and `border`/`safeArea` default to `false`. `start` and `end` render in the top and bottom slots.',
        '`RailNavigationItem` requires `value` and supports `label` (falls back to `children`), `icon`, `activeIcon` (replaces `icon` when active and falls back to `icon`), `badge` (overlays the icon in compact mode and renders a trailing badge in expanded mode), and `disabled`.',
        'Ripples must be enabled explicitly with `ripple` on `RailNavigation`. Disabled items never show ripples, and `useRipple` also honors the global `<VarletProvider ripple>` switch. The root `<aside>` emits `data-expanded`/`data-border`, items emit `data-active`/`data-disabled` (active items also set `aria-current="page"`), and dot badges carry `data-dot`.',
        '`ref` points to the root `<aside>` element, item `ref` points to the `<button>`, and native attributes are forwarded.',
      ],
      examples: [
        {
          title: 'Basic Controlled Rail',
          code: `import { useState } from 'react'
import { Icon, RailNavigation, RailNavigationItem } from '@clencat/varlet-react'
import type { RailNavigationValue } from '@clencat/varlet-react'

export default function RailNavigationBasicExample() {
  const [value, setValue] = useState<RailNavigationValue>('home')

  return (
    <div className="flex gap-4">
      <RailNavigation
        value={value}
        onValueChange={setValue}
        border
        className="h-72 rounded-shape-md"
      >
        <RailNavigationItem
          value="home"
          label="Home"
          icon={<Icon name="home" size={20} />}
        />
        <RailNavigationItem
          value="search"
          label="Search"
          icon={<Icon name="magnify" size={20} />}
        />
        <RailNavigationItem
          value="favorite"
          label="Favorite"
          icon={<Icon name="heart" size={20} />}
        />
        <RailNavigationItem
          value="account"
          label="Account"
          icon={<Icon name="account-circle" size={20} />}
        />
      </RailNavigation>
      <div className="flex-1 rounded-shape-md bg-surface-container-low p-4 text-sm text-on-surface">
        Active destination: {String(value)}
      </div>
    </div>
  )
}`,
        },
        {
          title: 'Expanded Mode, Active Icon, Badges & Ripple',
          code: `import { useState } from 'react'
import { Icon, RailNavigation, RailNavigationItem, Switch } from '@clencat/varlet-react'
import type { RailNavigationValue } from '@clencat/varlet-react'

export default function RailNavigationExpandedExample() {
  const [expanded, setExpanded] = useState(true)
  const [value, setValue] = useState<RailNavigationValue>('home')

  return (
    <div className="flex flex-col items-start gap-3">
      <div className="flex items-center gap-2 text-sm text-on-surface">
        <Switch checked={expanded} onCheckedChange={setExpanded} variant="md3" />
        <span>Expand rail</span>
      </div>
      <RailNavigation
        value={value}
        onValueChange={setValue}
        expanded={expanded}
        showLabel
        ripple
        border
        className="h-80 rounded-shape-md"
      >
        <RailNavigationItem
          value="home"
          label="Home"
          icon={<Icon name="home" size={20} />}
          activeIcon={<Icon name="home" size={20} className="text-primary" />}
        />
        <RailNavigationItem
          value="search"
          label="Search"
          icon={<Icon name="magnify" size={20} />}
          badge={3}
        />
        <RailNavigationItem
          value="favorite"
          label="Favorite"
          icon={<Icon name="heart" size={20} />}
          badge
        />
        <RailNavigationItem
          value="account"
          label="Account"
          icon={<Icon name="account-circle" size={20} />}
          disabled
        />
      </RailNavigation>
    </div>
  )
}`,
        },
        {
          title: 'Start/End Slots & Collapse Toggle',
          code: `import { useState } from 'react'
import { Button, Icon, RailNavigation, RailNavigationItem, Tooltip } from '@clencat/varlet-react'
import type { RailNavigationValue } from '@clencat/varlet-react'

export default function RailNavigationSlotsExample() {
  const [expanded, setExpanded] = useState(false)
  const [value, setValue] = useState<RailNavigationValue>('home')

  return (
    <RailNavigation
      value={value}
      onValueChange={setValue}
      expanded={expanded}
      showLabel={expanded}
      border
      className="h-80 rounded-shape-md"
      start={
        <Button
          variant="tonal"
          color="primary"
          shape="round"
          aria-label="Toggle expanded"
          onClick={() => setExpanded((prev) => !prev)}
        >
          <Icon name="menu" size={20} />
        </Button>
      }
      end={
        <Button variant="text" shape="round" aria-label="Settings">
          <Icon name="cog" size={20} />
        </Button>
      }
    >
      <Tooltip content="Home" side="right" disabled={expanded}>
        <RailNavigationItem
          value="home"
          label="Home"
          icon={<Icon name="home" size={20} />}
        />
      </Tooltip>
      <Tooltip content="Search" side="right" disabled={expanded}>
        <RailNavigationItem
          value="search"
          label="Search"
          icon={<Icon name="magnify" size={20} />}
        />
      </Tooltip>
      <Tooltip content="Favorite" side="right" disabled={expanded}>
        <RailNavigationItem
          value="favorite"
          label="Favorite"
          icon={<Icon name="heart" size={20} />}
        />
      </Tooltip>
    </RailNavigation>
  )
}`,
        },
      ],
    },
  },
  'tree-menu': {
    title: 'TreeMenu',
    zh: {
      summary:
        '`TreeMenu` 根据 `items` 数据递归渲染可展开的树形导航菜单，支持分组标题、分隔线、受控激活项与展开项、手风琴模式、禁用、缩进、边框与水波纹。',
      notes: [
        '`items` 为 `TreeMenuItem[]`，每项必填 `key`，支持 `label`、`icon`、`type`（`"group"` 分组或 `"divider"` 分隔线）、`disabled` 与嵌套 `children`。有 `children` 的项点击切换展开，叶子项点击选中并触发 `onValueChange(key, item)`。',
        '`value`/`defaultValue` 控制当前激活叶子项；`expandedKeys`/`defaultExpandedKeys`（默认 `[]`）控制展开项，`onExpandedKeysChange(keys)` 在展开变化时触发。`accordion` 默认 `false`，设为 `true` 时同一层级只保留一个展开分支；折叠分支会同时移除其全部后代 key。',
        '`type: "group"` 渲染带可选 `label` 标题的 `role="group"` 容器并平铺 `children`（分组本身不参与选中或展开）；`type: "divider"` 渲染 `role="separator"` 分隔线，忽略 `label`/`children`/`disabled`。',
        '`indent` 默认 `20`（每层缩进像素），`border` 默认 `false`（启用后根元素带右侧 MD3 描边），`disabled` 默认 `false`（禁用全部菜单项），`ripple` 默认 `false`（开启后菜单项使用 `useRipple` 并遵循 `<VarletProvider ripple>`）。',
        '激活项带 `data-active` 与 `aria-current="page"`，可展开项带 `aria-expanded` 与 `data-expanded`，展开容器带 `data-panel-expanded`，每个按钮带 `data-tree-key`（启用时带 `data-ripple`）；`ref` 指向根 `<nav>` 元素。',
      ],
      examples: [
        {
          title: '受控激活项与受控展开项',
          code: `import { useState } from 'react'
import { Icon, TreeMenu } from '@clencat/varlet-react'
import type { TreeMenuItem, TreeMenuKey } from '@clencat/varlet-react'

const ITEMS: TreeMenuItem[] = [
  { key: 'overview', label: '概览', icon: <Icon name="home" size={18} /> },
  {
    key: 'workspace',
    label: '工作台',
    icon: <Icon name="notebook" size={18} />,
    children: [
      { key: 'projects', label: '项目', icon: <Icon name="star" size={18} /> },
      { key: 'tasks', label: '任务', icon: <Icon name="check" size={18} /> },
    ],
  },
  {
    key: 'settings',
    label: '设置',
    icon: <Icon name="cog" size={18} />,
    children: [
      { key: 'profile', label: '个人资料', icon: <Icon name="account-circle" size={18} /> },
      { key: 'security', label: '安全', icon: <Icon name="warning" size={18} /> },
    ],
  },
]

export default function TreeMenuControlledExample() {
  const [value, setValue] = useState<TreeMenuKey>('projects')
  const [expandedKeys, setExpandedKeys] = useState<TreeMenuKey[]>(['workspace'])

  return (
    <div className="flex flex-col gap-3">
      <TreeMenu
        items={ITEMS}
        value={value}
        onValueChange={setValue}
        expandedKeys={expandedKeys}
        onExpandedKeysChange={setExpandedKeys}
        className="rounded-shape-md"
      />
      <span className="text-xs text-on-surface-variant">
        当前项：{String(value)}，已展开：{expandedKeys.map(String).join(', ') || '无'}
      </span>
    </div>
  )
}`,
        },
        {
          title: '分组与分隔线',
          code: `import { useState } from 'react'
import { Icon, TreeMenu } from '@clencat/varlet-react'
import type { TreeMenuItem, TreeMenuKey } from '@clencat/varlet-react'

const GROUPED_ITEMS: TreeMenuItem[] = [
  {
    key: 'main',
    type: 'group',
    label: '主要',
    children: [
      { key: 'overview', label: '概览', icon: <Icon name="home" size={18} /> },
      { key: 'workspace', label: '工作台', icon: <Icon name="notebook" size={18} /> },
    ],
  },
  { key: 'main-divider', type: 'divider' },
  {
    key: 'management',
    type: 'group',
    label: '管理',
    children: [
      { key: 'settings', label: '设置', icon: <Icon name="cog" size={18} /> },
      {
        key: 'security',
        label: '安全',
        icon: <Icon name="warning" size={18} />,
        disabled: true,
      },
    ],
  },
]

export default function TreeMenuGroupsExample() {
  const [value, setValue] = useState<TreeMenuKey>('overview')

  return (
    <TreeMenu
      items={GROUPED_ITEMS}
      value={value}
      onValueChange={setValue}
      border
      indent={24}
      className="rounded-shape-md"
    />
  )
}`,
        },
        {
          title: '手风琴模式与水波纹',
          code: `import { useState } from 'react'
import { Icon, TreeMenu } from '@clencat/varlet-react'
import type { TreeMenuItem, TreeMenuKey } from '@clencat/varlet-react'

const ITEMS: TreeMenuItem[] = [
  { key: 'overview', label: '概览', icon: <Icon name="home" size={18} /> },
  {
    key: 'workspace',
    label: '工作台',
    icon: <Icon name="notebook" size={18} />,
    children: [
      { key: 'projects', label: '项目', icon: <Icon name="star" size={18} /> },
      { key: 'tasks', label: '任务', icon: <Icon name="check" size={18} /> },
    ],
  },
  {
    key: 'settings',
    label: '设置',
    icon: <Icon name="cog" size={18} />,
    children: [
      { key: 'profile', label: '个人资料', icon: <Icon name="account-circle" size={18} /> },
      { key: 'security', label: '安全', icon: <Icon name="warning" size={18} /> },
    ],
  },
]

export default function TreeMenuAccordionExample() {
  const [value, setValue] = useState<TreeMenuKey>('overview')

  return (
    <TreeMenu
      items={ITEMS}
      value={value}
      onValueChange={setValue}
      defaultExpandedKeys={['workspace']}
      accordion
      ripple
      indent={20}
      className="rounded-shape-md"
    />
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`TreeMenu` recursively renders an expandable tree navigation menu from `items`, supporting group headings, dividers, controlled active and expanded keys, accordion mode, disabled states, indentation, borders, and ripples.',
      notes: [
        '`items` is a `TreeMenuItem[]`; each item requires `key` and supports `label`, `icon`, `type` (`"group"` or `"divider"`), `disabled`, and nested `children`. Items with `children` toggle expansion when clicked, while leaf items select and fire `onValueChange(key, item)`.',
        '`value`/`defaultValue` control the active leaf item. `expandedKeys`/`defaultExpandedKeys` (default `[]`) control expanded items, and `onExpandedKeysChange(keys)` fires when expansion changes. `accordion` defaults to `false`; when `true`, only one sibling branch stays expanded at a time. Collapsing a branch also removes all descendant keys.',
        '`type: "group"` renders a `role="group"` container with an optional `label` heading and its `children` inline (the group itself is not selectable or expandable). `type: "divider"` renders a `role="separator"` divider and ignores `label`/`children`/`disabled`.',
        '`indent` defaults to `20` (pixels per nesting level). `border` defaults to `false` (adds a right-side MD3 hairline border on the root). `disabled` defaults to `false` (disables all items). `ripple` defaults to `false` (when enabled, items use `useRipple` and honor `<VarletProvider ripple>`).',
        'Active items carry `data-active` and `aria-current="page"`, expandable items carry `aria-expanded` and `data-expanded`, collapse containers carry `data-panel-expanded`, and each button carries `data-tree-key` (plus `data-ripple` when enabled). `ref` points to the root `<nav>` element.',
      ],
      examples: [
        {
          title: 'Controlled Value & Expanded Keys',
          code: `import { useState } from 'react'
import { Icon, TreeMenu } from '@clencat/varlet-react'
import type { TreeMenuItem, TreeMenuKey } from '@clencat/varlet-react'

const ITEMS: TreeMenuItem[] = [
  { key: 'overview', label: 'Overview', icon: <Icon name="home" size={18} /> },
  {
    key: 'workspace',
    label: 'Workspace',
    icon: <Icon name="notebook" size={18} />,
    children: [
      { key: 'projects', label: 'Projects', icon: <Icon name="star" size={18} /> },
      { key: 'tasks', label: 'Tasks', icon: <Icon name="check" size={18} /> },
    ],
  },
  {
    key: 'settings',
    label: 'Settings',
    icon: <Icon name="cog" size={18} />,
    children: [
      { key: 'profile', label: 'Profile', icon: <Icon name="account-circle" size={18} /> },
      { key: 'security', label: 'Security', icon: <Icon name="warning" size={18} /> },
    ],
  },
]

export default function TreeMenuControlledExample() {
  const [value, setValue] = useState<TreeMenuKey>('projects')
  const [expandedKeys, setExpandedKeys] = useState<TreeMenuKey[]>(['workspace'])

  return (
    <div className="flex flex-col gap-3">
      <TreeMenu
        items={ITEMS}
        value={value}
        onValueChange={setValue}
        expandedKeys={expandedKeys}
        onExpandedKeysChange={setExpandedKeys}
        className="rounded-shape-md"
      />
      <span className="text-xs text-on-surface-variant">
        Active: {String(value)}, expanded: {expandedKeys.map(String).join(', ') || 'none'}
      </span>
    </div>
  )
}`,
        },
        {
          title: 'Groups & Dividers',
          code: `import { useState } from 'react'
import { Icon, TreeMenu } from '@clencat/varlet-react'
import type { TreeMenuItem, TreeMenuKey } from '@clencat/varlet-react'

const GROUPED_ITEMS: TreeMenuItem[] = [
  {
    key: 'main',
    type: 'group',
    label: 'Main',
    children: [
      { key: 'overview', label: 'Overview', icon: <Icon name="home" size={18} /> },
      { key: 'workspace', label: 'Workspace', icon: <Icon name="notebook" size={18} /> },
    ],
  },
  { key: 'main-divider', type: 'divider' },
  {
    key: 'management',
    type: 'group',
    label: 'Management',
    children: [
      { key: 'settings', label: 'Settings', icon: <Icon name="cog" size={18} /> },
      {
        key: 'security',
        label: 'Security',
        icon: <Icon name="warning" size={18} />,
        disabled: true,
      },
    ],
  },
]

export default function TreeMenuGroupsExample() {
  const [value, setValue] = useState<TreeMenuKey>('overview')

  return (
    <TreeMenu
      items={GROUPED_ITEMS}
      value={value}
      onValueChange={setValue}
      border
      indent={24}
      className="rounded-shape-md"
    />
  )
}`,
        },
        {
          title: 'Accordion Mode & Ripple',
          code: `import { useState } from 'react'
import { Icon, TreeMenu } from '@clencat/varlet-react'
import type { TreeMenuItem, TreeMenuKey } from '@clencat/varlet-react'

const ITEMS: TreeMenuItem[] = [
  { key: 'overview', label: 'Overview', icon: <Icon name="home" size={18} /> },
  {
    key: 'workspace',
    label: 'Workspace',
    icon: <Icon name="notebook" size={18} />,
    children: [
      { key: 'projects', label: 'Projects', icon: <Icon name="star" size={18} /> },
      { key: 'tasks', label: 'Tasks', icon: <Icon name="check" size={18} /> },
    ],
  },
  {
    key: 'settings',
    label: 'Settings',
    icon: <Icon name="cog" size={18} />,
    children: [
      { key: 'profile', label: 'Profile', icon: <Icon name="account-circle" size={18} /> },
      { key: 'security', label: 'Security', icon: <Icon name="warning" size={18} /> },
    ],
  },
]

export default function TreeMenuAccordionExample() {
  const [value, setValue] = useState<TreeMenuKey>('overview')

  return (
    <TreeMenu
      items={ITEMS}
      value={value}
      onValueChange={setValue}
      defaultExpandedKeys={['workspace']}
      accordion
      ripple
      indent={20}
      className="rounded-shape-md"
    />
  )
}`,
        },
      ],
    },
  },
}
