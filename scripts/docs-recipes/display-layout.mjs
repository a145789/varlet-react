export default {
  space: {
    title: 'Space',
    zh: {
      summary:
        '`Space` 是 flex 布局间距容器，为子元素提供统一的间距、方向、换行与对齐控制，适合快速排列按钮、标签等同级元素。',
      notes: [
        '`direction` 默认 `"row"`，可选 `"row"` / `"column"`；`wrap` 默认 `true`，`inline` 默认 `false`（设为 `true` 时使用 `inline-flex`）。',
        '`size` 默认 `"normal"`，支持预设 `"mini"` / `"small"` / `"normal"` / `"large"`、数字/字符串间距（数字转为 px），或 `[rowGap, columnGap]` 元组（顺序为行间距、列间距）。',
        '`align` 支持 `"start"` / `"center"` / `"end"` / `"stretch"` / `"baseline"`；`justify` 支持 `"start"` / `"center"` / `"end"` / `"space-around"` / `"space-between"` / `"space-evenly"`。',
        '`className` 通过 `tailwind-merge` 合并，`style` 会合并在计算出的 gap 样式之后；`ref` 指向渲染出的容器 `div`。',
      ],
      examples: [
        {
          title: '基础排列',
          code: `import { Button, Space } from '@clencat/varlet-react'

export default function SpaceBasicExample() {
  return (
    <Space size="large">
      <Button>保存</Button>
      <Button variant="tonal">预览</Button>
      <Button variant="outlined">取消</Button>
    </Space>
  )
}`,
        },
        {
          title: '元组间距与两端对齐',
          code: `import { Chip, Space } from '@clencat/varlet-react'

export default function SpaceTupleGapExample() {
  return (
    <Space size={[16, 8]} justify="space-between" className="w-full">
      <Chip color="primary" variant="tonal">设计</Chip>
      <Chip color="success" variant="tonal">开发</Chip>
      <Chip color="warning" variant="tonal">测试</Chip>
    </Space>
  )
}`,
        },
        {
          title: '垂直布局与拉伸对齐',
          code: `import { Button, Space } from '@clencat/varlet-react'

export default function SpaceColumnExample() {
  return (
    <Space direction="column" size="small" align="stretch" className="w-48">
      <Button block>第一项</Button>
      <Button block variant="tonal">第二项</Button>
      <Button block variant="outlined">第三项</Button>
    </Space>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Space` is a flex spacing container that applies consistent gaps, direction, wrapping, and alignment to sibling elements such as buttons and chips.',
      notes: [
        '`direction` defaults to `"row"` and accepts `"row"` / `"column"`. `wrap` defaults to `true`; `inline` defaults to `false` and switches the container to `inline-flex`.',
        '`size` defaults to `"normal"` and accepts presets `"mini"` / `"small"` / `"normal"` / `"large"`, a number/string gap (numbers become px), or a `[rowGap, columnGap]` tuple.',
        '`align` accepts `"start"` / `"center"` / `"end"` / `"stretch"` / `"baseline"`. `justify` accepts `"start"` / `"center"` / `"end"` / `"space-around"` / `"space-between"` / `"space-evenly"`.',
        '`className` is merged with `tailwind-merge`, and `style` is merged after the computed gap styles. `ref` points to the rendered container `div`.',
      ],
      examples: [
        {
          title: 'Basic Layout',
          code: `import { Button, Space } from '@clencat/varlet-react'

export default function SpaceBasicExample() {
  return (
    <Space size="large">
      <Button>Save</Button>
      <Button variant="tonal">Preview</Button>
      <Button variant="outlined">Cancel</Button>
    </Space>
  )
}`,
        },
        {
          title: 'Tuple Gap & Space Between',
          code: `import { Chip, Space } from '@clencat/varlet-react'

export default function SpaceTupleGapExample() {
  return (
    <Space size={[16, 8]} justify="space-between" className="w-full">
      <Chip color="primary" variant="tonal">Design</Chip>
      <Chip color="success" variant="tonal">Develop</Chip>
      <Chip color="warning" variant="tonal">Test</Chip>
    </Space>
  )
}`,
        },
        {
          title: 'Vertical Layout & Stretch Alignment',
          code: `import { Button, Space } from '@clencat/varlet-react'

export default function SpaceColumnExample() {
  return (
    <Space direction="column" size="small" align="stretch" className="w-48">
      <Button block>First</Button>
      <Button block variant="tonal">Second</Button>
      <Button block variant="outlined">Third</Button>
    </Space>
  )
}`,
        },
      ],
    },
  },
  layout: {
    title: 'Layout (Row / Col)',
    zh: {
      summary:
        '`Row` 与 `Col` 组成 24 栅格响应式 flex 布局系统，支持行列间距、偏移、对齐以及 `xs` / `sm` / `md` / `lg` / `xl` 断点配置。',
      notes: [
        '`Row` 的 `gutter` 默认 `0`，单值设置水平间距，`[horizontal, vertical]` 元组同时设置水平与垂直间距；`justify` / `align` 默认 `"flex-start"`，`wrap` 默认 `true`。',
        '`Col` 的 `span` 默认 `24`、`offset` 默认 `0`（按 24 列计算，`0` 会隐藏列）；同时支持 `direction`（`"row"` / `"column"`）、`justify`、`align` 控制列内内容布局。',
        '断点属性：`xs`（`< 640px`）、`sm`（`>= 640px`）、`md`（`>= 768px`）、`lg`（`>= 1024px`）、`xl`（`>= 1280px`）；每个断点可传数字/字符串 span，或 `{ span, offset }` 描述对象。',
        '`Row` 的 `justify` / `align` 同时接受 `start`/`end` 与 `flex-start`/`flex-end` 写法；`Col` 的 `align` 额外支持 `"initial"` 与 `"inherit"`。',
        '`Row` 与 `Col` 的 `ref` 都指向各自的根 `div`。',
      ],
      examples: [
        {
          title: '基础栅格与偏移',
          code: `import { Col, Row } from '@clencat/varlet-react'

export default function LayoutBasicExample() {
  return (
    <Row gutter={[12, 12]}>
      <Col span={8}>
        <div className="rounded-shape-sm bg-primary p-3 text-center text-xs text-on-primary">span 8</div>
      </Col>
      <Col span={8}>
        <div className="rounded-shape-sm bg-primary p-3 text-center text-xs text-on-primary">span 8</div>
      </Col>
      <Col span={8}>
        <div className="rounded-shape-sm bg-primary p-3 text-center text-xs text-on-primary">span 8</div>
      </Col>
      <Col span={16} offset={8}>
        <div className="rounded-shape-sm bg-primary-container p-3 text-center text-xs text-on-primary-container">
          offset 8 / span 16
        </div>
      </Col>
    </Row>
  )
}`,
        },
        {
          title: '响应式断点',
          code: `import { Col, Row } from '@clencat/varlet-react'

export default function LayoutResponsiveExample() {
  return (
    <Row gutter={[12, 12]}>
      {['A', 'B', 'C', 'D'].map((label) => (
        <Col key={label} xs={12} sm={8} md={6} lg={4}>
          <div className="rounded-shape-sm bg-surface-container-high p-3 text-center text-sm font-medium">
            {label}
          </div>
        </Col>
      ))}
    </Row>
  )
}`,
        },
        {
          title: '行列对齐与列内布局',
          code: `import { Col, Row } from '@clencat/varlet-react'

export default function LayoutAlignmentExample() {
  return (
    <Row justify="space-between" align="center" gutter={12}>
      <Col span={12}>
        <div className="rounded-shape-sm bg-primary p-3 text-center text-xs text-on-primary">左侧跨 12 列</div>
      </Col>
      <Col span={6} direction="column" justify="center" align="end" className="gap-1">
        <span className="text-xs text-on-surface-variant">右列顶部</span>
        <span className="text-xs text-on-surface-variant">右列底部</span>
      </Col>
    </Row>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Row` and `Col` provide a 24-column responsive flexbox grid with gutters, offsets, alignment, and `xs` / `sm` / `md` / `lg` / `xl` breakpoint props.',
      notes: [
        '`Row` `gutter` defaults to `0`. A single value sets horizontal spacing, while a `[horizontal, vertical]` tuple sets both axes. `justify` / `align` default to `"flex-start"` and `wrap` defaults to `true`.',
        '`Col` `span` defaults to `24` and `offset` defaults to `0` (24-column grid; `span={0}` hides the column). It also supports `direction` (`"row"` / `"column"`), `justify`, and `align` for content inside the column.',
        'Breakpoints: `xs` (`< 640px`), `sm` (`>= 640px`), `md` (`>= 768px`), `lg` (`>= 1024px`), `xl` (`>= 1280px`). Each breakpoint accepts a number/string span or a `{ span, offset }` descriptor.',
        '`Row` `justify` / `align` accept both `start`/`end` and `flex-start`/`flex-end` values. `Col` `align` additionally supports `"initial"` and `"inherit"`.',
        '`ref` on both `Row` and `Col` points to the rendered root `div`.',
      ],
      examples: [
        {
          title: 'Basic Grid & Offset',
          code: `import { Col, Row } from '@clencat/varlet-react'

export default function LayoutBasicExample() {
  return (
    <Row gutter={[12, 12]}>
      <Col span={8}>
        <div className="rounded-shape-sm bg-primary p-3 text-center text-xs text-on-primary">span 8</div>
      </Col>
      <Col span={8}>
        <div className="rounded-shape-sm bg-primary p-3 text-center text-xs text-on-primary">span 8</div>
      </Col>
      <Col span={8}>
        <div className="rounded-shape-sm bg-primary p-3 text-center text-xs text-on-primary">span 8</div>
      </Col>
      <Col span={16} offset={8}>
        <div className="rounded-shape-sm bg-primary-container p-3 text-center text-xs text-on-primary-container">
          offset 8 / span 16
        </div>
      </Col>
    </Row>
  )
}`,
        },
        {
          title: 'Responsive Breakpoints',
          code: `import { Col, Row } from '@clencat/varlet-react'

export default function LayoutResponsiveExample() {
  return (
    <Row gutter={[12, 12]}>
      {['A', 'B', 'C', 'D'].map((label) => (
        <Col key={label} xs={12} sm={8} md={6} lg={4}>
          <div className="rounded-shape-sm bg-surface-container-high p-3 text-center text-sm font-medium">
            {label}
          </div>
        </Col>
      ))}
    </Row>
  )
}`,
        },
        {
          title: 'Row/Col Alignment & Column Layout',
          code: `import { Col, Row } from '@clencat/varlet-react'

export default function LayoutAlignmentExample() {
  return (
    <Row justify="space-between" align="center" gutter={12}>
      <Col span={12}>
        <div className="rounded-shape-sm bg-primary p-3 text-center text-xs text-on-primary">Left 12 columns</div>
      </Col>
      <Col span={6} direction="column" justify="center" align="end" className="gap-1">
        <span className="text-xs text-on-surface-variant">Column top</span>
        <span className="text-xs text-on-surface-variant">Column bottom</span>
      </Col>
    </Row>
  )
}`,
        },
      ],
    },
  },
  sticky: {
    title: 'Sticky',
    zh: {
      summary:
        '`Sticky` 将内容吸附在视口或最近可滚动祖先的顶部/底部边缘，支持滚动监听 fixed 模式与原生 CSS `position: sticky` 模式。',
      notes: [
        '`position` 默认 `"top"`，可选 `"top"` / `"bottom"`；`offsetTop` / `offsetBottom` 默认 `0`（数字按 px 处理）；`zIndex` 默认 `10`。',
        '默认通过滚动监听与 `position: fixed` 模拟吸附；`cssMode` 设为 `true` 时改用原生 `position: sticky`；`disabled` 默认 `false` 可禁用吸附。',
        '组件会自动查找最近的 `overflow-y` 为 `auto` / `scroll` / `overlay` 的祖先作为滚动容器，找不到时监听 `window` 滚动与 resize。',
        '`onChange(isFixed)` 在固定状态变化时触发，`onScroll(offset, isFixed)` 在滚动时携带距边缘距离与固定状态触发；`actionsRef` 暴露 `StickyHandle.resize()` 用于手动重新计算位置和尺寸。',
        '`ref` 指向根占位元素，`actionsRef` 是独立的命令式句柄。',
      ],
      examples: [
        {
          title: '顶部吸附与重新计算',
          code: `import { useRef, useState } from 'react'
import { Button, Sticky } from '@clencat/varlet-react'
import type { StickyHandle } from '@clencat/varlet-react'

export default function StickyTopExample() {
  const stickyRef = useRef<StickyHandle>(null)
  const [fixed, setFixed] = useState(false)

  return (
    <div className="flex min-h-[120vh] flex-col gap-3">
      <Sticky offsetTop={16} onChange={setFixed} actionsRef={stickyRef}>
        <div className="flex items-center gap-3 rounded-shape-md bg-surface-container-high p-3 shadow-elevation-2">
          <span className="text-sm font-medium">顶部吸附</span>
          <span className="text-xs text-on-surface-variant">{fixed ? '已固定' : '未固定'}</span>
          <Button size="small" variant="tonal" onClick={() => stickyRef.current?.resize()}>
            重新计算
          </Button>
        </div>
      </Sticky>
      <div className="h-[120vh] rounded-shape-lg bg-surface-container-low p-4 text-sm text-on-surface-variant">
        向下滚动查看吸附效果
      </div>
    </div>
  )
}`,
        },
        {
          title: '局部滚动容器（CSS Sticky）',
          code: `import { Sticky } from '@clencat/varlet-react'

export default function StickyLocalExample() {
  return (
    <div className="h-64 overflow-y-auto rounded-shape-md border border-outline-variant">
      <Sticky cssMode offsetTop={8} className="p-2">
        <div className="rounded-shape-sm bg-primary px-3 py-1.5 text-xs font-medium text-on-primary">
          局部吸顶
        </div>
      </Sticky>
      <div className="space-y-3 p-3">
        {Array.from({ length: 12 }, (_, index) => (
          <div key={index} className="h-16 rounded-shape-sm bg-surface-container p-3 text-sm">
            第 {index + 1} 行
          </div>
        ))}
      </div>
    </div>
  )
}`,
        },
        {
          title: '底部吸附',
          code: `import { Button, Sticky } from '@clencat/varlet-react'

export default function StickyBottomExample() {
  return (
    <div className="flex min-h-[120vh] flex-col justify-end gap-4">
      <div className="h-64 rounded-shape-lg bg-surface-container-low p-4 text-sm text-on-surface-variant">
        页面内容
      </div>
      <Sticky position="bottom" offsetBottom={16} className="self-center">
        <Button color="primary">底部悬浮按钮</Button>
      </Sticky>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Sticky` pins content to the top or bottom edge of the viewport or nearest scrollable ancestor, using either a scroll-listener fixed mode or native CSS `position: sticky`.',
      notes: [
        '`position` defaults to `"top"` and accepts `"top"` / `"bottom"`. `offsetTop` / `offsetBottom` default to `0` (numbers become px), and `zIndex` defaults to `10`.',
        'By default, stickiness is simulated with scroll listeners and `position: fixed`. Set `cssMode` to `true` for native `position: sticky`, or `disabled` to `true` to disable pinning.',
        'The nearest ancestor with `overflow-y` set to `auto` / `scroll` / `overlay` is used as the scroll container; otherwise it listens to `window` scroll and resize.',
        '`onChange(isFixed)` fires when the fixed state changes. `onScroll(offset, isFixed)` fires on scroll with the distance from the edge. `actionsRef` exposes `StickyHandle.resize()` to recalculate position and size manually.',
        '`ref` points to the root placeholder element, while `actionsRef` is a separate imperative handle.',
      ],
      examples: [
        {
          title: 'Top Sticky with Resize Handle',
          code: `import { useRef, useState } from 'react'
import { Button, Sticky } from '@clencat/varlet-react'
import type { StickyHandle } from '@clencat/varlet-react'

export default function StickyTopExample() {
  const stickyRef = useRef<StickyHandle>(null)
  const [fixed, setFixed] = useState(false)

  return (
    <div className="flex min-h-[120vh] flex-col gap-3">
      <Sticky offsetTop={16} onChange={setFixed} actionsRef={stickyRef}>
        <div className="flex items-center gap-3 rounded-shape-md bg-surface-container-high p-3 shadow-elevation-2">
          <span className="text-sm font-medium">Top Sticky</span>
          <span className="text-xs text-on-surface-variant">{fixed ? 'Fixed' : 'Not fixed'}</span>
          <Button size="small" variant="tonal" onClick={() => stickyRef.current?.resize()}>
            Recalculate
          </Button>
        </div>
      </Sticky>
      <div className="h-[120vh] rounded-shape-lg bg-surface-container-low p-4 text-sm text-on-surface-variant">
        Scroll down to see the sticky behavior
      </div>
    </div>
  )
}`,
        },
        {
          title: 'Local Scroll Container (CSS Sticky)',
          code: `import { Sticky } from '@clencat/varlet-react'

export default function StickyLocalExample() {
  return (
    <div className="h-64 overflow-y-auto rounded-shape-md border border-outline-variant">
      <Sticky cssMode offsetTop={8} className="p-2">
        <div className="rounded-shape-sm bg-primary px-3 py-1.5 text-xs font-medium text-on-primary">
          Local sticky header
        </div>
      </Sticky>
      <div className="space-y-3 p-3">
        {Array.from({ length: 12 }, (_, index) => (
          <div key={index} className="h-16 rounded-shape-sm bg-surface-container p-3 text-sm">
            Row {index + 1}
          </div>
        ))}
      </div>
    </div>
  )
}`,
        },
        {
          title: 'Bottom Sticky',
          code: `import { Button, Sticky } from '@clencat/varlet-react'

export default function StickyBottomExample() {
  return (
    <div className="flex min-h-[120vh] flex-col justify-end gap-4">
      <div className="h-64 rounded-shape-lg bg-surface-container-low p-4 text-sm text-on-surface-variant">
        Page content
      </div>
      <Sticky position="bottom" offsetBottom={16} className="self-center">
        <Button color="primary">Floating bottom action</Button>
      </Sticky>
    </div>
  )
}`,
        },
      ],
    },
  },
  divider: {
    title: 'Divider',
    zh: {
      summary:
        '`Divider` 基于 Base UI `Separator`，提供 MD3 风格的水平/垂直分隔线，支持虚线、0.5px 发丝线、内缩、外边距以及描述内容。',
      notes: [
        '`orientation` 默认 `"horizontal"`，可选 `"horizontal"` / `"vertical"`。仅水平方向会渲染 `description` 或 `children` 内容（`description` 优先于 `children`），垂直方向只渲染线条。',
        '`dashed` 与 `hairline` 默认 `false`；`inset` 设为 `true` 时使用 MD3 默认水平内缩 `72px`，也可传数字（转 px）或字符串，支持负值。',
        '`margin` 直接作为根元素 CSS margin（如 `"8px 16px"`）；`classNames` 支持 `root` / `line` / `description` 插槽。',
        '其余属性透传给 Base UI `Separator`（如 `aria-*`），`ref` 指向分隔线根元素。',
      ],
      examples: [
        {
          title: '基础与描述内容',
          code: `import { Divider, Icon } from '@clencat/varlet-react'

export default function DividerBasicExample() {
  return (
    <div className="flex flex-col gap-4">
      <Divider />
      <Divider description="分区标题" />
      <Divider>
        <Icon name="heart-outline" className="mx-3 text-danger" />
      </Divider>
    </div>
  )
}`,
        },
        {
          title: '样式变体与内缩',
          code: `import { Divider } from '@clencat/varlet-react'

export default function DividerStyleExample() {
  return (
    <div className="flex flex-col gap-4">
      <Divider dashed />
      <Divider hairline />
      <Divider inset />
      <Divider inset={36} />
      <Divider inset="-36px" />
      <Divider margin="8px 16px" />
    </div>
  )
}`,
        },
        {
          title: '垂直分隔线',
          code: `import { Divider } from '@clencat/varlet-react'

export default function DividerVerticalExample() {
  return (
    <div className="flex h-8 items-center gap-4 text-sm text-on-surface-variant">
      <span>概览</span>
      <Divider orientation="vertical" />
      <span>详情</span>
      <Divider orientation="vertical" dashed />
      <span>设置</span>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Divider` builds on Base UI `Separator` to provide MD3 horizontal and vertical dividers with dashed, 0.5px hairline, inset, margin, and description support.',
      notes: [
        '`orientation` defaults to `"horizontal"` and accepts `"horizontal"` / `"vertical"`. Only horizontal dividers render `description` or `children` content (`description` takes precedence over `children`); vertical dividers render only the lines.',
        '`dashed` and `hairline` default to `false`. `inset={true}` applies the MD3 default horizontal inset of `72px`; numbers are treated as px and strings are used as-is, including negative values.',
        '`margin` is applied directly as root CSS margin (for example `"8px 16px"`). `classNames` supports `root` / `line` / `description` slots.',
        'Other props are forwarded to Base UI `Separator` (such as `aria-*`), and `ref` points to the root separator element.',
      ],
      examples: [
        {
          title: 'Basic & Description Content',
          code: `import { Divider, Icon } from '@clencat/varlet-react'

export default function DividerBasicExample() {
  return (
    <div className="flex flex-col gap-4">
      <Divider />
      <Divider description="Section title" />
      <Divider>
        <Icon name="heart-outline" className="mx-3 text-danger" />
      </Divider>
    </div>
  )
}`,
        },
        {
          title: 'Styles & Inset',
          code: `import { Divider } from '@clencat/varlet-react'

export default function DividerStyleExample() {
  return (
    <div className="flex flex-col gap-4">
      <Divider dashed />
      <Divider hairline />
      <Divider inset />
      <Divider inset={36} />
      <Divider inset="-36px" />
      <Divider margin="8px 16px" />
    </div>
  )
}`,
        },
        {
          title: 'Vertical Divider',
          code: `import { Divider } from '@clencat/varlet-react'

export default function DividerVerticalExample() {
  return (
    <div className="flex h-8 items-center gap-4 text-sm text-on-surface-variant">
      <span>Overview</span>
      <Divider orientation="vertical" />
      <span>Details</span>
      <Divider orientation="vertical" dashed />
      <span>Settings</span>
    </div>
  )
}`,
        },
      ],
    },
  },
  card: {
    title: 'Card',
    zh: {
      summary:
        '`Card` 提供 MD3 `elevated` / `filled` / `outlined` 三种变体，既支持 title、subtitle、description、src 等扁平属性，也支持 `Card.Header` / `Card.Body` / `Card.Footer` 复合结构、波纹、悬浮覆盖层与全屏浮动预览。',
      notes: [
        '`variant` 默认 `"elevated"`（默认阴影等级 1），可选 `"elevated"` / `"filled"` / `"outlined"`；`elevation` 可传 boolean 或 0–24 数值覆盖阴影等级。',
        '扁平模式支持 `title` / `subtitle` / `description` / `extra` / `src` / `alt`；`layout` 默认 `"column"`，可选 `"row"`；`fit` 默认 `"cover"`，可选 `"fill"` / `"contain"` / `"cover"` / `"none"` / `"scale-down"`；`imageHeight` / `imageWidth` 数字按 px 处理。',
        '使用 `Card.Header` / `Card.Body` / `Card.Footer` 复合结构时不要再传 `title` / `subtitle` / `description` / `extra` / `src` 等扁平内容，否则 children 会落入扁平内容容器；无扁平内容和图片时 children 直接渲染到卡片主体。',
        '`ripple` 默认 `false`；`hoverable` 默认 `false`，可传 boolean 或 `{ disabled, color }` 自定义悬浮覆盖层；`classNames` 支持 `root` / `image` / `container` / `title` / `subtitle` / `description` / `extra` / `floatingOverlay` / `floatingContent` / `closeButton` 插槽。',
        '浮动预览由 `floating` / `defaultFloating` / `onFloatingChange` 控制，按 Escape 或内置关闭按钮关闭；`floatingDuration` 默认 `250`（ms），`floatingContent` 渲染额外浮层内容。`ref` 指向卡片根元素。',
      ],
      examples: [
        {
          title: '扁平属性与变体',
          code: `import { Button, Card } from '@clencat/varlet-react'

export default function CardVariantsExample() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card
        variant="elevated"
        title="Elevated"
        subtitle="默认变体"
        description="通过扁平属性快速渲染标题、副标题和描述。"
        extra={<Button size="small">查看</Button>}
      />
      <Card
        variant="filled"
        title="Filled"
        description="使用填充表面，无默认阴影。"
      />
      <Card
        variant="outlined"
        title="Outlined"
        description="使用描边分隔，适合密集布局。"
      />
    </div>
  )
}`,
        },
        {
          title: '复合结构',
          code: `import { Button, Card, Divider } from '@clencat/varlet-react'

export default function CardCompoundExample() {
  return (
    <Card variant="outlined" className="max-w-sm">
      <Card.Header>
        <div className="text-base font-medium text-on-surface">账户信息</div>
        <div className="text-xs text-on-surface-variant">更新于 2026-01-02</div>
      </Card.Header>
      <Divider />
      <Card.Body>
        <p className="text-sm leading-relaxed text-on-surface-variant">
          使用 Card.Header、Card.Body 与 Card.Footer 组合更复杂的卡片结构。
        </p>
      </Card.Body>
      <Card.Footer>
        <Button size="small" variant="text">取消</Button>
        <Button size="small" color="primary">保存</Button>
      </Card.Footer>
    </Card>
  )
}`,
        },
        {
          title: '横向媒体与浮动预览',
          code: `import { useState } from 'react'
import { Button, Card } from '@clencat/varlet-react'

const COVER =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200"><rect width="320" height="200" fill="#6750a4"/></svg>',
  )

export default function CardFloatingExample() {
  const [floating, setFloating] = useState(false)

  return (
    <Card
      layout="row"
      src={COVER}
      alt="Card cover"
      title="悬浮预览"
      subtitle="hoverable + ripple"
      description="点击全屏查看进入浮动层。"
      ripple
      hoverable
      floating={floating}
      onFloatingChange={setFloating}
      floatingContent={
        <Button size="small" color="primary" onClick={() => setFloating(false)}>
          关闭浮层
        </Button>
      }
      extra={
        <Button size="small" variant="tonal" color="primary" onClick={() => setFloating(true)}>
          全屏查看
        </Button>
      }
      className="max-w-xl"
    />
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Card` ships MD3 `elevated` / `filled` / `outlined` variants. It supports flat props such as title, subtitle, description, and src, or the `Card.Header` / `Card.Body` / `Card.Footer` compound parts, plus ripple, hover overlay, and a fullscreen floating preview.',
      notes: [
        '`variant` defaults to `"elevated"` (default elevation level 1) and accepts `"elevated"` / `"filled"` / `"outlined"`. `elevation` accepts a boolean or a 0–24 level to override the shadow.',
        'Flat mode supports `title` / `subtitle` / `description` / `extra` / `src` / `alt`. `layout` defaults to `"column"` and accepts `"row"`. `fit` defaults to `"cover"` and accepts `"fill"` / `"contain"` / `"cover"` / `"none"` / `"scale-down"`. Numeric `imageHeight` / `imageWidth` become px.',
        'Do not mix `Card.Header` / `Card.Body` / `Card.Footer` with flat content props like `title` / `subtitle` / `description` / `extra` / `src`; otherwise children render inside the flat content container. Without flat content or an image, children render directly in the card body.',
        '`ripple` defaults to `false`. `hoverable` defaults to `false` and accepts a boolean or `{ disabled, color }` to configure the hover overlay. `classNames` supports `root` / `image` / `container` / `title` / `subtitle` / `description` / `extra` / `floatingOverlay` / `floatingContent` / `closeButton` slots.',
        'The floating preview is controlled by `floating` / `defaultFloating` / `onFloatingChange`, and closes on Escape or the built-in close button. `floatingDuration` defaults to `250` ms, and `floatingContent` renders extra content inside the floating layer. `ref` points to the root element.',
      ],
      examples: [
        {
          title: 'Flat Props & Variants',
          code: `import { Button, Card } from '@clencat/varlet-react'

export default function CardVariantsExample() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card
        variant="elevated"
        title="Elevated"
        subtitle="Default variant"
        description="Quickly render a title, subtitle, and description with flat props."
        extra={<Button size="small">View</Button>}
      />
      <Card
        variant="filled"
        title="Filled"
        description="Uses a filled surface without the default shadow."
      />
      <Card
        variant="outlined"
        title="Outlined"
        description="Uses an outline for dense layouts."
      />
    </div>
  )
}`,
        },
        {
          title: 'Compound Parts',
          code: `import { Button, Card, Divider } from '@clencat/varlet-react'

export default function CardCompoundExample() {
  return (
    <Card variant="outlined" className="max-w-sm">
      <Card.Header>
        <div className="text-base font-medium text-on-surface">Account Info</div>
        <div className="text-xs text-on-surface-variant">Updated on 2026-01-02</div>
      </Card.Header>
      <Divider />
      <Card.Body>
        <p className="text-sm leading-relaxed text-on-surface-variant">
          Combine Card.Header, Card.Body, and Card.Footer for richer card layouts.
        </p>
      </Card.Body>
      <Card.Footer>
        <Button size="small" variant="text">Cancel</Button>
        <Button size="small" color="primary">Save</Button>
      </Card.Footer>
    </Card>
  )
}`,
        },
        {
          title: 'Horizontal Media & Floating Preview',
          code: `import { useState } from 'react'
import { Button, Card } from '@clencat/varlet-react'

const COVER =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200"><rect width="320" height="200" fill="#6750a4"/></svg>',
  )

export default function CardFloatingExample() {
  const [floating, setFloating] = useState(false)

  return (
    <Card
      layout="row"
      src={COVER}
      alt="Card cover"
      title="Floating Preview"
      subtitle="hoverable + ripple"
      description="Use the button to open the fullscreen floating layer."
      ripple
      hoverable
      floating={floating}
      onFloatingChange={setFloating}
      floatingContent={
        <Button size="small" color="primary" onClick={() => setFloating(false)}>
          Close floating layer
        </Button>
      }
      extra={
        <Button size="small" variant="tonal" color="primary" onClick={() => setFloating(true)}>
          Fullscreen
        </Button>
      }
      className="max-w-xl"
    />
  )
}`,
        },
      ],
    },
  },
  skeleton: {
    title: 'Skeleton',
    zh: {
      summary:
        '`Skeleton` 在 `loading` 为 `true` 时渲染骨架占位，加载完成后直接渲染 `children`；支持标题、头像、多行文本、卡片占位与全屏遮罩。',
      notes: [
        '`loading` 默认 `true`；为 `false` 时渲染 `children`。`animated` 默认 `true`，控制占位形状的微光扫过动画。',
        '`title` 默认 `false`，`titleWidth` 默认 `"50%"`；`rows` 默认 `3`，`rowsWidth` 可为每一行指定宽度（数字转为 px）。',
        '`card` 默认 `false`，`cardHeight` 默认 `160`；`avatar` 默认 `false`，`avatarSize` 默认 `34`；数值尺寸均按 px 处理。',
        '`fullscreen` 渲染全屏固定遮罩，`fullscreenZIndex` 默认 `100`；`ref` 指向骨架根容器。',
      ],
      examples: [
        {
          title: '基础与自定义行宽',
          code: `import { Skeleton, Space } from '@clencat/varlet-react'

export default function SkeletonBasicExample() {
  return (
    <Space direction="column" size={16} className="w-full">
      <Skeleton />
      <Skeleton title />
      <Skeleton title rows={3} rowsWidth={[200, 140, 80]} />
    </Space>
  )
}`,
        },
        {
          title: '头像与卡片占位',
          code: `import { Skeleton, Space } from '@clencat/varlet-react'

export default function SkeletonMediaExample() {
  return (
    <Space direction="column" size={20} className="w-full">
      <Skeleton title avatar avatarSize={40} rows={3} />
      <Skeleton title avatar card cardHeight={140} rows={2} animated={false} />
    </Space>
  )
}`,
        },
        {
          title: '加载状态切换与全屏骨架',
          code: `import { useState } from 'react'
import { Button, Skeleton, Space } from '@clencat/varlet-react'

export default function SkeletonLoadingExample() {
  const [loading, setLoading] = useState(true)
  const [fullscreen, setFullscreen] = useState(false)

  function openFullscreen(): void {
    setFullscreen(true)
    window.setTimeout(() => setFullscreen(false), 1500)
  }

  return (
    <Space direction="column" size={14} className="w-full">
      <Space size="small">
        <Button size="small" onClick={() => setLoading((value) => !value)}>
          {loading ? '显示内容' : '显示骨架'}
        </Button>
        <Button size="small" variant="tonal" onClick={openFullscreen}>
          全屏加载
        </Button>
      </Space>
      <Skeleton loading={loading} title avatar rows={2}>
        <div className="rounded-shape-md bg-surface-container-high p-4 text-sm">
          内容加载完成
        </div>
      </Skeleton>
      <Skeleton fullscreen loading={fullscreen} fullscreenZIndex={200} />
    </Space>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Skeleton` renders placeholders while `loading` is `true` and renders `children` once loaded. It supports title, avatar, multi-line text, card placeholder, and fullscreen overlay modes.',
      notes: [
        '`loading` defaults to `true`; when `false`, `children` are rendered. `animated` defaults to `true` and controls the sweeping shimmer animation.',
        '`title` defaults to `false` and `titleWidth` defaults to `"50%"`. `rows` defaults to `3`, and `rowsWidth` accepts per-row widths (numbers become px).',
        '`card` defaults to `false` with `cardHeight` defaulting to `160`. `avatar` defaults to `false` with `avatarSize` defaulting to `34`. Numeric sizes become px.',
        '`fullscreen` renders a fixed fullscreen overlay with `fullscreenZIndex` defaulting to `100`. `ref` points to the root skeleton element.',
      ],
      examples: [
        {
          title: 'Basic & Custom Row Widths',
          code: `import { Skeleton, Space } from '@clencat/varlet-react'

export default function SkeletonBasicExample() {
  return (
    <Space direction="column" size={16} className="w-full">
      <Skeleton />
      <Skeleton title />
      <Skeleton title rows={3} rowsWidth={[200, 140, 80]} />
    </Space>
  )
}`,
        },
        {
          title: 'Avatar & Card Placeholder',
          code: `import { Skeleton, Space } from '@clencat/varlet-react'

export default function SkeletonMediaExample() {
  return (
    <Space direction="column" size={20} className="w-full">
      <Skeleton title avatar avatarSize={40} rows={3} />
      <Skeleton title avatar card cardHeight={140} rows={2} animated={false} />
    </Space>
  )
}`,
        },
        {
          title: 'Loading Toggle & Fullscreen Skeleton',
          code: `import { useState } from 'react'
import { Button, Skeleton, Space } from '@clencat/varlet-react'

export default function SkeletonLoadingExample() {
  const [loading, setLoading] = useState(true)
  const [fullscreen, setFullscreen] = useState(false)

  function openFullscreen(): void {
    setFullscreen(true)
    window.setTimeout(() => setFullscreen(false), 1500)
  }

  return (
    <Space direction="column" size={14} className="w-full">
      <Space size="small">
        <Button size="small" onClick={() => setLoading((value) => !value)}>
          {loading ? 'Show content' : 'Show skeleton'}
        </Button>
        <Button size="small" variant="tonal" onClick={openFullscreen}>
          Fullscreen loading
        </Button>
      </Space>
      <Skeleton loading={loading} title avatar rows={2}>
        <div className="rounded-shape-md bg-surface-container-high p-4 text-sm">
          Content loaded
        </div>
      </Skeleton>
      <Skeleton fullscreen loading={fullscreen} fullscreenZIndex={200} />
    </Space>
  )
}`,
        },
      ],
    },
  },
  collapse: {
    title: 'Collapse',
    zh: {
      summary:
        '`Collapse` 基于 Base UI Accordion，提供 `Collapse.Root` / `Collapse.Item` / `Collapse.Trigger` / `Collapse.Panel` 复合组件，支持多选展开、单开手风琴、禁用项、样式定制与命令式 `toggleAll`。',
      notes: [
        '`Root` 通过 `value` / `defaultValue` / `onValueChange` 管理展开项 `CollapseValue[]`（`string | number`）；`multiple` 默认 `true`，设为 `false` 进入单开手风琴模式。',
        '`Item` 必须提供唯一 `value`；`disabled` 可设在 `Root`（全局）或单个 `Item` 上。',
        '`Trigger` 支持 `icon` 前置图标与 `hideArrow`（默认 `false`）隐藏尾部箭头；`Panel` 的 `keepMounted` 默认 `false`，折叠时默认卸载内容。',
        '`elevation` 默认 `true`（映射到 level 2），`divider` 与 `offset` 默认 `true`。',
        '`actionsRef` 暴露 `CollapseHandle.toggleAll({ expand, skipDisabled })`，`expand` 可为 `true` / `false` / `"inverse"`；`multiple={false}` 时 `toggleAll` 为空操作。',
      ],
      examples: [
        {
          title: '基础受控展开',
          code: `import { useState } from 'react'
import { Collapse } from '@clencat/varlet-react'
import type { CollapseValue } from '@clencat/varlet-react'

export default function CollapseBasicExample() {
  const [value, setValue] = useState<CollapseValue[]>(['1'])

  return (
    <Collapse.Root value={value} onValueChange={setValue} className="w-full max-w-md">
      <Collapse.Item value="1">
        <Collapse.Trigger>基础用法</Collapse.Trigger>
        <Collapse.Panel>支持受控展开项数组与多选展开。</Collapse.Panel>
      </Collapse.Item>
      <Collapse.Item value="2">
        <Collapse.Trigger>第二项</Collapse.Trigger>
        <Collapse.Panel>点击标题切换展开状态。</Collapse.Panel>
      </Collapse.Item>
    </Collapse.Root>
  )
}`,
        },
        {
          title: '单开手风琴、图标与禁用项',
          code: `import { Collapse, Icon } from '@clencat/varlet-react'

export default function CollapseAccordionExample() {
  return (
    <Collapse.Root multiple={false} defaultValue={['1']}>
      <Collapse.Item value="1">
        <Collapse.Trigger icon={<Icon name="account-circle" size={20} />}>
          手风琴模式
        </Collapse.Trigger>
        <Collapse.Panel>multiple=false 时同时只展开一项。</Collapse.Panel>
      </Collapse.Item>
      <Collapse.Item value="2">
        <Collapse.Trigger hideArrow>隐藏箭头</Collapse.Trigger>
        <Collapse.Panel>自定义图标与 hideArrow 可调整触发器外观。</Collapse.Panel>
      </Collapse.Item>
      <Collapse.Item value="3" disabled>
        <Collapse.Trigger>禁用项</Collapse.Trigger>
        <Collapse.Panel>不可展开。</Collapse.Panel>
      </Collapse.Item>
    </Collapse.Root>
  )
}`,
        },
        {
          title: '命令式展开全部',
          code: `import { useRef } from 'react'
import { Button, Collapse, Space } from '@clencat/varlet-react'
import type { CollapseHandle } from '@clencat/varlet-react'

export default function CollapseToggleAllExample() {
  const collapseRef = useRef<CollapseHandle>(null)

  return (
    <div className="flex flex-col gap-3">
      <Space size="small">
        <Button size="small" onClick={() => collapseRef.current?.toggleAll({ expand: true })}>
          展开全部
        </Button>
        <Button size="small" variant="tonal" onClick={() => collapseRef.current?.toggleAll({ expand: false })}>
          收起全部
        </Button>
        <Button
          size="small"
          variant="outlined"
          onClick={() => collapseRef.current?.toggleAll({ expand: 'inverse', skipDisabled: true })}
        >
          跳过禁用项取反
        </Button>
      </Space>
      <Collapse.Root actionsRef={collapseRef} defaultValue={['1']}>
        <Collapse.Item value="1">
          <Collapse.Trigger>第一项</Collapse.Trigger>
          <Collapse.Panel>内容一</Collapse.Panel>
        </Collapse.Item>
        <Collapse.Item value="2">
          <Collapse.Trigger>第二项</Collapse.Trigger>
          <Collapse.Panel>内容二</Collapse.Panel>
        </Collapse.Item>
        <Collapse.Item value="3" disabled>
          <Collapse.Trigger>禁用项</Collapse.Trigger>
          <Collapse.Panel>内容三</Collapse.Panel>
        </Collapse.Item>
      </Collapse.Root>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Collapse` is built on Base UI Accordion and exposes `Collapse.Root` / `Collapse.Item` / `Collapse.Trigger` / `Collapse.Panel`. It supports multiple or single accordion expansion, disabled items, styling options, and imperative `toggleAll`.',
      notes: [
        '`Root` manages expanded `CollapseValue[]` (`string | number`) via `value` / `defaultValue` / `onValueChange`. `multiple` defaults to `true`; set it to `false` for single-item accordion mode.',
        '`Item` requires a unique `value`. `disabled` can be set on `Root` (global) or on an individual `Item`.',
        '`Trigger` accepts an optional leading `icon` and `hideArrow` (default `false`) to hide the trailing chevron. `Panel` `keepMounted` defaults to `false`, so collapsed content is unmounted by default.',
        '`elevation` defaults to `true` (level 2), and both `divider` and `offset` default to `true`.',
        '`actionsRef` exposes `CollapseHandle.toggleAll({ expand, skipDisabled })` where `expand` is `true` / `false` / `"inverse"`. It is a no-op when `multiple={false}`.',
      ],
      examples: [
        {
          title: 'Basic Controlled Expansion',
          code: `import { useState } from 'react'
import { Collapse } from '@clencat/varlet-react'
import type { CollapseValue } from '@clencat/varlet-react'

export default function CollapseBasicExample() {
  const [value, setValue] = useState<CollapseValue[]>(['1'])

  return (
    <Collapse.Root value={value} onValueChange={setValue} className="w-full max-w-md">
      <Collapse.Item value="1">
        <Collapse.Trigger>Basic usage</Collapse.Trigger>
        <Collapse.Panel>Supports a controlled array of expanded values and multiple expansion.</Collapse.Panel>
      </Collapse.Item>
      <Collapse.Item value="2">
        <Collapse.Trigger>Second item</Collapse.Trigger>
        <Collapse.Panel>Click the trigger to toggle expansion.</Collapse.Panel>
      </Collapse.Item>
    </Collapse.Root>
  )
}`,
        },
        {
          title: 'Accordion Mode, Icons & Disabled Item',
          code: `import { Collapse, Icon } from '@clencat/varlet-react'

export default function CollapseAccordionExample() {
  return (
    <Collapse.Root multiple={false} defaultValue={['1']}>
      <Collapse.Item value="1">
        <Collapse.Trigger icon={<Icon name="account-circle" size={20} />}>
          Accordion mode
        </Collapse.Trigger>
        <Collapse.Panel>Only one item stays expanded when multiple is false.</Collapse.Panel>
      </Collapse.Item>
      <Collapse.Item value="2">
        <Collapse.Trigger hideArrow>Hide arrow</Collapse.Trigger>
        <Collapse.Panel>Custom icons and hideArrow adjust the trigger appearance.</Collapse.Panel>
      </Collapse.Item>
      <Collapse.Item value="3" disabled>
        <Collapse.Trigger>Disabled item</Collapse.Trigger>
        <Collapse.Panel>Cannot be expanded.</Collapse.Panel>
      </Collapse.Item>
    </Collapse.Root>
  )
}`,
        },
        {
          title: 'Imperative Expand / Collapse All',
          code: `import { useRef } from 'react'
import { Button, Collapse, Space } from '@clencat/varlet-react'
import type { CollapseHandle } from '@clencat/varlet-react'

export default function CollapseToggleAllExample() {
  const collapseRef = useRef<CollapseHandle>(null)

  return (
    <div className="flex flex-col gap-3">
      <Space size="small">
        <Button size="small" onClick={() => collapseRef.current?.toggleAll({ expand: true })}>
          Expand all
        </Button>
        <Button size="small" variant="tonal" onClick={() => collapseRef.current?.toggleAll({ expand: false })}>
          Collapse all
        </Button>
        <Button
          size="small"
          variant="outlined"
          onClick={() => collapseRef.current?.toggleAll({ expand: 'inverse', skipDisabled: true })}
        >
          Invert except disabled
        </Button>
      </Space>
      <Collapse.Root actionsRef={collapseRef} defaultValue={['1']}>
        <Collapse.Item value="1">
          <Collapse.Trigger>First item</Collapse.Trigger>
          <Collapse.Panel>Content one</Collapse.Panel>
        </Collapse.Item>
        <Collapse.Item value="2">
          <Collapse.Trigger>Second item</Collapse.Trigger>
          <Collapse.Panel>Content two</Collapse.Panel>
        </Collapse.Item>
        <Collapse.Item value="3" disabled>
          <Collapse.Trigger>Disabled item</Collapse.Trigger>
          <Collapse.Panel>Content three</Collapse.Panel>
        </Collapse.Item>
      </Collapse.Root>
    </div>
  )
}`,
        },
      ],
    },
  },
  'collapse-transition': {
    title: 'CollapseTransition',
    zh: {
      summary:
        '`CollapseTransition` 基于 Base UI Collapsible，提供高度与透明度平滑过渡的折叠面板容器。',
      notes: [
        '`open` 与 `expand` 都是受控属性，同时传入时 `open` 优先；非受控初始状态用 `defaultOpen`（默认 `false`）；状态变化通过 `onOpenChange(open)` 通知。',
        '组件只渲染可折叠面板本体（内部 `Collapsible.Panel`），不带内置触发器；通常由外部按钮或开关更新 `open` / `expand`。',
        '`disabled` 默认 `false`；`keepMounted` 默认 `false`（折叠后卸载内容）；`panelClassName` 作用于内部面板，`className` / `style` / `ref` 作用于根元素。',
      ],
      examples: [
        {
          title: '受控折叠',
          code: `import { useState } from 'react'
import { Button, CollapseTransition } from '@clencat/varlet-react'

export default function CollapseTransitionBasicExample() {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex flex-col gap-3">
      <Button size="small" onClick={() => setOpen((value) => !value)}>
        {open ? '收起' : '展开'}
      </Button>
      <CollapseTransition open={open} className="rounded-shape-md bg-surface-container-low">
        <div className="p-4 text-sm leading-relaxed text-on-surface-variant">
          平滑切换高度与透明度，适合展示折叠区域内容。
        </div>
      </CollapseTransition>
    </div>
  )
}`,
        },
        {
          title: 'keepMounted 与 panelClassName',
          code: `import { useState } from 'react'
import { CollapseTransition, Divider, Switch } from '@clencat/varlet-react'

export default function CollapseTransitionKeepMountedExample() {
  const [expand, setExpand] = useState(true)

  return (
    <div className="flex flex-col gap-3">
      <Switch checked={expand} onCheckedChange={setExpand} />
      <Divider />
      <CollapseTransition
        expand={expand}
        keepMounted
        panelClassName="border-l-2 border-primary pl-3"
      >
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" />
          收起后表单控件仍保留在 DOM 中
        </label>
      </CollapseTransition>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`CollapseTransition` is built on Base UI Collapsible and provides a smooth height and opacity expand/collapse panel container.',
      notes: [
        'Both `open` and `expand` are controlled props, with `open` taking precedence when both are provided. Use `defaultOpen` (default `false`) for uncontrolled initial state, and listen with `onOpenChange(open)`.',
        'The component renders only the collapsible panel body (an internal `Collapsible.Panel`) without a built-in trigger. Toggle it from an external button or switch by updating `open` / `expand`.',
        '`disabled` defaults to `false`, and `keepMounted` defaults to `false` (content unmounts when collapsed). `panelClassName` styles the inner panel, while `className` / `style` / `ref` apply to the root element.',
      ],
      examples: [
        {
          title: 'Controlled Collapse',
          code: `import { useState } from 'react'
import { Button, CollapseTransition } from '@clencat/varlet-react'

export default function CollapseTransitionBasicExample() {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex flex-col gap-3">
      <Button size="small" onClick={() => setOpen((value) => !value)}>
        {open ? 'Collapse' : 'Expand'}
      </Button>
      <CollapseTransition open={open} className="rounded-shape-md bg-surface-container-low">
        <div className="p-4 text-sm leading-relaxed text-on-surface-variant">
          Smoothly animates height and opacity for collapsible content.
        </div>
      </CollapseTransition>
    </div>
  )
}`,
        },
        {
          title: 'keepMounted & panelClassName',
          code: `import { useState } from 'react'
import { CollapseTransition, Divider, Switch } from '@clencat/varlet-react'

export default function CollapseTransitionKeepMountedExample() {
  const [expand, setExpand] = useState(true)

  return (
    <div className="flex flex-col gap-3">
      <Switch checked={expand} onCheckedChange={setExpand} />
      <Divider />
      <CollapseTransition
        expand={expand}
        keepMounted
        panelClassName="border-l-2 border-primary pl-3"
      >
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" />
          Form controls stay mounted in the DOM while collapsed
        </label>
      </CollapseTransition>
    </div>
  )
}`,
        },
      ],
    },
  },
  progress: {
    title: 'Progress',
    zh: {
      summary:
        '`Progress` 基于 Base UI Progress，支持线性与环形进度、确定/不确定状态、语义颜色、自定义颜色或渐变，以及百分比/自定义标签。',
      notes: [
        '`mode` 默认 `"linear"`，可选 `"linear"` / `"circle"`；`value` 默认 `0`，`min` 默认 `0`、`max` 默认 `100`（透传 Base UI Root 属性）。',
        '`indeterminate` 默认 `false`；设为 `true` 时忽略 `value` 并显示不确定加载动画。',
        '`color` 默认 `"primary"`，支持 `"default"` / `"primary"` / `"info"` / `"success"` / `"warning"` / `"danger"`、任意 CSS 颜色字符串，或渐变 stop 映射（如 `{ "0%": "#3fecff", "100%": "#6149f6" }`）。',
        '`track` 默认 `true`，`trackColor` 自定义轨道颜色；`lineWidth` 默认 `4`，`size`（环形直径）默认 `40`，`rotate` 默认 `0`。',
        '`label` 默认 `false` 显示百分比；`children` 可覆盖默认标签内容（不确定状态下 `label` 不显示，但 `children` 仍会显示）。`classNames` 支持 `root` / `track` / `indicator` / `label` 插槽。',
      ],
      examples: [
        {
          title: '线性进度与标签',
          code: `import { Progress, Space } from '@clencat/varlet-react'

export default function ProgressLinearExample() {
  return (
    <Space direction="column" size={18} className="w-full">
      <Progress value={20} />
      <Progress value={60} track={false} label />
      <Progress value={100} color="success" label>
        已完成
      </Progress>
      <Progress value={45} lineWidth={8} color="#ff9f00" trackColor="#f5cb90" />
    </Space>
  )
}`,
        },
        {
          title: '环形进度',
          code: `import { Progress, Space } from '@clencat/varlet-react'

export default function ProgressCircleExample() {
  return (
    <Space wrap align="center" size={20}>
      <Progress mode="circle" value={68} size={72} lineWidth={5} label />
      <Progress mode="circle" value={75} size={72} track={false} color="info" />
      <Progress mode="circle" value={100} size={72} color="success" label>
        完成
      </Progress>
    </Space>
  )
}`,
        },
        {
          title: '不确定状态与渐变颜色',
          code: `import { Progress, Space } from '@clencat/varlet-react'

const GRADIENT = { '0%': '#3fecff', '100%': '#6149f6' }

export default function ProgressIndeterminateExample() {
  return (
    <Space direction="column" size={18} className="w-full">
      <Progress value={70} color={GRADIENT} />
      <Progress indeterminate color="info" />
      <Space justify="space-between" align="center" size={24}>
        <Progress mode="circle" indeterminate size={64} />
        <Progress mode="circle" indeterminate size={64} color="info" />
      </Space>
    </Space>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Progress` is built on Base UI Progress and supports linear and circular modes, determinate or indeterminate states, semantic or custom colors and gradients, and percentage or custom labels.',
      notes: [
        '`mode` defaults to `"linear"` and accepts `"linear"` / `"circle"`. `value` defaults to `0`, while `min` defaults to `0` and `max` defaults to `100` (forwarded Base UI Root props).',
        '`indeterminate` defaults to `false`; when `true`, `value` is ignored and an indeterminate animation is shown.',
        '`color` defaults to `"primary"` and accepts `"default"` / `"primary"` / `"info"` / `"success"` / `"warning"` / `"danger"`, any CSS color string, or a gradient stop map (for example `{ "0%": "#3fecff", "100%": "#6149f6" }`).',
        '`track` defaults to `true`, and `trackColor` customizes the track color. `lineWidth` defaults to `4`, `size` (circle diameter) defaults to `40`, and `rotate` defaults to `0`.',
        '`label` defaults to `false` and shows the percentage. `children` overrides the default label content (`label` is hidden while indeterminate, but `children` still renders). `classNames` supports `root` / `track` / `indicator` / `label` slots.',
      ],
      examples: [
        {
          title: 'Linear Progress & Label',
          code: `import { Progress, Space } from '@clencat/varlet-react'

export default function ProgressLinearExample() {
  return (
    <Space direction="column" size={18} className="w-full">
      <Progress value={20} />
      <Progress value={60} track={false} label />
      <Progress value={100} color="success" label>
        Completed
      </Progress>
      <Progress value={45} lineWidth={8} color="#ff9f00" trackColor="#f5cb90" />
    </Space>
  )
}`,
        },
        {
          title: 'Circular Progress',
          code: `import { Progress, Space } from '@clencat/varlet-react'

export default function ProgressCircleExample() {
  return (
    <Space wrap align="center" size={20}>
      <Progress mode="circle" value={68} size={72} lineWidth={5} label />
      <Progress mode="circle" value={75} size={72} track={false} color="info" />
      <Progress mode="circle" value={100} size={72} color="success" label>
        Done
      </Progress>
    </Space>
  )
}`,
        },
        {
          title: 'Indeterminate & Gradient Color',
          code: `import { Progress, Space } from '@clencat/varlet-react'

const GRADIENT = { '0%': '#3fecff', '100%': '#6149f6' }

export default function ProgressIndeterminateExample() {
  return (
    <Space direction="column" size={18} className="w-full">
      <Progress value={70} color={GRADIENT} />
      <Progress indeterminate color="info" />
      <Space justify="space-between" align="center" size={24}>
        <Progress mode="circle" indeterminate size={64} />
        <Progress mode="circle" indeterminate size={64} color="info" />
      </Space>
    </Space>
  )
}`,
        },
      ],
    },
  },
  list: {
    title: 'List',
    zh: {
      summary:
        '`List` 是无限滚动列表容器，滚动接近底部时触发 `onLoad`，并内置加载中、已完成、失败重试三种状态提示。',
      notes: [
        '`List` 自身不是滚动容器：它自动查找最近的 `overflow-y` 为 `auto` / `scroll` / `overlay` 的祖先作为滚动容器，找不到时监听 `window`。使用时请把它放进固定高度的可滚动容器。',
        '`loading` / `finished` / `error` 默认 `false`；任一为 `true` 时不会再触发 `onLoad`。',
        '`offset` 默认 `0`，表示距离底部多少 px 触发加载（数字或字符串）；`immediateCheck` 默认 `true`，挂载及状态变化后会立即检查一次底部位置。',
        '默认文案来自 `useLocale()`，可用 `loadingText` / `finishedText` / `errorText` 覆盖；`error` 状态下点击错误提示会触发 `onErrorRetry`。',
        '`actionsRef` 暴露 `ListHandle.check()` 手动检查底部并触发 `onLoad`；`ref` 指向组件根元素。',
      ],
      examples: [
        {
          title: '基础无限加载',
          code: `import { useState } from 'react'
import { Cell, List } from '@clencat/varlet-react'

export default function ListInfiniteExample() {
  const [items, setItems] = useState<number[]>([1, 2, 3, 4, 5])
  const [loading, setLoading] = useState(false)
  const [finished, setFinished] = useState(false)

  function handleLoad(): void {
    if (loading || finished) return
    setLoading(true)
    window.setTimeout(() => {
      const next = [...items, ...Array.from({ length: 4 }, (_, index) => items.length + index + 1)]
      setItems(next)
      if (next.length >= 17) setFinished(true)
      setLoading(false)
    }, 500)
  }

  return (
    <div className="h-64 overflow-y-auto rounded-shape-md border border-outline-variant">
      <List
        loading={loading}
        finished={finished}
        offset={40}
        finishedText="没有更多了"
        onLoad={handleLoad}
      >
        {items.map((item) => (
          <Cell key={item} title={'列表项 ' + item} border />
        ))}
      </List>
    </div>
  )
}`,
        },
        {
          title: '加载失败与点击重试',
          code: `import { useState } from 'react'
import { Cell, List } from '@clencat/varlet-react'

export default function ListErrorRetryExample() {
  const [items, setItems] = useState([1, 2, 3, 4])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const [finished, setFinished] = useState(false)
  const [failedOnce, setFailedOnce] = useState(false)

  function handleLoad(): void {
    if (loading || finished) return
    setLoading(true)
    window.setTimeout(() => {
      if (!failedOnce) {
        setFailedOnce(true)
        setError(true)
        setLoading(false)
        return
      }
      setItems([1, 2, 3, 4, 5, 6, 7, 8])
      setFinished(true)
      setLoading(false)
    }, 500)
  }

  function handleRetry(): void {
    setError(false)
    handleLoad()
  }

  return (
    <div className="h-56 overflow-y-auto rounded-shape-md border border-outline-variant">
      <List
        loading={loading}
        error={error}
        finished={finished}
        loadingText="加载中..."
        errorText="加载失败，点击重试"
        finishedText="已全部加载"
        onLoad={handleLoad}
        onErrorRetry={handleRetry}
      >
        {items.map((item) => (
          <Cell key={item} title={'列表项 ' + item} border />
        ))}
      </List>
    </div>
  )
}`,
        },
        {
          title: '手动检查底部',
          code: `import { useRef, useState } from 'react'
import { Button, List } from '@clencat/varlet-react'
import type { ListHandle } from '@clencat/varlet-react'

export default function ListManualCheckExample() {
  const listRef = useRef<ListHandle>(null)
  const [count, setCount] = useState(5)

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2">
        <Button size="small" onClick={() => listRef.current?.check()}>
          手动检查底部
        </Button>
        <Button size="small" variant="tonal" onClick={() => setCount((value) => value + 5)}>
          增加数据
        </Button>
      </div>
      <div className="h-48 overflow-y-auto rounded-shape-md border border-outline-variant">
        <List
          actionsRef={listRef}
          immediateCheck={false}
          onLoad={() => setCount((value) => value + 5)}
        >
          {Array.from({ length: count }, (_, index) => (
            <div key={index} className="border-b border-outline-variant px-4 py-3 text-sm">
              条目 {index + 1}
            </div>
          ))}
        </List>
      </div>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`List` is an infinite-scroll list container that invokes `onLoad` near the bottom and provides built-in loading, finished, and retryable error states.',
      notes: [
        '`List` is not itself a scroll container. It finds the nearest ancestor with `overflow-y` set to `auto` / `scroll` / `overlay`, falling back to `window`. Place it inside a fixed-height scrollable element.',
        '`loading` / `finished` / `error` default to `false`. While any of them is `true`, `onLoad` is not triggered.',
        '`offset` defaults to `0` and is the distance in px from the bottom that triggers loading (number or string). `immediateCheck` defaults to `true` and checks the bottom position immediately on mount and state changes.',
        'Default text comes from `useLocale()` and can be overridden with `loadingText` / `finishedText` / `errorText`. Clicking the error prompt triggers `onErrorRetry`.',
        '`actionsRef` exposes `ListHandle.check()` to manually check the bottom and fire `onLoad`. `ref` points to the component root element.',
      ],
      examples: [
        {
          title: 'Basic Infinite Loading',
          code: `import { useState } from 'react'
import { Cell, List } from '@clencat/varlet-react'

export default function ListInfiniteExample() {
  const [items, setItems] = useState<number[]>([1, 2, 3, 4, 5])
  const [loading, setLoading] = useState(false)
  const [finished, setFinished] = useState(false)

  function handleLoad(): void {
    if (loading || finished) return
    setLoading(true)
    window.setTimeout(() => {
      const next = [...items, ...Array.from({ length: 4 }, (_, index) => items.length + index + 1)]
      setItems(next)
      if (next.length >= 17) setFinished(true)
      setLoading(false)
    }, 500)
  }

  return (
    <div className="h-64 overflow-y-auto rounded-shape-md border border-outline-variant">
      <List
        loading={loading}
        finished={finished}
        offset={40}
        finishedText="No more items"
        onLoad={handleLoad}
      >
        {items.map((item) => (
          <Cell key={item} title={'List item ' + item} border />
        ))}
      </List>
    </div>
  )
}`,
        },
        {
          title: 'Load Error & Retry',
          code: `import { useState } from 'react'
import { Cell, List } from '@clencat/varlet-react'

export default function ListErrorRetryExample() {
  const [items, setItems] = useState([1, 2, 3, 4])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const [finished, setFinished] = useState(false)
  const [failedOnce, setFailedOnce] = useState(false)

  function handleLoad(): void {
    if (loading || finished) return
    setLoading(true)
    window.setTimeout(() => {
      if (!failedOnce) {
        setFailedOnce(true)
        setError(true)
        setLoading(false)
        return
      }
      setItems([1, 2, 3, 4, 5, 6, 7, 8])
      setFinished(true)
      setLoading(false)
    }, 500)
  }

  function handleRetry(): void {
    setError(false)
    handleLoad()
  }

  return (
    <div className="h-56 overflow-y-auto rounded-shape-md border border-outline-variant">
      <List
        loading={loading}
        error={error}
        finished={finished}
        loadingText="Loading..."
        errorText="Failed to load, click to retry"
        finishedText="All items loaded"
        onLoad={handleLoad}
        onErrorRetry={handleRetry}
      >
        {items.map((item) => (
          <Cell key={item} title={'List item ' + item} border />
        ))}
      </List>
    </div>
  )
}`,
        },
        {
          title: 'Manual Bottom Check',
          code: `import { useRef, useState } from 'react'
import { Button, List } from '@clencat/varlet-react'
import type { ListHandle } from '@clencat/varlet-react'

export default function ListManualCheckExample() {
  const listRef = useRef<ListHandle>(null)
  const [count, setCount] = useState(5)

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2">
        <Button size="small" onClick={() => listRef.current?.check()}>
          Check bottom
        </Button>
        <Button size="small" variant="tonal" onClick={() => setCount((value) => value + 5)}>
          Add items
        </Button>
      </div>
      <div className="h-48 overflow-y-auto rounded-shape-md border border-outline-variant">
        <List
          actionsRef={listRef}
          immediateCheck={false}
          onLoad={() => setCount((value) => value + 5)}
        >
          {Array.from({ length: count }, (_, index) => (
            <div key={index} className="border-b border-outline-variant px-4 py-3 text-sm">
              Item {index + 1}
            </div>
          ))}
        </List>
      </div>
    </div>
  )
}`,
        },
      ],
    },
  },
  swipe: {
    title: 'Swipe',
    zh: {
      summary:
        '`Swipe` 是支持触摸与指针拖拽的轮播组件，提供水平/垂直滑动、循环、自动播放、自定义指示器、可选导航按钮，以及通过 `SwipeHandle` 的命令式切换。',
      notes: [
        '由 `Swipe` 包裹多个 `SwipeItem` 使用；`initialIndex` 默认 `0`，`duration` 默认 `300`（ms），`loop` 默认 `true`，`vertical` 默认 `false`，`touchable` 默认 `true`。',
        '`autoplay` 传入自动播放间隔毫秒数，不传则不自动播放；`onChange(index)` 在活动项索引变化时触发。',
        '`indicator` 默认 `true` 渲染默认圆点，也可传函数 `({ index, length, to }) => ReactNode` 自定义；`indicatorColor` 自定义默认激活圆点的颜色。',
        '`navigation` 默认 `false`，可设为 `true` 或 `"hover"`（悬停/聚焦时显示左右箭头）；`classNames` 支持 `root` / `track` / `indicators` / `indicator` / `navigation` 插槽。',
        '`ref` 暴露 `SwipeHandle`：`prev(options?)`、`next(options?)`、`to(index, options?)`；`SwipeToOptions.event` 默认 `true`，用于控制命令式切换是否触发 `onChange`。',
      ],
      examples: [
        {
          title: '基础轮播与自动播放',
          code: `import { Swipe, SwipeItem } from '@clencat/varlet-react'

const SLIDES = [
  { title: '第一页', className: 'bg-primary text-on-primary' },
  { title: '第二页', className: 'bg-success text-on-success' },
  { title: '第三页', className: 'bg-warning text-on-warning' },
]

export default function SwipeBasicExample() {
  return (
    <Swipe className="h-48 w-full max-w-md rounded-shape-lg" autoplay={3000} navigation="hover">
      {SLIDES.map((slide) => (
        <SwipeItem key={slide.title}>
          <div className={'flex h-full items-center justify-center text-lg font-medium ' + slide.className}>
            {slide.title}
          </div>
        </SwipeItem>
      ))}
    </Swipe>
  )
}`,
        },
        {
          title: '垂直滑动与自定义指示器',
          code: `import { Swipe, SwipeItem } from '@clencat/varlet-react'

const SLIDES = ['A', 'B', 'C', 'D']

export default function SwipeCustomIndicatorExample() {
  return (
    <Swipe
      vertical
      className="h-56 w-full max-w-sm rounded-shape-lg border border-outline-variant"
      indicator={({ index, length, to }) => (
        <div className="absolute right-3 top-1/2 flex -translate-y-1/2 flex-col gap-2">
          {Array.from({ length }, (_, item) => (
            <button
              key={item}
              type="button"
              aria-label={'第 ' + (item + 1) + ' 页'}
              onClick={() => to(item)}
              className={
                item === index
                  ? 'size-2.5 rounded-shape-full border-0 bg-primary p-0'
                  : 'size-2.5 rounded-shape-full border-0 bg-outline-variant p-0'
              }
            />
          ))}
        </div>
      )}
    >
      {SLIDES.map((item) => (
        <SwipeItem key={item}>
          <div className="flex h-full items-center justify-center bg-surface-container-high text-2xl font-semibold">
            {item}
          </div>
        </SwipeItem>
      ))}
    </Swipe>
  )
}`,
        },
        {
          title: '命令式切换（SwipeHandle）',
          code: `import { useRef } from 'react'
import { Button, Space, Swipe, SwipeItem } from '@clencat/varlet-react'
import type { SwipeHandle } from '@clencat/varlet-react'

export default function SwipeImperativeExample() {
  const swipeRef = useRef<SwipeHandle>(null)

  return (
    <div className="flex flex-col gap-3">
      <Swipe ref={swipeRef} initialIndex={1} className="h-40 w-full max-w-md rounded-shape-lg">
        {['A', 'B', 'C'].map((item) => (
          <SwipeItem key={item}>
            <div className="flex h-full items-center justify-center bg-surface-container-high text-2xl font-semibold">
              {item}
            </div>
          </SwipeItem>
        ))}
      </Swipe>
      <Space size="small">
        <Button size="small" onClick={() => swipeRef.current?.prev()}>
          上一页
        </Button>
        <Button size="small" color="primary" onClick={() => swipeRef.current?.next()}>
          下一页
        </Button>
        <Button
          size="small"
          variant="outlined"
          onClick={() => swipeRef.current?.to(2, { event: false })}
        >
          跳到第三页（不触发 onChange）
        </Button>
      </Space>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Swipe` is a touch and pointer-friendly carousel with horizontal/vertical sliding, looping, autoplay, custom indicators, optional navigation buttons, and imperative control through `SwipeHandle`.',
      notes: [
        'Wrap multiple `SwipeItem` children inside `Swipe`. `initialIndex` defaults to `0`, `duration` to `300` ms, `loop` to `true`, `vertical` to `false`, and `touchable` to `true`.',
        'Pass an interval in milliseconds to `autoplay` to advance automatically; omit it to disable autoplay. `onChange(index)` fires when the active slide index changes.',
        '`indicator` defaults to `true` and renders default dots, or accepts a render function `({ index, length, to }) => ReactNode`. `indicatorColor` customizes the active dot color.',
        '`navigation` defaults to `false` and accepts `true` or `"hover"` (shows arrows on hover/focus-within). `classNames` supports `root` / `track` / `indicators` / `indicator` / `navigation` slots.',
        '`ref` exposes `SwipeHandle` with `prev(options?)`, `next(options?)`, and `to(index, options?)`. `SwipeToOptions.event` defaults to `true` and controls whether imperative navigation fires `onChange`.',
      ],
      examples: [
        {
          title: 'Basic Carousel & Autoplay',
          code: `import { Swipe, SwipeItem } from '@clencat/varlet-react'

const SLIDES = [
  { title: 'Slide 1', className: 'bg-primary text-on-primary' },
  { title: 'Slide 2', className: 'bg-success text-on-success' },
  { title: 'Slide 3', className: 'bg-warning text-on-warning' },
]

export default function SwipeBasicExample() {
  return (
    <Swipe className="h-48 w-full max-w-md rounded-shape-lg" autoplay={3000} navigation="hover">
      {SLIDES.map((slide) => (
        <SwipeItem key={slide.title}>
          <div className={'flex h-full items-center justify-center text-lg font-medium ' + slide.className}>
            {slide.title}
          </div>
        </SwipeItem>
      ))}
    </Swipe>
  )
}`,
        },
        {
          title: 'Vertical Swipe & Custom Indicator',
          code: `import { Swipe, SwipeItem } from '@clencat/varlet-react'

const SLIDES = ['A', 'B', 'C', 'D']

export default function SwipeCustomIndicatorExample() {
  return (
    <Swipe
      vertical
      className="h-56 w-full max-w-sm rounded-shape-lg border border-outline-variant"
      indicator={({ index, length, to }) => (
        <div className="absolute right-3 top-1/2 flex -translate-y-1/2 flex-col gap-2">
          {Array.from({ length }, (_, item) => (
            <button
              key={item}
              type="button"
              aria-label={'Slide ' + (item + 1)}
              onClick={() => to(item)}
              className={
                item === index
                  ? 'size-2.5 rounded-shape-full border-0 bg-primary p-0'
                  : 'size-2.5 rounded-shape-full border-0 bg-outline-variant p-0'
              }
            />
          ))}
        </div>
      )}
    >
      {SLIDES.map((item) => (
        <SwipeItem key={item}>
          <div className="flex h-full items-center justify-center bg-surface-container-high text-2xl font-semibold">
            {item}
          </div>
        </SwipeItem>
      ))}
    </Swipe>
  )
}`,
        },
        {
          title: 'Imperative Navigation (SwipeHandle)',
          code: `import { useRef } from 'react'
import { Button, Space, Swipe, SwipeItem } from '@clencat/varlet-react'
import type { SwipeHandle } from '@clencat/varlet-react'

export default function SwipeImperativeExample() {
  const swipeRef = useRef<SwipeHandle>(null)

  return (
    <div className="flex flex-col gap-3">
      <Swipe ref={swipeRef} initialIndex={1} className="h-40 w-full max-w-md rounded-shape-lg">
        {['A', 'B', 'C'].map((item) => (
          <SwipeItem key={item}>
            <div className="flex h-full items-center justify-center bg-surface-container-high text-2xl font-semibold">
              {item}
            </div>
          </SwipeItem>
        ))}
      </Swipe>
      <Space size="small">
        <Button size="small" onClick={() => swipeRef.current?.prev()}>
          Prev
        </Button>
        <Button size="small" color="primary" onClick={() => swipeRef.current?.next()}>
          Next
        </Button>
        <Button
          size="small"
          variant="outlined"
          onClick={() => swipeRef.current?.to(2, { event: false })}
        >
          Jump to slide 3 without onChange
        </Button>
      </Space>
    </div>
  )
}`,
        },
      ],
    },
  },
  steps: {
    title: 'Steps',
    zh: {
      summary:
        '`Steps` 与 `Step` 用于引导多步骤流程，支持水平/垂直布局、自动推导步骤状态、错误状态、自定义图标以及点击步骤切换。',
      notes: [
        '`Steps` 的 `active` 是从 `0` 开始的当前步骤索引（默认 `0`）；`direction` 默认 `"horizontal"`，可选 `"horizontal"` / `"vertical"`。',
        '`Step` 按顺序自动推导 `status`：`active` 之前为 `"finish"`，当前为 `"process"`，之后为 `"wait"`；可传 `status`（`"wait"` / `"process"` / `"finish"` / `"error"`）覆盖，或用 `index` 显式指定序号。',
        '`title` 省略时回退到 `children`；`description` 为副标题；`activeIcon` / `currentIcon` / `inactiveIcon` / `errorIcon` 分别对应 `finish` / `process` / `wait` / `error` 状态的自定义图标。',
        '`onClickStep(index)` 在点击步骤时触发；`activeColor` / `inactiveColor` 接受任意 CSS 颜色字符串。',
        '`Step` 的 `classNames` 支持 `root` / `tag` / `line` / `title` / `description` 插槽；`ref` 指向根元素。',
      ],
      examples: [
        {
          title: '基础受控步骤',
          code: `import { useState } from 'react'
import { Button, Step, Steps } from '@clencat/varlet-react'

const STEP_TITLES = ['选择模板', '填写信息', '确认提交']

export default function StepsBasicExample() {
  const [active, setActive] = useState(0)

  return (
    <div className="flex flex-col gap-4">
      <Steps active={active} onClickStep={setActive}>
        {STEP_TITLES.map((title, index) => (
          <Step key={title} title={title} description={'步骤 ' + (index + 1)} />
        ))}
      </Steps>
      <Button
        color="primary"
        onClick={() => setActive((value) => Math.min(STEP_TITLES.length - 1, value + 1))}
      >
        下一步
      </Button>
    </div>
  )
}`,
        },
        {
          title: '垂直布局与自定义状态图标',
          code: `import { useState } from 'react'
import { Step, Steps } from '@clencat/varlet-react'

export default function StepsCustomIconExample() {
  const [active, setActive] = useState(1)

  return (
    <Steps
      active={active}
      direction="vertical"
      activeColor="var(--color-success)"
      inactiveColor="var(--color-outline)"
      onClickStep={setActive}
    >
      <Step title="已完成" description="步骤已完成" activeIcon={<span>✓</span>} />
      <Step title="进行中" description="当前步骤" currentIcon={<span>•</span>} />
      <Step title="等待中" description="后续步骤" inactiveIcon={<span>○</span>} />
    </Steps>
  )
}`,
        },
        {
          title: '错误状态',
          code: `import { useState } from 'react'
import { Button, Step, Steps } from '@clencat/varlet-react'

export default function StepsErrorExample() {
  const [active, setActive] = useState(1)

  return (
    <div className="flex flex-col gap-4">
      <Steps active={active}>
        <Step title="提交申请" />
        <Step
          title="审核"
          status="error"
          description="资料不符合要求"
          errorIcon={<span>!</span>}
        />
        <Step title="完成" />
      </Steps>
      <div className="flex gap-2">
        <Button size="small" variant="tonal" onClick={() => setActive(0)}>
          重新开始
        </Button>
        <Button size="small" onClick={() => setActive(1)}>
          返回错误步骤
        </Button>
      </div>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Steps` and `Step` guide users through multi-step flows with horizontal/vertical layouts, automatically derived statuses, error states, custom icons, and clickable steps.',
      notes: [
        '`Steps` `active` is the zero-based current step index (default `0`). `direction` defaults to `"horizontal"` and accepts `"horizontal"` / `"vertical"`.',
        '`Step` derives `status` automatically: steps before `active` are `"finish"`, the current step is `"process"`, and later steps are `"wait"`. Override it with `status` (`"wait"` / `"process"` / `"finish"` / `"error"`), or set `index` explicitly.',
        'When `title` is omitted, `children` is used as the title. `description` renders as secondary text. `activeIcon` / `currentIcon` / `inactiveIcon` / `errorIcon` customize icons for `finish` / `process` / `wait` / `error` states.',
        '`onClickStep(index)` fires when a step is clicked. `activeColor` / `inactiveColor` accept any CSS color string.',
        '`Step` `classNames` supports `root` / `tag` / `line` / `title` / `description` slots, and `ref` points to the root element.',
      ],
      examples: [
        {
          title: 'Basic Controlled Steps',
          code: `import { useState } from 'react'
import { Button, Step, Steps } from '@clencat/varlet-react'

const STEP_TITLES = ['Choose template', 'Fill details', 'Confirm']

export default function StepsBasicExample() {
  const [active, setActive] = useState(0)

  return (
    <div className="flex flex-col gap-4">
      <Steps active={active} onClickStep={setActive}>
        {STEP_TITLES.map((title, index) => (
          <Step key={title} title={title} description={'Step ' + (index + 1)} />
        ))}
      </Steps>
      <Button
        color="primary"
        onClick={() => setActive((value) => Math.min(STEP_TITLES.length - 1, value + 1))}
      >
        Next
      </Button>
    </div>
  )
}`,
        },
        {
          title: 'Vertical Layout & Custom Status Icons',
          code: `import { useState } from 'react'
import { Step, Steps } from '@clencat/varlet-react'

export default function StepsCustomIconExample() {
  const [active, setActive] = useState(1)

  return (
    <Steps
      active={active}
      direction="vertical"
      activeColor="var(--color-success)"
      inactiveColor="var(--color-outline)"
      onClickStep={setActive}
    >
      <Step title="Completed" description="Step finished" activeIcon={<span>✓</span>} />
      <Step title="In progress" description="Current step" currentIcon={<span>•</span>} />
      <Step title="Waiting" description="Upcoming step" inactiveIcon={<span>○</span>} />
    </Steps>
  )
}`,
        },
        {
          title: 'Error Status',
          code: `import { useState } from 'react'
import { Button, Step, Steps } from '@clencat/varlet-react'

export default function StepsErrorExample() {
  const [active, setActive] = useState(1)

  return (
    <div className="flex flex-col gap-4">
      <Steps active={active}>
        <Step title="Submit request" />
        <Step
          title="Review"
          status="error"
          description="Information does not meet requirements"
          errorIcon={<span>!</span>}
        />
        <Step title="Done" />
      </Steps>
      <div className="flex gap-2">
        <Button size="small" variant="tonal" onClick={() => setActive(0)}>
          Restart
        </Button>
        <Button size="small" onClick={() => setActive(1)}>
          Back to error step
        </Button>
      </div>
    </div>
  )
}`,
        },
      ],
    },
  },
  'image-preview': {
    title: 'ImagePreview',
    zh: {
      summary:
        '`ImagePreview` 是全屏图片预览灯箱，支持滑动切换、滚轮/双指/双击缩放、键盘快捷键（Escape、左右方向键）、关闭按钮与自定义指示器，同时提供 `imagePreview` 命令式 API。',
      notes: [
        '声明式用法通过 `open` / `defaultOpen` / `onOpenChange` 控制显隐；`images` 为图片 URL 数组（默认 `[]`），`initialIndex` 默认 `0`，`loop` 默认 `true`，`zoom` 默认 `2`（双击缩放倍数）。',
        '`indicator` 默认 `true` 显示 `index / total`，可传 `({ index, total }) => ReactNode` 自定义；`closeable` 默认 `false`；`closeOnClickOverlay` 与 `closeOnKeyEscape` 默认 `true`；`lockScroll` 默认 `true`；`zIndex` 默认 `1100`；`imagePreventDefault` 默认 `false`。',
        '事件：`onChange(index)`、`onLongPress(index)`（约 500ms 长按）、`onOpened()`、`onClosed()`、`onKeyEscape()`、`onClose()`。`classNames` 支持 `root` / `overlay` / `track` / `image` / `indicator` / `close` 插槽。',
        '命令式 API：`imagePreview.open(options | string[])`、`imagePreview.close()`、`imagePreview.setDefaultOptions(partial)`、`imagePreview.resetDefaultOptions()`；`options` 与 `ImagePreviewProps` 相同（除 `open` / `defaultOpen` / `onOpenChange`），可在 `options` 中传 `onClose`。',
        '在手动 CSS 按需裁剪模式下，必须同时引入 `@clencat/varlet-react/styles/image-preview.css` 与 `@clencat/varlet-react/styles/provider.css`，因为 `<VarletProvider>` 通过 host-registry 按需挂载 `ImagePreviewHost`，`provider.css` 不会扫描到按需宿主的样式。',
      ],
      examples: [
        {
          title: '声明式用法',
          code: `import { useState } from 'react'
import { Button, ImagePreview } from '@clencat/varlet-react'

const IMAGES = [
  'https://varletjs.org/varlet/cat.jpg',
  'https://varletjs.org/varlet/cat2.jpg',
]

export default function ImagePreviewDeclarativeExample() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button color="primary" onClick={() => setOpen(true)}>
        打开图片预览
      </Button>
      <ImagePreview
        open={open}
        onOpenChange={setOpen}
        images={IMAGES}
        initialIndex={1}
        closeable
        closeOnClickOverlay
        closeOnKeyEscape
      />
    </>
  )
}`,
        },
        {
          title: '命令式调用 imagePreview.open()',
          code: `import { useState } from 'react'
import { Button, Space, imagePreview } from '@clencat/varlet-react'

const IMAGES = [
  'https://varletjs.org/varlet/cat.jpg',
  'https://varletjs.org/varlet/cat2.jpg',
]

export default function ImagePreviewImperativeExample() {
  const [current, setCurrent] = useState(0)

  return (
    <Space direction="column" size={12} align="start">
      <Space size="small">
        <Button
          color="primary"
          onClick={() =>
            imagePreview.open({
              images: IMAGES,
              closeable: true,
              onChange: (index) => setCurrent(index),
            })
          }
        >
          imagePreview.open(选项)
        </Button>
        <Button variant="tonal" onClick={() => imagePreview.open(IMAGES)}>
          imagePreview.open(数组)
        </Button>
        <Button variant="outlined" onClick={() => imagePreview.close()}>
          imagePreview.close()
        </Button>
      </Space>
      <span className="text-sm text-on-surface-variant">当前索引：{current}</span>
    </Space>
  )
}`,
        },
        {
          title: '自定义指示器与禁用循环',
          code: `import { useState } from 'react'
import { Button, ImagePreview } from '@clencat/varlet-react'

const IMAGES = [
  'https://varletjs.org/varlet/cat.jpg',
  'https://varletjs.org/varlet/cat2.jpg',
]

export default function ImagePreviewCustomIndicatorExample() {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)

  return (
    <>
      <Button onClick={() => setOpen(true)}>自定义指示器预览</Button>
      <ImagePreview
        open={open}
        onOpenChange={setOpen}
        images={IMAGES}
        zoom={3}
        loop={false}
        closeable
        imagePreventDefault
        onChange={setIndex}
        indicator={({ index: current, total }) => (
          <div className="rounded-shape-full bg-scrim px-3 py-1 text-xs text-inverse-on-surface">
            {current + 1} / {total}
          </div>
        )}
      />
      <span className="ml-2 text-sm text-on-surface-variant">最近索引：{index}</span>
    </>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`ImagePreview` is a fullscreen image lightbox with swipe navigation, wheel/pinch/double-tap zoom, keyboard shortcuts (Escape, arrow keys), a close button, and custom indicators. It also exposes the imperative `imagePreview` API.',
      notes: [
        'Declarative usage controls visibility with `open` / `defaultOpen` / `onOpenChange`. `images` is an array of image URLs (default `[]`), `initialIndex` defaults to `0`, `loop` to `true`, and `zoom` (double-tap zoom scale) to `2`.',
        '`indicator` defaults to `true` and shows `index / total`, or accepts `({ index, total }) => ReactNode`. `closeable` defaults to `false`; `closeOnClickOverlay` and `closeOnKeyEscape` default to `true`; `lockScroll` defaults to `true`; `zIndex` defaults to `1100`; `imagePreventDefault` defaults to `false`.',
        'Events: `onChange(index)`, `onLongPress(index)` (about 500 ms long press), `onOpened()`, `onClosed()`, `onKeyEscape()`, and `onClose()`. `classNames` supports `root` / `overlay` / `track` / `image` / `indicator` / `close` slots.',
        'Imperative API: `imagePreview.open(options | string[])`, `imagePreview.close()`, `imagePreview.setDefaultOptions(partial)`, and `imagePreview.resetDefaultOptions()`. `options` has the same shape as `ImagePreviewProps` (except `open` / `defaultOpen` / `onOpenChange`) and can include `onClose`.',
        'In manual CSS tree-shaking mode, import `@clencat/varlet-react/styles/image-preview.css` alongside `@clencat/varlet-react/styles/provider.css`. `<VarletProvider>` mounts `ImagePreviewHost` on demand via host-registry, so `provider.css` alone does not scan the on-demand host styles.',
      ],
      examples: [
        {
          title: 'Declarative Usage',
          code: `import { useState } from 'react'
import { Button, ImagePreview } from '@clencat/varlet-react'

const IMAGES = [
  'https://varletjs.org/varlet/cat.jpg',
  'https://varletjs.org/varlet/cat2.jpg',
]

export default function ImagePreviewDeclarativeExample() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button color="primary" onClick={() => setOpen(true)}>
        Open image preview
      </Button>
      <ImagePreview
        open={open}
        onOpenChange={setOpen}
        images={IMAGES}
        initialIndex={1}
        closeable
        closeOnClickOverlay
        closeOnKeyEscape
      />
    </>
  )
}`,
        },
        {
          title: 'Imperative imagePreview.open()',
          code: `import { useState } from 'react'
import { Button, Space, imagePreview } from '@clencat/varlet-react'

const IMAGES = [
  'https://varletjs.org/varlet/cat.jpg',
  'https://varletjs.org/varlet/cat2.jpg',
]

export default function ImagePreviewImperativeExample() {
  const [current, setCurrent] = useState(0)

  return (
    <Space direction="column" size={12} align="start">
      <Space size="small">
        <Button
          color="primary"
          onClick={() =>
            imagePreview.open({
              images: IMAGES,
              closeable: true,
              onChange: (index) => setCurrent(index),
            })
          }
        >
          imagePreview.open(options)
        </Button>
        <Button variant="tonal" onClick={() => imagePreview.open(IMAGES)}>
          imagePreview.open(array)
        </Button>
        <Button variant="outlined" onClick={() => imagePreview.close()}>
          imagePreview.close()
        </Button>
      </Space>
      <span className="text-sm text-on-surface-variant">Current index: {current}</span>
    </Space>
  )
}`,
        },
        {
          title: 'Custom Indicator & Loop Disabled',
          code: `import { useState } from 'react'
import { Button, ImagePreview } from '@clencat/varlet-react'

const IMAGES = [
  'https://varletjs.org/varlet/cat.jpg',
  'https://varletjs.org/varlet/cat2.jpg',
]

export default function ImagePreviewCustomIndicatorExample() {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Preview with custom indicator</Button>
      <ImagePreview
        open={open}
        onOpenChange={setOpen}
        images={IMAGES}
        zoom={3}
        loop={false}
        closeable
        imagePreventDefault
        onChange={setIndex}
        indicator={({ index: current, total }) => (
          <div className="rounded-shape-full bg-scrim px-3 py-1 text-xs text-inverse-on-surface">
            {current + 1} / {total}
          </div>
        )}
      />
      <span className="ml-2 text-sm text-on-surface-variant">Last index: {index}</span>
    </>
  )
}`,
        },
      ],
    },
  },
  result: {
    title: 'Result',
    zh: {
      summary:
        '`Result` 用于展示操作结果页面，内置 `success` / `info` / `warning` / `error` / `question` / `empty` 六种 MD3 插图，支持自定义插图、说明、附加内容与操作区。',
      notes: [
        '`type` 默认 `"success"`，可选 `"info"` / `"success"` / `"warning"` / `"error"` / `"question"` / `"empty"`。',
        '`title` / `description` 支持 `ReactNode`；`image` 自定义插图会替换默认 SVG，`imageSize` 控制默认插图尺寸（默认 `80`，数字转 px）。',
        '`footer` 渲染操作区，`children` 渲染在 `description` 与 `footer` 之间。',
        '`animation` 默认 `true`：`success` 播放圆环扫过与对勾绘制动画；其他状态保留静态圆环并播放一次 1200ms 图标动效（`warning` 抖动，`info` / `error` / `empty` 脉冲，`question` 倾斜回正）；设为 `false` 直接显示静态插图。',
        '`ref` 指向根元素。',
      ],
      examples: [
        {
          title: '基础成功结果',
          code: `import { Button, Result } from '@clencat/varlet-react'

export default function ResultSuccessExample() {
  return (
    <Result
      type="success"
      title="提交成功"
      description="您的申请已提交，我们会尽快处理。"
      footer={<Button color="success">返回首页</Button>}
    />
  )
}`,
        },
        {
          title: '切换状态类型',
          code: `import { useState } from 'react'
import { Button, Result, Space } from '@clencat/varlet-react'
import type { ResultType } from '@clencat/varlet-react'

const TYPES: ResultType[] = ['success', 'info', 'warning', 'error', 'question', 'empty']

export default function ResultTypesExample() {
  const [type, setType] = useState<ResultType>('success')

  return (
    <Space direction="column" size={16} className="w-full">
      <Space size="small" wrap>
        {TYPES.map((item) => (
          <Button
            key={item}
            size="small"
            variant={type === item ? 'filled' : 'outlined'}
            onClick={() => setType(item)}
          >
            {item}
          </Button>
        ))}
      </Space>
      <Result type={type} title={type} description="切换上方按钮查看不同状态插图。" />
    </Space>
  )
}`,
        },
        {
          title: '自定义插图、关闭动画与附加内容',
          code: `import { Button, Result } from '@clencat/varlet-react'

export default function ResultCustomExample() {
  return (
    <Result
      title="自定义插图"
      description="使用 image 插槽替换默认插图，并关闭动画。"
      image={
        <div className="flex size-20 items-center justify-center rounded-shape-full bg-primary-container text-2xl text-on-primary-container">
          ★
        </div>
      }
      animation={false}
      footer={
        <Button variant="tonal" color="primary">
          去逛逛
        </Button>
      }
    >
      <div className="rounded-shape-md bg-surface-container-low px-3 py-2 text-xs text-on-surface-variant">
        额外说明内容
      </div>
    </Result>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Result` displays operation result screens with built-in MD3 illustrations for `success` / `info` / `warning` / `error` / `question` / `empty`, plus custom artwork, descriptions, extra body content, and action footers.',
      notes: [
        '`type` defaults to `"success"` and accepts `"info"` / `"success"` / `"warning"` / `"error"` / `"question"` / `"empty"`.',
        '`title` / `description` accept `ReactNode`. `image` replaces the default SVG illustration, and `imageSize` controls the default illustration size (default `80`, numbers become px).',
        '`footer` renders the action area, while `children` renders between `description` and `footer`.',
        '`animation` defaults to `true`: `success` plays the ring sweep and checkmark draw animation; other statuses keep a static ring and run a single 1200 ms icon motion (`warning` shakes, `info` / `error` / `empty` pulse, `question` tilts and returns). Set it to `false` to render the final static illustration immediately.',
        '`ref` points to the root element.',
      ],
      examples: [
        {
          title: 'Basic Success Result',
          code: `import { Button, Result } from '@clencat/varlet-react'

export default function ResultSuccessExample() {
  return (
    <Result
      type="success"
      title="Submitted"
      description="Your request has been submitted and will be processed soon."
      footer={<Button color="success">Back to home</Button>}
    />
  )
}`,
        },
        {
          title: 'Switch Result Types',
          code: `import { useState } from 'react'
import { Button, Result, Space } from '@clencat/varlet-react'
import type { ResultType } from '@clencat/varlet-react'

const TYPES: ResultType[] = ['success', 'info', 'warning', 'error', 'question', 'empty']

export default function ResultTypesExample() {
  const [type, setType] = useState<ResultType>('success')

  return (
    <Space direction="column" size={16} className="w-full">
      <Space size="small" wrap>
        {TYPES.map((item) => (
          <Button
            key={item}
            size="small"
            variant={type === item ? 'filled' : 'outlined'}
            onClick={() => setType(item)}
          >
            {item}
          </Button>
        ))}
      </Space>
      <Result type={type} title={type} description="Switch the buttons above to preview each status illustration." />
    </Space>
  )
}`,
        },
        {
          title: 'Custom Image, No Animation & Extra Content',
          code: `import { Button, Result } from '@clencat/varlet-react'

export default function ResultCustomExample() {
  return (
    <Result
      title="Custom artwork"
      description="Replace the default illustration with the image slot and disable animation."
      image={
        <div className="flex size-20 items-center justify-center rounded-shape-full bg-primary-container text-2xl text-on-primary-container">
          ★
        </div>
      }
      animation={false}
      footer={
        <Button variant="tonal" color="primary">
          Explore
        </Button>
      }
    >
      <div className="rounded-shape-md bg-surface-container-low px-3 py-2 text-xs text-on-surface-variant">
        Additional details
      </div>
    </Result>
  )
}`,
        },
      ],
    },
  },
  table: {
    title: 'Table',
    zh: {
      summary:
        '`Table` 是语义化 HTML `<table>` 的 MD3 响应式滚动包装器，支持固定表头、边框、表面色调与扁平模式。',
      notes: [
        '`children` 必须是语义化 `<table>` 标记（`<thead>` / `<tbody>` / `<tfoot>` / `<tr>` / `<th>` / `<td>` 等），组件只负责外层容器与滚动样式。',
        '`fullWidth` 默认 `"100%"`，设置内部 `table` 的最小宽度（数字转 px）；`scrollerHeight` 设置滚动区最大高度并自动让 `thead` 单元格吸顶。',
        '`border` 默认 `false`，绘制外框与单元格发丝边框；`elevation` 默认 `true`（映射 level 1），`plain` 为 `true` 时忽略 `elevation` 并移除圆角、背景与阴影。',
        '`surface` 默认 `"default"`，可选 `"default"` / `"low"`；`ref` 指向根容器 `div`。',
      ],
      examples: [
        {
          title: '基础表格',
          code: `import { Table } from '@clencat/varlet-react'

const ROWS = [
  { name: 'Jerry', math: 124, english: 38 },
  { name: 'Tom', math: 100, english: 135 },
]

export default function TableBasicExample() {
  return (
    <Table>
      <table>
        <thead>
          <tr>
            <th>姓名</th>
            <th>数学</th>
            <th>英语</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((row) => (
            <tr key={row.name}>
              <td>{row.name}</td>
              <td>{row.math}</td>
              <td>{row.english}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Table>
  )
}`,
        },
        {
          title: '扁平、边框与表面色调',
          code: `import { Table } from '@clencat/varlet-react'

function SampleTable() {
  return (
    <table>
      <thead>
        <tr>
          <th>姓名</th>
          <th>数学</th>
          <th>英语</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Jerry</td>
          <td>124</td>
          <td>38</td>
        </tr>
        <tr>
          <td>Tom</td>
          <td>100</td>
          <td>135</td>
        </tr>
      </tbody>
    </table>
  )
}

export default function TableVariantsExample() {
  return (
    <div className="flex flex-col gap-4">
      <Table plain border>
        <SampleTable />
      </Table>
      <Table surface="low" elevation={2}>
        <SampleTable />
      </Table>
    </div>
  )
}`,
        },
        {
          title: '固定表头与滚动',
          code: `import { Table } from '@clencat/varlet-react'

const ROWS = Array.from({ length: 12 }, (_, index) => ({
  name: '姓名 ' + (index + 1),
  math: 80 + index,
  english: 90 - index,
}))

export default function TableScrollExample() {
  return (
    <Table scrollerHeight={260} fullWidth={560} border>
      <table>
        <thead>
          <tr>
            <th>姓名</th>
            <th>数学</th>
            <th>英语</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((row) => (
            <tr key={row.name}>
              <td>{row.name}</td>
              <td>{row.math}</td>
              <td>{row.english}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Table>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Table` is an MD3 responsive scroll wrapper for semantic HTML `<table>` markup, with sticky header, borders, surface tones, and a plain mode.',
      notes: [
        '`children` must be semantic `<table>` markup (`<thead>` / `<tbody>` / `<tfoot>` / `<tr>` / `<th>` / `<td>`, etc.). The component only provides the outer container and scroll styling.',
        '`fullWidth` defaults to `"100%"` and sets the minimum width of the inner `table` (numbers become px). `scrollerHeight` sets the max height of the scroll area and pins `thead` cells to the top.',
        '`border` defaults to `false` and draws outer and cell hairline borders. `elevation` defaults to `true` (level 1); when `plain` is `true`, `elevation` is ignored and rounded corners, surface background, and shadow are removed.',
        '`surface` defaults to `"default"` and accepts `"default"` / `"low"`. `ref` points to the root container `div`.',
      ],
      examples: [
        {
          title: 'Basic Table',
          code: `import { Table } from '@clencat/varlet-react'

const ROWS = [
  { name: 'Jerry', math: 124, english: 38 },
  { name: 'Tom', math: 100, english: 135 },
]

export default function TableBasicExample() {
  return (
    <Table>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Math</th>
            <th>English</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((row) => (
            <tr key={row.name}>
              <td>{row.name}</td>
              <td>{row.math}</td>
              <td>{row.english}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Table>
  )
}`,
        },
        {
          title: 'Plain, Bordered & Surface Tone',
          code: `import { Table } from '@clencat/varlet-react'

function SampleTable() {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Math</th>
          <th>English</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Jerry</td>
          <td>124</td>
          <td>38</td>
        </tr>
        <tr>
          <td>Tom</td>
          <td>100</td>
          <td>135</td>
        </tr>
      </tbody>
    </table>
  )
}

export default function TableVariantsExample() {
  return (
    <div className="flex flex-col gap-4">
      <Table plain border>
        <SampleTable />
      </Table>
      <Table surface="low" elevation={2}>
        <SampleTable />
      </Table>
    </div>
  )
}`,
        },
        {
          title: 'Fixed Header & Scrolling',
          code: `import { Table } from '@clencat/varlet-react'

const ROWS = Array.from({ length: 12 }, (_, index) => ({
  name: 'Name ' + (index + 1),
  math: 80 + index,
  english: 90 - index,
}))

export default function TableScrollExample() {
  return (
    <Table scrollerHeight={260} fullWidth={560} border>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Math</th>
            <th>English</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((row) => (
            <tr key={row.name}>
              <td>{row.name}</td>
              <td>{row.math}</td>
              <td>{row.english}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Table>
  )
}`,
        },
      ],
    },
  },
  'data-table': {
    title: 'DataTable',
    zh: {
      summary:
        '`DataTable` 是功能完整的 MD3 数据表格，支持类型化列、分组表头、单元格合并、单列/多列排序、多选/单选/树级联选择、展开行、树形数据、汇总行、固定列与表头、列宽拖拽、加载/空状态以及内置/自定义分页。',
      notes: [
        '`columns` 与 `data` 必填；`rowKey` 默认 `"id"`，可传字段名或 `(row, index) => string | number`。字段列支持 `key` / `title` / `dataIndex` / `render(value, record, index)` / `align` / `titleAlign` / `width` / `minWidth` / `maxWidth` / `fixed`（`"left"` / `"right"`）/ `resizable` / `colSpan` / `rowSpan` / `cellProps` / `titleColSpan` / `children`（分组表头）/ `sortable`（`true` 或自定义比较器）。',
        '选择列使用 `{ type: "selection", multiple?, selectable? }`（`multiple` 默认 `true` 为 checkbox，`false` 为单选 radio）；顶层 `selectable` 在未定义选择列时自动前置多选列。受控属性：`selectedRowKeys` / `defaultSelectedRowKeys` / `onSelectedRowKeysChange(keys, rows)`。展开列使用 `{ type: "expand", expandable?, renderExpand? }`，配合 `expandedRowKeys` / `defaultExpandedRowKeys` / `onExpandedRowKeysChange(keys)`。',
        '排序：`sortMode` 默认 `"single"`，使用 `sort` / `defaultSort` / `onSortChange`；`sortMode="multiple"` 使用 `sorters` / `defaultSorters` / `onSortersChange` 按优先级叠加多列排序。',
        '树形：`tree` 启用层级行，`childrenKey` 默认 `"children"`；`expandedTreeRowKeys` / `defaultExpandedTreeRowKeys` / `onExpandedTreeRowKeysChange` 控制展开；`cascade` 默认 `true`，在 `tree` 且多选时级联选择父子节点。汇总：`summary={({ data }) => record | record[]}` 渲染在 `<tfoot>`，`data` 为当前页顶层数据，单元格支持 `value` / `colSpan` / `rowSpan`，key 对应列 `key`。',
        '分页：`pagination` 可为 `true`、配置对象（`simple` / `elevation` / `disabled` / `showSizeChanger` / `showQuickJumper` / `maxPagerCount` / `sizeOption` / `showTotal`）或自定义 `ReactNode`；受控 `page` / `pageSize` 配合 `defaultPage`（默认 `1`）/ `defaultPageSize`（默认 `10`）、`onPageChange` / `onPageSizeChange`；`remote` 为 `true` 时禁用前端排序与切片并使用 `total` 作为分页总数。',
        '布局与外观：`fixedHeader`、`height`、`maxHeight`（优先于 `height`）、`scrollX`、`tableLayout`（`"auto"` / `"fixed"`）、`plain`、`bordered`、`cellBordered`、`striped`、`hoverable`（默认 `true`）、`size`（`"small"` / `"normal"` / `"large"`，默认 `"normal"`）、`surface="low"`、`elevation`（默认 `true`）、`loading`、`emptyText`、`rowProps`、`rowClass`、`onRowClick(row, index)`。`classNames` 支持 `root` / `wrapper` / `table` / `header` / `body` / `footer` / `row` / `cell` / `expandRow` / `empty` / `loading` / `pagination` 插槽。`ref` 指向根容器。',
      ],
      examples: [
        {
          title: '基础列与单列排序',
          code: `import { useState } from 'react'
import { DataTable } from '@clencat/varlet-react'
import type { DataTableColumn, DataTableSortState } from '@clencat/varlet-react'

interface Project extends Record<string, unknown> {
  id: number
  name: string
  owner: string
  score: number
}

const DATA: Project[] = [
  { id: 1, name: 'Apollo', owner: 'Ada', score: 92 },
  { id: 2, name: 'Gemini', owner: 'Linus', score: 78 },
  { id: 3, name: 'Nova', owner: 'Taylor', score: 88 },
  { id: 4, name: 'Orbit', owner: 'Evan', score: 95 },
]

const COLUMNS: DataTableColumn<Project>[] = [
  { key: 'name', title: '项目', sortable: true },
  { key: 'owner', title: '负责人' },
  {
    key: 'score',
    title: '评分',
    align: 'right',
    sortable: (a, b) => a.score - b.score,
    render: (value) => <span className="font-medium text-primary">{String(value)}</span>,
  },
]

export default function DataTableSortExample() {
  const [sort, setSort] = useState<DataTableSortState | null>(null)

  return (
    <DataTable
      columns={COLUMNS}
      data={DATA}
      sort={sort}
      onSortChange={setSort}
      bordered
      striped
    />
  )
}`,
        },
        {
          title: '选择、展开行与内置分页',
          code: `import { useState } from 'react'
import { DataTable } from '@clencat/varlet-react'
import type { DataTableColumn } from '@clencat/varlet-react'

interface Order extends Record<string, unknown> {
  id: number
  orderNo: string
  customer: string
  amount: number
  note: string
}

const ORDERS: Order[] = Array.from({ length: 12 }, (_, index) => ({
  id: index + 1,
  orderNo: 'SO-' + String(1001 + index),
  customer: '客户 ' + (index + 1),
  amount: (index + 1) * 120,
  note: '备注信息 ' + (index + 1),
}))

const COLUMNS: DataTableColumn<Order>[] = [
  { type: 'selection', multiple: true },
  {
    type: 'expand',
    expandable: ({ row }) => row.amount > 500,
    renderExpand: ({ row }) => (
      <div className="text-sm text-on-surface-variant">订单备注：{row.note}</div>
    ),
  },
  { key: 'orderNo', title: '订单号', width: 140 },
  { key: 'customer', title: '客户' },
  { key: 'amount', title: '金额', align: 'right' },
]

export default function DataTableSelectionExample() {
  const [selectedKeys, setSelectedKeys] = useState<(string | number)[]>([])
  const [expandedKeys, setExpandedKeys] = useState<(string | number)[]>([])

  return (
    <div className="flex flex-col gap-3">
      <DataTable
        columns={COLUMNS}
        data={ORDERS}
        rowKey="id"
        selectedRowKeys={selectedKeys}
        onSelectedRowKeysChange={(keys) => setSelectedKeys(keys)}
        expandedRowKeys={expandedKeys}
        onExpandedRowKeysChange={setExpandedKeys}
        pagination={{
          showSizeChanger: true,
          sizeOption: [5, 10],
          showTotal: (total, range) =>
            '第 ' + range[0] + '-' + range[1] + ' 条 / 共 ' + total + ' 条',
        }}
        defaultPageSize={5}
      />
      <div className="text-xs text-on-surface-variant">
        已选 {selectedKeys.length} 行，已展开 {expandedKeys.length} 行
      </div>
    </div>
  )
}`,
        },
        {
          title: '树形数据、固定列与汇总行',
          code: `import { DataTable } from '@clencat/varlet-react'
import type { DataTableColumn } from '@clencat/varlet-react'

interface BudgetRow extends Record<string, unknown> {
  id: number
  department: string
  owner: string
  region: string
  budget: number
  children?: BudgetRow[]
}

const BUDGET_ROWS: BudgetRow[] = [
  {
    id: 1,
    department: '产品研发',
    owner: 'Ada',
    region: '华东',
    budget: 120,
    children: [
      { id: 11, department: '前端组', owner: 'Linus', region: '上海', budget: 50 },
      { id: 12, department: '后端组', owner: 'Taylor', region: '杭州', budget: 70 },
    ],
  },
  {
    id: 2,
    department: '设计中心',
    owner: 'Evan',
    region: '华南',
    budget: 80,
    children: [
      { id: 21, department: '品牌组', owner: 'Mia', region: '深圳', budget: 30 },
    ],
  },
]

const COLUMNS: DataTableColumn<BudgetRow>[] = [
  { key: 'department', title: '部门', fixed: 'left', width: 160 },
  { key: 'owner', title: '负责人', width: 120 },
  { key: 'region', title: '地区', width: 100 },
  { key: 'budget', title: '预算（万）', align: 'right', fixed: 'right', width: 120 },
]

function sumBudget(rows: readonly BudgetRow[]): number {
  return rows.reduce(
    (total, row) => total + row.budget + (row.children ? sumBudget(row.children) : 0),
    0,
  )
}

export default function DataTableTreeSummaryExample() {
  return (
    <DataTable
      columns={COLUMNS}
      data={BUDGET_ROWS}
      tree
      defaultExpandedTreeRowKeys={[1]}
      summary={({ data }) => ({
        department: { value: '合计' },
        budget: { value: sumBudget(data) },
      })}
      scrollX={640}
      maxHeight={300}
      fixedHeader
      tableLayout="fixed"
    />
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`DataTable` is a full-featured MD3 data table with typed columns, grouped headers, cell spans, single/multiple sorting, multi/single/cascading selection, expandable rows, tree data, summary rows, fixed columns and header, column resizing, loading/empty states, and built-in or custom pagination.',
      notes: [
        '`columns` and `data` are required. `rowKey` defaults to `"id"` and accepts a field name or `(row, index) => string | number`. Field columns support `key` / `title` / `dataIndex` / `render(value, record, index)` / `align` / `titleAlign` / `width` / `minWidth` / `maxWidth` / `fixed` (`"left"` / `"right"`) / `resizable` / `colSpan` / `rowSpan` / `cellProps` / `titleColSpan` / `children` (grouped headers) / `sortable` (`true` or a custom comparator).',
        'Selection columns use `{ type: "selection", multiple?, selectable? }`: `multiple` defaults to `true` for checkboxes, and `false` renders single-select radios. Top-level `selectable` prepends a multi-select column when no selection column is defined. Controlled props: `selectedRowKeys` / `defaultSelectedRowKeys` / `onSelectedRowKeysChange(keys, rows)`. Expand columns use `{ type: "expand", expandable?, renderExpand? }` with `expandedRowKeys` / `defaultExpandedRowKeys` / `onExpandedRowKeysChange(keys)`.',
        'Sorting: `sortMode` defaults to `"single"` and uses `sort` / `defaultSort` / `onSortChange`. With `sortMode="multiple"`, use `sorters` / `defaultSorters` / `onSortersChange` to stack multiple column sorters in priority order.',
        'Tree data: enable `tree` for hierarchical rows; `childrenKey` defaults to `"children"`. Control expansion with `expandedTreeRowKeys` / `defaultExpandedTreeRowKeys` / `onExpandedTreeRowKeysChange`. `cascade` defaults to `true` and cascades parent-child selection when `tree` and multi-select are active. Summary: `summary={({ data }) => record | record[]}` renders inside `<tfoot>`; `data` is the current page top-level rows, cells accept `value` / `colSpan` / `rowSpan`, and keys match column `key` values.',
        'Pagination: `pagination` accepts `true`, a config object (`simple` / `elevation` / `disabled` / `showSizeChanger` / `showQuickJumper` / `maxPagerCount` / `sizeOption` / `showTotal`), or a custom `ReactNode`. Use controlled `page` / `pageSize` with `defaultPage` (default `1`) / `defaultPageSize` (default `10`), `onPageChange` / `onPageSizeChange`. When `remote` is `true`, client sorting and slicing are disabled and `total` supplies the pagination total.',
        'Layout and appearance: `fixedHeader`, `height`, `maxHeight` (takes precedence over `height`), `scrollX`, `tableLayout` (`"auto"` / `"fixed"`), `plain`, `bordered`, `cellBordered`, `striped`, `hoverable` (default `true`), `size` (`"small"` / `"normal"` / `"large"`, default `"normal"`), `surface="low"`, `elevation` (default `true`), `loading`, `emptyText`, `rowProps`, `rowClass`, and `onRowClick(row, index)`. `classNames` supports `root` / `wrapper` / `table` / `header` / `body` / `footer` / `row` / `cell` / `expandRow` / `empty` / `loading` / `pagination` slots. `ref` points to the root container.',
      ],
      examples: [
        {
          title: 'Basic Columns & Single-Column Sorting',
          code: `import { useState } from 'react'
import { DataTable } from '@clencat/varlet-react'
import type { DataTableColumn, DataTableSortState } from '@clencat/varlet-react'

interface Project extends Record<string, unknown> {
  id: number
  name: string
  owner: string
  score: number
}

const DATA: Project[] = [
  { id: 1, name: 'Apollo', owner: 'Ada', score: 92 },
  { id: 2, name: 'Gemini', owner: 'Linus', score: 78 },
  { id: 3, name: 'Nova', owner: 'Taylor', score: 88 },
  { id: 4, name: 'Orbit', owner: 'Evan', score: 95 },
]

const COLUMNS: DataTableColumn<Project>[] = [
  { key: 'name', title: 'Project', sortable: true },
  { key: 'owner', title: 'Owner' },
  {
    key: 'score',
    title: 'Score',
    align: 'right',
    sortable: (a, b) => a.score - b.score,
    render: (value) => <span className="font-medium text-primary">{String(value)}</span>,
  },
]

export default function DataTableSortExample() {
  const [sort, setSort] = useState<DataTableSortState | null>(null)

  return (
    <DataTable
      columns={COLUMNS}
      data={DATA}
      sort={sort}
      onSortChange={setSort}
      bordered
      striped
    />
  )
}`,
        },
        {
          title: 'Selection, Expandable Rows & Built-in Pagination',
          code: `import { useState } from 'react'
import { DataTable } from '@clencat/varlet-react'
import type { DataTableColumn } from '@clencat/varlet-react'

interface Order extends Record<string, unknown> {
  id: number
  orderNo: string
  customer: string
  amount: number
  note: string
}

const ORDERS: Order[] = Array.from({ length: 12 }, (_, index) => ({
  id: index + 1,
  orderNo: 'SO-' + String(1001 + index),
  customer: 'Customer ' + (index + 1),
  amount: (index + 1) * 120,
  note: 'Note ' + (index + 1),
}))

const COLUMNS: DataTableColumn<Order>[] = [
  { type: 'selection', multiple: true },
  {
    type: 'expand',
    expandable: ({ row }) => row.amount > 500,
    renderExpand: ({ row }) => (
      <div className="text-sm text-on-surface-variant">Order note: {row.note}</div>
    ),
  },
  { key: 'orderNo', title: 'Order No.', width: 140 },
  { key: 'customer', title: 'Customer' },
  { key: 'amount', title: 'Amount', align: 'right' },
]

export default function DataTableSelectionExample() {
  const [selectedKeys, setSelectedKeys] = useState<(string | number)[]>([])
  const [expandedKeys, setExpandedKeys] = useState<(string | number)[]>([])

  return (
    <div className="flex flex-col gap-3">
      <DataTable
        columns={COLUMNS}
        data={ORDERS}
        rowKey="id"
        selectedRowKeys={selectedKeys}
        onSelectedRowKeysChange={(keys) => setSelectedKeys(keys)}
        expandedRowKeys={expandedKeys}
        onExpandedRowKeysChange={setExpandedKeys}
        pagination={{
          showSizeChanger: true,
          sizeOption: [5, 10],
          showTotal: (total, range) =>
            'Rows ' + range[0] + '-' + range[1] + ' of ' + total,
        }}
        defaultPageSize={5}
      />
      <div className="text-xs text-on-surface-variant">
        Selected {selectedKeys.length} rows, expanded {expandedKeys.length} rows
      </div>
    </div>
  )
}`,
        },
        {
          title: 'Tree Data, Fixed Columns & Summary Row',
          code: `import { DataTable } from '@clencat/varlet-react'
import type { DataTableColumn } from '@clencat/varlet-react'

interface BudgetRow extends Record<string, unknown> {
  id: number
  department: string
  owner: string
  region: string
  budget: number
  children?: BudgetRow[]
}

const BUDGET_ROWS: BudgetRow[] = [
  {
    id: 1,
    department: 'Product Engineering',
    owner: 'Ada',
    region: 'East',
    budget: 120,
    children: [
      { id: 11, department: 'Frontend', owner: 'Linus', region: 'Shanghai', budget: 50 },
      { id: 12, department: 'Backend', owner: 'Taylor', region: 'Hangzhou', budget: 70 },
    ],
  },
  {
    id: 2,
    department: 'Design Center',
    owner: 'Evan',
    region: 'South',
    budget: 80,
    children: [
      { id: 21, department: 'Brand', owner: 'Mia', region: 'Shenzhen', budget: 30 },
    ],
  },
]

const COLUMNS: DataTableColumn<BudgetRow>[] = [
  { key: 'department', title: 'Department', fixed: 'left', width: 160 },
  { key: 'owner', title: 'Owner', width: 120 },
  { key: 'region', title: 'Region', width: 100 },
  { key: 'budget', title: 'Budget', align: 'right', fixed: 'right', width: 120 },
]

function sumBudget(rows: readonly BudgetRow[]): number {
  return rows.reduce(
    (total, row) => total + row.budget + (row.children ? sumBudget(row.children) : 0),
    0,
  )
}

export default function DataTableTreeSummaryExample() {
  return (
    <DataTable
      columns={COLUMNS}
      data={BUDGET_ROWS}
      tree
      defaultExpandedTreeRowKeys={[1]}
      summary={({ data }) => ({
        department: { value: 'Total' },
        budget: { value: sumBudget(data) },
      })}
      scrollX={640}
      maxHeight={300}
      fixedHeader
      tableLayout="fixed"
    />
  )
}`,
        },
      ],
    },
  },
  pagination: {
    title: 'Pagination',
    zh: {
      summary:
        '`Pagination` 用于分页导航，支持完整分页器与紧凑 `simple` 模式、每页条数切换、快速跳转、总数展示、禁用状态与插槽类名定制。',
      notes: [
        '受控使用 `current` / `size`，非受控使用 `defaultCurrent`（默认 `1`）/ `defaultSize`（默认 `10`）；`onCurrentChange(current)`、`onSizeChange(size)` 分别监听，统一回调 `onChange(current, size)` 在页码或每页条数变化时触发。',
        '`simple` 默认 `true`（紧凑移动端 `当前页 / 总页数` 布局），完整分页器需显式传 `simple={false}`；`showSizeChanger` 默认 `true`，`showQuickJumper` 默认 `false`，`sizeOption` 默认 `[10, 20, 50, 100]`。',
        '`total` 默认 `0`；`maxPagerCount` 默认 `5`（内部最小为 3）；`showTotal(total, range)` 接收总数与当前页区间 `[start, end]`。',
        '`disabled` 默认 `false`；`elevation` 默认 `true`，仅影响普通模式下的非禁用页码按钮，可传 `0`–`24` 或 `false`；`classNames` 支持 `root` / `item` / `active` / `ellipsis` / `sizeChanger` / `jumper` / `total` 插槽。`ref` 指向根 `<nav>` 元素。',
      ],
      examples: [
        {
          title: '受控完整分页',
          code: `import { useState } from 'react'
import { Pagination } from '@clencat/varlet-react'

export default function PaginationFullExample() {
  const [current, setCurrent] = useState(1)
  const [size, setSize] = useState(10)

  return (
    <div className="flex flex-col gap-2">
      <Pagination
        simple={false}
        current={current}
        size={size}
        total={128}
        sizeOption={[10, 20, 50]}
        showSizeChanger
        onChange={(nextCurrent, nextSize) => {
          setCurrent(nextCurrent)
          setSize(nextSize)
        }}
      />
      <span className="text-xs text-on-surface-variant">
        当前第 {current} 页，每页 {size} 条
      </span>
    </div>
  )
}`,
        },
        {
          title: '紧凑模式与总数展示',
          code: `import { Pagination } from '@clencat/varlet-react'

export default function PaginationSimpleExample() {
  return (
    <Pagination
      simple
      defaultCurrent={2}
      defaultSize={10}
      total={86}
      showSizeChanger={false}
      showTotal={(total, range) =>
        '第 ' + range[0] + '-' + range[1] + ' 条，共 ' + total + ' 条'
      }
    />
  )
}`,
        },
        {
          title: '快速跳转与禁用状态',
          code: `import { Pagination } from '@clencat/varlet-react'

export default function PaginationAdvancedExample() {
  return (
    <div className="flex flex-col gap-4">
      <Pagination
        simple={false}
        defaultCurrent={1}
        total={200}
        showQuickJumper
        showSizeChanger={false}
        maxPagerCount={7}
      />
      <Pagination
        simple={false}
        defaultCurrent={1}
        total={40}
        disabled
        showSizeChanger={false}
      />
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Pagination` provides page navigation with a full pager and compact `simple` mode, page-size selector, quick jumper, total summary, disabled state, and slot class names.',
      notes: [
        'Use controlled `current` / `size`, or uncontrolled `defaultCurrent` (default `1`) / `defaultSize` (default `10`). `onCurrentChange(current)` and `onSizeChange(size)` track individual changes, while `onChange(current, size)` fires whenever either page or page size changes.',
        '`simple` defaults to `true` (compact mobile `current / totalPages` layout); pass `simple={false}` for the full pager. `showSizeChanger` defaults to `true`, `showQuickJumper` defaults to `false`, and `sizeOption` defaults to `[10, 20, 50, 100]`.',
        '`total` defaults to `0`. `maxPagerCount` defaults to `5` (internally clamped to at least 3). `showTotal(total, range)` receives the total and the active `[start, end]` range.',
        '`disabled` defaults to `false`. `elevation` defaults to `true` and only affects non-disabled item buttons in normal mode; pass `0`–`24` or `false`. `classNames` supports `root` / `item` / `active` / `ellipsis` / `sizeChanger` / `jumper` / `total` slots. `ref` points to the root `<nav>`.',
      ],
      examples: [
        {
          title: 'Controlled Full Pagination',
          code: `import { useState } from 'react'
import { Pagination } from '@clencat/varlet-react'

export default function PaginationFullExample() {
  const [current, setCurrent] = useState(1)
  const [size, setSize] = useState(10)

  return (
    <div className="flex flex-col gap-2">
      <Pagination
        simple={false}
        current={current}
        size={size}
        total={128}
        sizeOption={[10, 20, 50]}
        showSizeChanger
        onChange={(nextCurrent, nextSize) => {
          setCurrent(nextCurrent)
          setSize(nextSize)
        }}
      />
      <span className="text-xs text-on-surface-variant">
        Page {current}, {size} items per page
      </span>
    </div>
  )
}`,
        },
        {
          title: 'Simple Mode & Total Summary',
          code: `import { Pagination } from '@clencat/varlet-react'

export default function PaginationSimpleExample() {
  return (
    <Pagination
      simple
      defaultCurrent={2}
      defaultSize={10}
      total={86}
      showSizeChanger={false}
      showTotal={(total, range) =>
        'Rows ' + range[0] + '-' + range[1] + ' of ' + total
      }
    />
  )
}`,
        },
        {
          title: 'Quick Jumper & Disabled State',
          code: `import { Pagination } from '@clencat/varlet-react'

export default function PaginationAdvancedExample() {
  return (
    <div className="flex flex-col gap-4">
      <Pagination
        simple={false}
        defaultCurrent={1}
        total={200}
        showQuickJumper
        showSizeChanger={false}
        maxPagerCount={7}
      />
      <Pagination
        simple={false}
        defaultCurrent={1}
        total={40}
        disabled
        showSizeChanger={false}
      />
    </div>
  )
}`,
        },
      ],
    },
  },
  watermark: {
    title: 'Watermark',
    zh: {
      summary:
        '`Watermark` 使用 Canvas 生成平铺水印遮罩，支持文本、多行文本、图片、旋转、间距、偏移、透明度、自定义字体、暗色主题适配与全屏模式。',
      notes: [
        '`content` 支持字符串或字符串数组（多行）；`image` 为水印图片 URL，提供时优先于 `content`（默认使用匿名跨域加载）。',
        '`width` / `height` 是单个水印内容盒尺寸（默认 `120` / `64`）；`gap` 为 `[gapX, gapY]`（默认 `[0, 0]`）；`offset` 为起始背景偏移 `[offsetX, offsetY]`；`rotate` 默认 `-22`；`opacity` 默认 `0.5`；`zIndex` 默认 `10`。',
        '`fullscreen` 默认 `false`；为 `true` 时遮罩改用 `position: fixed` 覆盖整个视口。`font` 支持 `color` / `fontSize`（默认 `14`）/ `fontVariant` / `fontWeight` / `fontStyle` / `fontFamily`（默认 `sans-serif`）；未指定 `color` 时随主题自动使用 MD3 半透明墨色。`font.color` 会直接传给 Canvas `fillStyle`，应使用十六进制/rgb 等浏览器可识别颜色值。',
        '遮罩层设置 `pointer-events: none`，不会阻断 `children` 交互；内容、尺寸、主题变化会自动重绘。`actionsRef` 暴露 `WatermarkHandle.resize()` 手动重绘 Canvas 瓦片；`ref` 指向根容器。',
      ],
      examples: [
        {
          title: '文本水印与自定义间距',
          code: `import { Watermark } from '@clencat/varlet-react'

export default function WatermarkTextExample() {
  return (
    <Watermark content="内部资料" gap={[32, 32]} rotate={-22}>
      <div className="flex h-48 items-center justify-center rounded-shape-md bg-surface-container-low text-sm text-on-surface-variant">
        受保护内容区域
      </div>
    </Watermark>
  )
}`,
        },
        {
          title: '多行文本与自定义字体',
          code: `import { Watermark } from '@clencat/varlet-react'

export default function WatermarkFontExample() {
  return (
    <Watermark
      content={['Varlet UI', 'CONFIDENTIAL']}
      opacity={0.35}
      offset={[12, 12]}
      font={{ color: '#6750a4', fontSize: 16, fontWeight: 600 }}
    >
      <div className="h-48 rounded-shape-md bg-surface-container" />
    </Watermark>
  )
}`,
        },
        {
          title: '图片水印、全屏与手动重绘',
          code: `import { useRef, useState } from 'react'
import { Button, Space, Watermark } from '@clencat/varlet-react'
import type { WatermarkHandle } from '@clencat/varlet-react'

const LOGO =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"><circle cx="24" cy="24" r="20" fill="#6750a4" /></svg>',
  )

export default function WatermarkImageExample() {
  const watermarkRef = useRef<WatermarkHandle>(null)
  const [fullscreen, setFullscreen] = useState(false)

  return (
    <div className="flex flex-col gap-3">
      <Space size="small">
        <Button size="small" onClick={() => setFullscreen((value) => !value)}>
          {fullscreen ? '关闭全屏水印' : '开启全屏水印'}
        </Button>
        <Button size="small" variant="tonal" onClick={() => watermarkRef.current?.resize()}>
          手动重绘
        </Button>
      </Space>
      <Watermark
        image={LOGO}
        width={48}
        height={48}
        gap={[40, 40]}
        offset={[8, 8]}
        fullscreen={fullscreen}
        zIndex={99}
        actionsRef={watermarkRef}
      >
        <div className="flex h-48 items-center justify-center rounded-shape-md bg-surface-container-low text-sm text-on-surface-variant">
          图片水印覆盖在内容之上
        </div>
      </Watermark>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Watermark` uses Canvas to generate a tiled watermark overlay with text, multi-line text, images, rotation, gaps, offsets, opacity, custom fonts, dark mode support, and fullscreen mode.',
      notes: [
        '`content` accepts a string or an array of strings (multi-line). `image` is a watermark image URL and takes precedence over `content` when provided (loaded with anonymous CORS by default).',
        '`width` / `height` define a single watermark content box (defaults `120` / `64`). `gap` is `[gapX, gapY]` (default `[0, 0]`), `offset` is the starting background offset `[offsetX, offsetY]`, `rotate` defaults to `-22`, `opacity` to `0.5`, and `zIndex` to `10`.',
        '`fullscreen` defaults to `false`; when `true`, the overlay uses `position: fixed` to cover the viewport. `font` supports `color` / `fontSize` (default `14`) / `fontVariant` / `fontWeight` / `fontStyle` / `fontFamily` (default `sans-serif`). Without `color`, it uses a theme-aware translucent MD3 ink color. `font.color` is assigned directly to Canvas `fillStyle`, so use a browser-recognized color such as hex or rgb.',
        'The overlay uses `pointer-events: none` and does not block `children` interaction. Content, size, and theme changes redraw automatically. `actionsRef` exposes `WatermarkHandle.resize()` to manually redraw the canvas tile, and `ref` points to the root container.',
      ],
      examples: [
        {
          title: 'Text Watermark & Custom Gap',
          code: `import { Watermark } from '@clencat/varlet-react'

export default function WatermarkTextExample() {
  return (
    <Watermark content="CONFIDENTIAL" gap={[32, 32]} rotate={-22}>
      <div className="flex h-48 items-center justify-center rounded-shape-md bg-surface-container-low text-sm text-on-surface-variant">
        Protected content area
      </div>
    </Watermark>
  )
}`,
        },
        {
          title: 'Multi-line Text & Custom Font',
          code: `import { Watermark } from '@clencat/varlet-react'

export default function WatermarkFontExample() {
  return (
    <Watermark
      content={['Varlet UI', 'CONFIDENTIAL']}
      opacity={0.35}
      offset={[12, 12]}
      font={{ color: '#6750a4', fontSize: 16, fontWeight: 600 }}
    >
      <div className="h-48 rounded-shape-md bg-surface-container" />
    </Watermark>
  )
}`,
        },
        {
          title: 'Image Watermark, Fullscreen & Manual Redraw',
          code: `import { useRef, useState } from 'react'
import { Button, Space, Watermark } from '@clencat/varlet-react'
import type { WatermarkHandle } from '@clencat/varlet-react'

const LOGO =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"><circle cx="24" cy="24" r="20" fill="#6750a4" /></svg>',
  )

export default function WatermarkImageExample() {
  const watermarkRef = useRef<WatermarkHandle>(null)
  const [fullscreen, setFullscreen] = useState(false)

  return (
    <div className="flex flex-col gap-3">
      <Space size="small">
        <Button size="small" onClick={() => setFullscreen((value) => !value)}>
          {fullscreen ? 'Disable fullscreen watermark' : 'Enable fullscreen watermark'}
        </Button>
        <Button size="small" variant="tonal" onClick={() => watermarkRef.current?.resize()}>
          Redraw
        </Button>
      </Space>
      <Watermark
        image={LOGO}
        width={48}
        height={48}
        gap={[40, 40]}
        offset={[8, 8]}
        fullscreen={fullscreen}
        zIndex={99}
        actionsRef={watermarkRef}
      >
        <div className="flex h-48 items-center justify-center rounded-shape-md bg-surface-container-low text-sm text-on-surface-variant">
          Image watermark overlays the content
        </div>
      </Watermark>
    </div>
  )
}`,
        },
      ],
    },
  },
  code: {
    title: 'Code',
    zh: {
      summary:
        '`Code` 是 MD3 代码块展示组件，支持语言徽标、行号、自动换行、最大高度滚动、复制按钮，以及通过 `HighlighterProvider` 或 `highlight` 属性接入可插拔语法高亮。',
      notes: [
        '`code` 为源码字符串，省略时回退到 `children`（string）；`trim` 默认 `true` 会去掉首尾空白与换行；`language` 用于显示语言徽标并传给高亮函数。',
        '高亮函数类型为 `CodeHighlighter = (code, language?, theme?) => ReactNode`。优先级：`Code` 的 `highlight` 属性高于最近的 `HighlighterProvider`；`theme` 同理，`Code` 的 `theme` 覆盖 Provider 的 `theme`。库本身零依赖，不捆绑 Shiki/Prism/highlight.js。',
        '`showLineNumbers` 默认 `false`；`copyable` 默认 `true`（复制显示文本并在成功后触发 `onCopy(displayCode)`）；`wordWrap` 默认 `false`；`maxHeight` 数值按 px 限制滚动区域高度；`headerExtra` 渲染在头部复制按钮旁。',
        '`useHighlighter()` 可读取最近的 `HighlighterProvider` 配置（`{ highlight, theme }`）；`classNames` 支持 `root` / `header` / `language` / `copyButton` / `pre` / `code` / `lineNumbers` / `lineNumber` 插槽；`ref` 指向根容器。',
      ],
      examples: [
        {
          title: '基础代码块与复制回调',
          code: `import { useState } from 'react'
import { Code } from '@clencat/varlet-react'

const SAMPLE = [
  "import { Button } from '@clencat/varlet-react'",
  '',
  'export default function App() {',
  "  return <Button color='primary'>Click</Button>",
  '}',
].join('\\n')

export default function CodeBasicExample() {
  const [copied, setCopied] = useState(false)

  return (
    <Code
      language="tsx"
      code={SAMPLE}
      showLineNumbers
      maxHeight={220}
      onCopy={() => setCopied(true)}
      headerExtra={
        <span className="text-xs text-on-surface-variant">
          {copied ? '已复制' : '点击右侧复制'}
        </span>
      }
    />
  )
}`,
        },
        {
          title: '自定义 highlight 高亮函数',
          code: `import { Code } from '@clencat/varlet-react'

function highlight(code: string, language?: string, theme?: string) {
  return (
    <span data-language={language} data-theme={theme} className="font-medium text-primary">
      {code}
    </span>
  )
}

export default function CodeHighlightExample() {
  return (
    <Code
      language="ts"
      code="const answer = 42"
      highlight={highlight}
      theme="md3"
      wordWrap
      maxHeight={160}
    />
  )
}`,
        },
        {
          title: 'HighlighterProvider 与主题覆盖',
          code: `import { Code, HighlighterProvider } from '@clencat/varlet-react'

function highlight(code: string, language?: string, theme?: string) {
  return (
    <span
      data-language={language}
      data-theme={theme}
      className={theme === 'dark' ? 'text-warning' : 'text-primary'}
    >
      {code}
    </span>
  )
}

export default function CodeProviderExample() {
  return (
    <HighlighterProvider highlight={highlight} theme="dark">
      <div className="flex flex-col gap-3">
        <Code
          language="json"
          code={'{\\n  "name": "varlet-react",\\n  "private": false\\n}'}
          showLineNumbers
        />
        <Code
          language="json"
          code={'{\\n  "theme": "light"\\n}'}
          theme="light"
          trim={false}
          copyable={false}
        />
      </div>
    </HighlighterProvider>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Code` is an MD3 code block display component with a language badge, line numbers, word wrap, max-height scrolling, copy button, and pluggable syntax highlighting through `HighlighterProvider` or the `highlight` prop.',
      notes: [
        '`code` is the source code string, falling back to `children` (string) when omitted. `trim` defaults to `true` and removes leading/trailing whitespace and newlines. `language` renders the language badge and is passed to the highlighter.',
        'The highlighter type is `CodeHighlighter = (code, language?, theme?) => ReactNode`. Precedence: the `Code` `highlight` prop overrides the nearest `HighlighterProvider`, and `Code` `theme` overrides the provider `theme`. The library is zero-dependency and does not bundle Shiki, Prism, or highlight.js.',
        '`showLineNumbers` defaults to `false`. `copyable` defaults to `true` (copies the displayed text and fires `onCopy(displayCode)` after success). `wordWrap` defaults to `false`. `maxHeight` limits the scroll viewport height (numbers become px). `headerExtra` renders beside the copy button in the header.',
        '`useHighlighter()` reads the nearest `HighlighterProvider` config (`{ highlight, theme }`). `classNames` supports `root` / `header` / `language` / `copyButton` / `pre` / `code` / `lineNumbers` / `lineNumber` slots, and `ref` points to the root container.',
      ],
      examples: [
        {
          title: 'Basic Code Block & Copy Callback',
          code: `import { useState } from 'react'
import { Code } from '@clencat/varlet-react'

const SAMPLE = [
  "import { Button } from '@clencat/varlet-react'",
  '',
  'export default function App() {',
  "  return <Button color='primary'>Click</Button>",
  '}',
].join('\\n')

export default function CodeBasicExample() {
  const [copied, setCopied] = useState(false)

  return (
    <Code
      language="tsx"
      code={SAMPLE}
      showLineNumbers
      maxHeight={220}
      onCopy={() => setCopied(true)}
      headerExtra={
        <span className="text-xs text-on-surface-variant">
          {copied ? 'Copied' : 'Use the copy button'}
        </span>
      }
    />
  )
}`,
        },
        {
          title: 'Custom highlight Function Prop',
          code: `import { Code } from '@clencat/varlet-react'

function highlight(code: string, language?: string, theme?: string) {
  return (
    <span data-language={language} data-theme={theme} className="font-medium text-primary">
      {code}
    </span>
  )
}

export default function CodeHighlightExample() {
  return (
    <Code
      language="ts"
      code="const answer = 42"
      highlight={highlight}
      theme="md3"
      wordWrap
      maxHeight={160}
    />
  )
}`,
        },
        {
          title: 'HighlighterProvider & Theme Override',
          code: `import { Code, HighlighterProvider } from '@clencat/varlet-react'

function highlight(code: string, language?: string, theme?: string) {
  return (
    <span
      data-language={language}
      data-theme={theme}
      className={theme === 'dark' ? 'text-warning' : 'text-primary'}
    >
      {code}
    </span>
  )
}

export default function CodeProviderExample() {
  return (
    <HighlighterProvider highlight={highlight} theme="dark">
      <div className="flex flex-col gap-3">
        <Code
          language="json"
          code={'{\\n  "name": "varlet-react",\\n  "private": false\\n}'}
          showLineNumbers
        />
        <Code
          language="json"
          code={'{\\n  "theme": "light"\\n}'}
          theme="light"
          trim={false}
          copyable={false}
        />
      </div>
    </HighlighterProvider>
  )
}`,
        },
      ],
    },
  },
}
