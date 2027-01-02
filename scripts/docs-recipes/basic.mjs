export default {
  'style-provider': {
    title: 'StyleProvider',
    zh: {
      summary:
        '`StyleProvider` 通过内联 CSS 变量向子树注入局部主题 token，默认使用 `display: contents` 包裹，并创建内部 portal root，使弹层也能继承 `styleVars`。',
      notes: [
        '`styleVars` 接收 CSS 自定义属性映射，键名不带 `--` 会自动补齐前缀，值为 `null`/`undefined` 的项会被忽略；`style` 会在 `styleVars` 之后合并并拥有更高优先级。',
        '`tag` 默认 `"div"`，可传任意 HTML 标签或组件；`displayContents` 默认 `true`，包裹元素设置 `display: contents`，不会打断 flex/grid 布局。',
        '`displayContents={true}` 时内部额外挂载带 `data-varlet-portal-root` 且 `display: contents` 的节点，并通过 `PortalContainerContext` 重定向后代弹层（Popup/Dialog/Tooltip 等），因此弹层可以继承局部 `styleVars`。',
        '`displayContents={false}` 时包裹元素是普通布局盒，也不接管 portal 容器；后代弹层继续继承父级 portal container，避免包裹元素上的 `overflow-hidden`、`transform` 或 stacking context 裁剪 fixed 弹层。',
        '它只覆盖 CSS 变量（如 `--color-primary`、`--color-on-primary`、`--radius-shape-md`），不改变组件逻辑；`ref` 指向渲染出的包裹元素。',
      ],
      examples: [
        {
          title: '局部主题覆盖',
          code: `import { Button, Chip, StyleProvider } from '@clencat/varlet-react'

export default function ScopedThemeExample() {
  return (
    <StyleProvider
      styleVars={{
        '--color-primary': 'var(--color-success)',
        '--color-on-primary': 'var(--color-on-success)',
        '--color-primary-container': 'var(--color-success-container)',
        '--color-on-primary-container': 'var(--color-on-success-container)',
      }}
    >
      <div className="flex flex-wrap items-center gap-3">
        <Button color="primary">确认提交</Button>
        <Button variant="tonal" color="primary">保存草稿</Button>
        <Chip color="primary" variant="tonal">已完成</Chip>
      </div>
    </StyleProvider>
  )
}`,
        },
        {
          title: '自定义标签与样式合并',
          code: `import { Icon, StyleProvider } from '@clencat/varlet-react'

export default function CustomTagExample() {
  return (
    <StyleProvider
      tag="section"
      displayContents={false}
      styleVars={{
        'color-primary': 'var(--color-info)',
        'radius-shape-md': '4px',
      }}
      style={{ padding: '12px 16px' }}
      className="rounded-shape-md bg-surface-container-low"
    >
      <div className="flex items-center gap-2 text-primary">
        <Icon name="information" size={18} />
        <span>此区域内的主色被覆盖为信息色</span>
      </div>
    </StyleProvider>
  )
}`,
        },
        {
          title: '动态切换到默认主题',
          code: `import { useState } from 'react'
import { Button, StyleProvider } from '@clencat/varlet-react'

const CUSTOM_THEME = {
  '--color-primary': 'var(--color-warning)',
  '--color-on-primary': 'var(--color-on-warning)',
}

export default function ToggleThemeExample() {
  const [enabled, setEnabled] = useState(true)

  return (
    <div className="flex flex-col items-start gap-3">
      <StyleProvider styleVars={enabled ? CUSTOM_THEME : null}>
        <Button color="primary" onClick={() => setEnabled((value) => !value)}>
          {enabled ? '关闭自定义主题' : '开启自定义主题'}
        </Button>
      </StyleProvider>
      <span className="text-sm text-on-surface-variant">
        点击按钮实时切换包裹范围的主色
      </span>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`StyleProvider` injects scoped CSS custom properties into its subtree via inline styles. It wraps content with `display: contents` by default and creates an internal portal root so portaled overlays also inherit `styleVars`.',
      notes: [
        '`styleVars` maps CSS custom properties. Keys without a leading `--` are prefixed automatically, and entries with `null`/`undefined` values are skipped. Inline `style` is merged after `styleVars` and wins on conflicts.',
        '`tag` defaults to `"div"` and accepts any HTML tag or component. `displayContents` defaults to `true`, applying `display: contents` so the wrapper does not break flex or grid layouts.',
        'With `displayContents={true}`, an internal `data-varlet-portal-root` node with `display: contents` redirects `PortalContainerContext`. Portaled overlays (Popup, Dialog, Tooltip, etc.) opened inside the subtree inherit the scoped `styleVars`.',
        'With `displayContents={false}`, the wrapper is a regular layout box and does not override the portal container. Portals keep inheriting the parent portal container, so `overflow-hidden`, `transform`, or stacking contexts on the wrapper cannot clip fixed overlays.',
        'Only CSS variables are overridden (for example `--color-primary`, `--color-on-primary`, `--radius-shape-md`); component behavior is unchanged. `ref` points to the rendered wrapper element.',
      ],
      examples: [
        {
          title: 'Scoped Theme Override',
          code: `import { Button, Chip, StyleProvider } from '@clencat/varlet-react'

export default function ScopedThemeExample() {
  return (
    <StyleProvider
      styleVars={{
        '--color-primary': 'var(--color-success)',
        '--color-on-primary': 'var(--color-on-success)',
        '--color-primary-container': 'var(--color-success-container)',
        '--color-on-primary-container': 'var(--color-on-success-container)',
      }}
    >
      <div className="flex flex-wrap items-center gap-3">
        <Button color="primary">Confirm</Button>
        <Button variant="tonal" color="primary">Save Draft</Button>
        <Chip color="primary" variant="tonal">Completed</Chip>
      </div>
    </StyleProvider>
  )
}`,
        },
        {
          title: 'Custom Tag & Merged Styles',
          code: `import { Icon, StyleProvider } from '@clencat/varlet-react'

export default function CustomTagExample() {
  return (
    <StyleProvider
      tag="section"
      displayContents={false}
      styleVars={{
        'color-primary': 'var(--color-info)',
        'radius-shape-md': '4px',
      }}
      style={{ padding: '12px 16px' }}
      className="rounded-shape-md bg-surface-container-low"
    >
      <div className="flex items-center gap-2 text-primary">
        <Icon name="information" size={18} />
        <span>Primary color is overridden to info in this section</span>
      </div>
    </StyleProvider>
  )
}`,
        },
        {
          title: 'Toggle Back to Default Theme',
          code: `import { useState } from 'react'
import { Button, StyleProvider } from '@clencat/varlet-react'

const CUSTOM_THEME = {
  '--color-primary': 'var(--color-warning)',
  '--color-on-primary': 'var(--color-on-warning)',
}

export default function ToggleThemeExample() {
  const [enabled, setEnabled] = useState(true)

  return (
    <div className="flex flex-col items-start gap-3">
      <StyleProvider styleVars={enabled ? CUSTOM_THEME : null}>
        <Button color="primary" onClick={() => setEnabled((value) => !value)}>
          {enabled ? 'Disable custom theme' : 'Enable custom theme'}
        </Button>
      </StyleProvider>
      <span className="text-sm text-on-surface-variant">
        Toggle the scoped primary color at runtime
      </span>
    </div>
  )
}`,
        },
      ],
    },
  },
  button: {
    title: 'Button',
    zh: {
      summary:
        '封装 `@base-ui/react/button` 原语，支持 MD3 五种变体、六色语义色、四档尺寸、形状与图标容器、加载态，以及 `onClick` 返回 Promise 时的 `autoLoading`。',
      notes: [
        '`variant` 可选 `filled`/`tonal`/`outlined`/`text`/`elevated`（默认 `filled`）；`color` 可选 `default`/`primary`/`info`/`success`/`warning`/`danger`（默认 `default`）；`size` 可选 `mini`/`small`/`normal`/`large`（默认 `normal`）；`shape` 可选 `pill`/`round`/`fab`（默认 `pill`）。',
        '默认值优先级：显式 props（`variant`/`color`/`size`/`background`/`textColor`）> 父级 `<ButtonGroup>` context > `<VarletProvider>` 的 `defaults.button` > 内置默认；`ripple` 按 props、`defaults.button.ripple`、全局 `ripple` 顺序回退。',
        '`loading` 会设置 `disabled`、`aria-busy` 与 `data-loading`，隐藏标签文字但仍占位，并在中心渲染 `<Loading>`；`loadingType` 可选 `circle`/`wave`/`cube`/`rect`/`disappear`（默认 `circle`），`loadingSize` 默认 `mini`，`loadingColor` 默认 `currentColor`。',
        '`autoLoading` 为 `true` 时，若 `onClick` 返回 Promise 或 PromiseLike，按钮自动进入 loading，settle 后恢复；加载或禁用状态下手动点击会被阻止。',
        '`startIcon`/`endIcon` 渲染在标签两侧；`iconContainer` 启用 MD3 图标容器样式并输出 `data-icon-container`；`focusable={false}` 设置 `tabIndex={-1}`；`background`/`textColor` 在禁用时不应用。',
        '`ref` 直接指向底层 `<button>` 元素；其余 Base UI `Button` 属性（如 `type`、`form`、`onTouchStart` 等原生事件）透传。',
      ],
      examples: [
        {
          title: '变体与语义色',
          code: `import { Button } from '@clencat/varlet-react'

export default function ButtonVariantsExample() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        <Button variant="filled" color="primary">主要操作</Button>
        <Button variant="tonal" color="info">提示操作</Button>
        <Button variant="outlined" color="success">成功操作</Button>
        <Button variant="text" color="warning">警告操作</Button>
        <Button variant="elevated" color="danger">危险操作</Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="mini">迷你</Button>
        <Button size="small">小号</Button>
        <Button size="normal">默认</Button>
        <Button size="large">大号</Button>
        <Button disabled>不可用</Button>
      </div>
    </div>
  )
}`,
        },
        {
          title: '图标与异步加载',
          code: `import { Button, Icon } from '@clencat/varlet-react'

async function submitOrder() {
  await new Promise((resolve) => setTimeout(resolve, 1200))
}

export default function ButtonIconsExample() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button color="primary" startIcon={<Icon name="plus" />}>
        新建项目
      </Button>
      <Button variant="tonal" color="info" endIcon={<Icon name="arrow-right" />}>
        继续
      </Button>
      <Button
        variant="outlined"
        color="danger"
        startIcon={<Icon name="trash-can-outline" />}
      >
        删除
      </Button>
      <Button color="success" autoLoading onClick={submitOrder}>
        提交订单
      </Button>
      <Button loading color="primary" loadingType="wave">
        加载中
      </Button>
    </div>
  )
}`,
        },
        {
          title: '形状、图标容器与块级按钮',
          code: `import { Button, Icon } from '@clencat/varlet-react'

export default function ButtonShapesExample() {
  return (
    <div className="flex w-72 flex-col gap-3">
      <Button block color="primary">占满整行</Button>
      <div className="flex items-center gap-2">
        <Button shape="round" color="primary" aria-label="搜索">
          <Icon name="magnify" size={18} />
        </Button>
        <Button shape="fab" color="warning" aria-label="收藏">
          <Icon name="heart-outline" size={20} />
        </Button>
        <Button iconContainer variant="tonal" color="primary" aria-label="设置">
          <Icon name="cog" size={18} />
        </Button>
        <Button variant="outlined" color="primary" shape="round">
          圆角按钮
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
        'Wraps the `@base-ui/react/button` primitive with MD3 variants, six semantic colors, four sizes, shapes, icon containers, loading state, and Promise-based `autoLoading`.',
      notes: [
        '`variant` accepts `filled`/`tonal`/`outlined`/`text`/`elevated` (default `filled`), `color` accepts `default`/`primary`/`info`/`success`/`warning`/`danger` (default `default`), `size` accepts `mini`/`small`/`normal`/`large` (default `normal`), and `shape` accepts `pill`/`round`/`fab` (default `pill`).',
        'Resolution order: explicit props (`variant`/`color`/`size`/`background`/`textColor`) > parent `<ButtonGroup>` context > `<VarletProvider>` `defaults.button` > built-in defaults. `ripple` falls back from props to `defaults.button.ripple` to the global `ripple` setting.',
        '`loading` sets `disabled`, `aria-busy`, and `data-loading`, hides the label while preserving its size, and centers a `<Loading>` indicator. `loadingType` accepts `circle`/`wave`/`cube`/`rect`/`disappear` (default `circle`), `loadingSize` defaults to `mini`, and `loadingColor` defaults to `currentColor`.',
        'With `autoLoading` enabled, an `onClick` returning a Promise or PromiseLike enters loading automatically and clears when the promise settles. Clicks are suppressed while loading or disabled.',
        '`startIcon`/`endIcon` render around the label. `iconContainer` applies MD3 icon-container styling and sets `data-icon-container`. `focusable={false}` sets `tabIndex={-1}`. `background`/`textColor` are not applied while disabled.',
        '`ref` points directly to the underlying `<button>`. The remaining Base UI `Button` props (such as `type`, `form`, and native event handlers) are forwarded.',
      ],
      examples: [
        {
          title: 'Variants & Colors',
          code: `import { Button } from '@clencat/varlet-react'

export default function ButtonVariantsExample() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        <Button variant="filled" color="primary">Primary</Button>
        <Button variant="tonal" color="info">Info</Button>
        <Button variant="outlined" color="success">Success</Button>
        <Button variant="text" color="warning">Warning</Button>
        <Button variant="elevated" color="danger">Danger</Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="mini">Mini</Button>
        <Button size="small">Small</Button>
        <Button size="normal">Normal</Button>
        <Button size="large">Large</Button>
        <Button disabled>Disabled</Button>
      </div>
    </div>
  )
}`,
        },
        {
          title: 'Icons & Auto Loading',
          code: `import { Button, Icon } from '@clencat/varlet-react'

async function submitOrder() {
  await new Promise((resolve) => setTimeout(resolve, 1200))
}

export default function ButtonIconsExample() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button color="primary" startIcon={<Icon name="plus" />}>
        New Project
      </Button>
      <Button variant="tonal" color="info" endIcon={<Icon name="arrow-right" />}>
        Continue
      </Button>
      <Button
        variant="outlined"
        color="danger"
        startIcon={<Icon name="trash-can-outline" />}
      >
        Delete
      </Button>
      <Button color="success" autoLoading onClick={submitOrder}>
        Submit Order
      </Button>
      <Button loading color="primary" loadingType="wave">
        Loading
      </Button>
    </div>
  )
}`,
        },
        {
          title: 'Shapes, Icon Containers & Block',
          code: `import { Button, Icon } from '@clencat/varlet-react'

export default function ButtonShapesExample() {
  return (
    <div className="flex w-72 flex-col gap-3">
      <Button block color="primary">Full Width</Button>
      <div className="flex items-center gap-2">
        <Button shape="round" color="primary" aria-label="Search">
          <Icon name="magnify" size={18} />
        </Button>
        <Button shape="fab" color="warning" aria-label="Favorite">
          <Icon name="heart-outline" size={20} />
        </Button>
        <Button iconContainer variant="tonal" color="primary" aria-label="Settings">
          <Icon name="cog" size={18} />
        </Button>
        <Button variant="outlined" color="primary" shape="round">
          Round Button
        </Button>
      </div>
    </div>
  )
}`,
        },
      ],
    },
  },
  'button-group': {
    title: 'ButtonGroup',
    zh: {
      summary:
        '将多个 `<Button>` 组合为带连接圆角与分隔线的按钮组，通过 `ButtonGroupContext` 共享 `variant`/`color`/`size`/`background`/`textColor`，并用 `mode` 控制 MD3 样式形态。',
      notes: [
        '子 `<Button>` 的显式 props 始终优先于组上下文；`mode` 为 `text`/`outline`/`tonal`/`icon-container` 时会自动推导子按钮 `variant` 分别为 `text`/`outlined`/`tonal`/`tonal`，无需逐个传入。',
        '`mode` 默认 `normal`；`normal` 模式下 `elevation` 默认 `true`（2 级阴影），且未显式传 `variant` 时默认使用 `elevated`，传 `elevation={false}` 可关闭阴影。非 `normal` 模式不应用组阴影。',
        '`direction` 可选 `row`/`column`（默认 `row`）；`block` 撑满容器宽度；根元素默认 `role="group"`，并输出 `data-mode` 与 `data-direction`。',
        '`background` 支持颜色或渐变并应用到组容器，同时让子按钮背景透明以无缝透出；`textColor` 通过上下文传给子按钮。',
        '`ButtonGroupContext` 与 `useButtonGroupContext()` 可从库中导入用于自定义组合控件；`ref` 指向组根 `<div>`。',
      ],
      examples: [
        {
          title: '基础按钮组',
          code: `import { Button, ButtonGroup } from '@clencat/varlet-react'

export default function BasicButtonGroupExample() {
  return (
    <div className="flex flex-wrap gap-4">
      <ButtonGroup color="primary" elevation={2}>
        <Button>昨天</Button>
        <Button>今天</Button>
        <Button>明天</Button>
      </ButtonGroup>
      <ButtonGroup color="success">
        <Button>保存</Button>
        <Button>发布</Button>
      </ButtonGroup>
    </div>
  )
}`,
        },
        {
          title: '模式与排列方向',
          code: `import { Button, ButtonGroup, Icon } from '@clencat/varlet-react'

export default function ButtonGroupModesExample() {
  return (
    <div className="flex flex-col items-start gap-4">
      <ButtonGroup color="primary" mode="text">
        <Button>编辑</Button>
        <Button>复制</Button>
        <Button>分享</Button>
      </ButtonGroup>
      <ButtonGroup color="primary" mode="outline">
        <Button>左对齐</Button>
        <Button>居中</Button>
        <Button>右对齐</Button>
      </ButtonGroup>
      <ButtonGroup mode="tonal">
        <Button color="warning" aria-label="警告">
          <Icon name="warning" />
        </Button>
        <Button color="info" aria-label="信息">
          <Icon name="information" />
        </Button>
        <Button color="success" aria-label="完成">
          <Icon name="check" />
        </Button>
      </ButtonGroup>
      <ButtonGroup color="primary" direction="column">
        <Button>导出 PDF</Button>
        <Button>导出 CSV</Button>
      </ButtonGroup>
    </div>
  )
}`,
        },
        {
          title: '渐变背景与块级按钮组',
          code: `import { Button, ButtonGroup } from '@clencat/varlet-react'

export default function ButtonGroupCustomStyleExample() {
  return (
    <div className="flex w-72 flex-col gap-4">
      <ButtonGroup
        color="primary"
        background="linear-gradient(to bottom right, #6750A4, #D0BCFF)"
        textColor="#ffffff"
      >
        <Button>概览</Button>
        <Button>统计</Button>
        <Button>设置</Button>
      </ButtonGroup>
      <ButtonGroup color="primary" block direction="row">
        <Button>取消</Button>
        <Button>确认</Button>
      </ButtonGroup>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        'Groups multiple `<Button>` elements with connected MD3 corner radii and dividers, sharing `variant`/`color`/`size`/`background`/`textColor` through `ButtonGroupContext`, with `mode` selecting the group treatment.',
      notes: [
        'Explicit props on child `<Button>` elements always win over group context. Modes `text`/`outline`/`tonal`/`icon-container` automatically derive the child `variant` as `text`/`outlined`/`tonal`/`tonal`, respectively.',
        '`mode` defaults to `normal`. In `normal` mode, `elevation` defaults to `true` (level 2 shadow) and the child variant defaults to `elevated` unless a variant is provided. Set `elevation={false}` to remove the shadow. Non-normal modes ignore group elevation.',
        '`direction` accepts `row`/`column` (default `row`). `block` stretches the group to full width. The root defaults to `role="group"` and exposes `data-mode` and `data-direction`.',
        '`background` accepts a color or gradient and is applied to the group container while child buttons become transparent so the gradient shows through seamlessly. `textColor` cascades to child buttons via context.',
        '`ButtonGroupContext` and `useButtonGroupContext()` are exported for building custom grouped controls. `ref` points to the group `<div>`.',
      ],
      examples: [
        {
          title: 'Basic Button Group',
          code: `import { Button, ButtonGroup } from '@clencat/varlet-react'

export default function BasicButtonGroupExample() {
  return (
    <div className="flex flex-wrap gap-4">
      <ButtonGroup color="primary" elevation={2}>
        <Button>Yesterday</Button>
        <Button>Today</Button>
        <Button>Tomorrow</Button>
      </ButtonGroup>
      <ButtonGroup color="success">
        <Button>Save</Button>
        <Button>Publish</Button>
      </ButtonGroup>
    </div>
  )
}`,
        },
        {
          title: 'Modes & Direction',
          code: `import { Button, ButtonGroup, Icon } from '@clencat/varlet-react'

export default function ButtonGroupModesExample() {
  return (
    <div className="flex flex-col items-start gap-4">
      <ButtonGroup color="primary" mode="text">
        <Button>Edit</Button>
        <Button>Copy</Button>
        <Button>Share</Button>
      </ButtonGroup>
      <ButtonGroup color="primary" mode="outline">
        <Button>Left</Button>
        <Button>Center</Button>
        <Button>Right</Button>
      </ButtonGroup>
      <ButtonGroup mode="tonal">
        <Button color="warning" aria-label="Warning">
          <Icon name="warning" />
        </Button>
        <Button color="info" aria-label="Information">
          <Icon name="information" />
        </Button>
        <Button color="success" aria-label="Check">
          <Icon name="check" />
        </Button>
      </ButtonGroup>
      <ButtonGroup color="primary" direction="column">
        <Button>Export PDF</Button>
        <Button>Export CSV</Button>
      </ButtonGroup>
    </div>
  )
}`,
        },
        {
          title: 'Gradient Background & Block Group',
          code: `import { Button, ButtonGroup } from '@clencat/varlet-react'

export default function ButtonGroupCustomStyleExample() {
  return (
    <div className="flex w-72 flex-col gap-4">
      <ButtonGroup
        color="primary"
        background="linear-gradient(to bottom right, #6750A4, #D0BCFF)"
        textColor="#ffffff"
      >
        <Button>Overview</Button>
        <Button>Stats</Button>
        <Button>Settings</Button>
      </ButtonGroup>
      <ButtonGroup color="primary" block direction="row">
        <Button>Cancel</Button>
        <Button>Confirm</Button>
      </ButtonGroup>
    </div>
  )
}`,
        },
      ],
    },
  },
  fab: {
    title: 'Fab',
    zh: {
      summary:
        '自定义实现的 MD3 Floating Action Button，支持固定定位、可展开 speed-dial 动作栈、click/hover 触发、拖动（内部使用 `<Drag>`）与安全区偏移。',
      notes: [
        '不传 `children` 时渲染独立 FAB；传入 `children` 时渲染触发器与动作容器。`open`/`defaultOpen`/`onOpenChange` 支持受控与非受控，`trigger` 可选 `click`（默认）或 `hover`，`direction` 可选 `top`/`bottom`/`left`/`right`（默认 `top`）。',
        '`position` 可选 `left-top`/`right-top`/`left-bottom`/`right-bottom`（默认 `right-bottom`）；`fixed` 默认 `true`，`top`/`bottom`/`left`/`right`/`zIndex` 覆盖定位，`safeArea` 默认 `true` 添加 CSS safe-area 偏移。',
        '`color` 默认 `primary`，可选 `default`/`primary`/`info`/`success`/`warning`/`danger`；`elevation` 默认 `true`（映射到 3 级阴影）；`inactiveIcon`/`activeIcon` 替换默认的加号/关闭 SVG；`classNames` 支持 `root`/`trigger`/`actions` 槽位。',
        '`drag` 可传 `true` 或对象 `{ direction, attraction, boundary }`（透传给 `<Drag>`）；`visible` 独立控制显示，隐藏时设置 `aria-hidden` 与 `inert`；`disabled` 时阻止交互与 ripple。',
        '根元素输出 `data-open`、`data-disabled`、`data-hidden`（拖动模式额外输出 `data-draggable`）。click 触发仅在存在动作且事件未被 `preventDefault()` 时切换 open；hover 触发在根元素 mouseenter/mouseleave 时开关。',
      ],
      examples: [
        {
          title: '独立 FAB',
          code: `import { Fab, Icon } from '@clencat/varlet-react'

export default function StandaloneFabExample() {
  return (
    <Fab
      fixed={false}
      color="primary"
      inactiveIcon={<Icon name="plus" size={22} />}
      onClick={() => {
        console.log('new item')
      }}
    />
  )
}`,
        },
        {
          title: 'Speed Dial 动作菜单',
          code: `import { useState } from 'react'
import { Button, Fab, Icon } from '@clencat/varlet-react'

export default function SpeedDialExample() {
  const [open, setOpen] = useState(false)

  return (
    <Fab
      open={open}
      onOpenChange={setOpen}
      fixed={false}
      color="primary"
      direction="top"
      trigger="click"
      activeIcon={<Icon name="window-close" size={20} />}
    >
      <Button shape="round" color="info" aria-label="账户">
        <Icon name="account-circle" size={20} />
      </Button>
      <Button shape="round" color="success" aria-label="完成">
        <Icon name="check" size={20} />
      </Button>
      <Button shape="round" color="warning" aria-label="通知">
        <Icon name="bell" size={20} />
      </Button>
    </Fab>
  )
}`,
        },
        {
          title: 'Hover 触发与拖动',
          code: `import { Button, Fab, Icon } from '@clencat/varlet-react'

export default function DraggableFabExample() {
  return (
    <Fab
      fixed={false}
      color="danger"
      trigger="hover"
      drag={{ direction: 'xy', attraction: 'xy' }}
      className="relative"
    >
      <Button shape="round" color="primary" aria-label="分享">
        <Icon name="share-outline" size={20} />
      </Button>
      <Button shape="round" color="info" aria-label="下载">
        <Icon name="download" size={20} />
      </Button>
    </Fab>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        'A custom Material Design 3 Floating Action Button with optional speed-dial actions, fixed corner positioning, click or hover triggers, drag support via `<Drag>`, and safe-area offsets.',
      notes: [
        'Without `children` it renders as a standalone FAB. With `children` it renders the trigger plus an actions container. `open`/`defaultOpen`/`onOpenChange` support controlled and uncontrolled state. `trigger` accepts `click` (default) or `hover`, and `direction` accepts `top`/`bottom`/`left`/`right` (default `top`).',
        '`position` accepts `left-top`/`right-top`/`left-bottom`/`right-bottom` (default `right-bottom`). `fixed` defaults to `true`; `top`/`bottom`/`left`/`right`/`zIndex` override positioning; `safeArea` defaults to `true` and adds CSS safe-area inset offsets.',
        '`color` defaults to `primary` and accepts `default`/`primary`/`info`/`success`/`warning`/`danger`. `elevation` defaults to `true` (level 3 shadow). `inactiveIcon`/`activeIcon` replace the default plus/close SVGs. `classNames` supports `root`/`trigger`/`actions` slots.',
        '`drag` accepts `true` or `{ direction, attraction, boundary }` forwarded to `<Drag>`. `visible` controls visibility independently of open state, setting `aria-hidden` and `inert` when hidden. `disabled` blocks interaction and ripple.',
        'The root exposes `data-open`, `data-disabled`, and `data-hidden` (plus `data-draggable` in drag mode). Click triggering toggles only when actions exist and the event is not default-prevented. Hover triggering opens on mouseenter and closes on mouseleave.',
      ],
      examples: [
        {
          title: 'Standalone FAB',
          code: `import { Fab, Icon } from '@clencat/varlet-react'

export default function StandaloneFabExample() {
  return (
    <Fab
      fixed={false}
      color="primary"
      inactiveIcon={<Icon name="plus" size={22} />}
      onClick={() => {
        console.log('new item')
      }}
    />
  )
}`,
        },
        {
          title: 'Speed Dial Actions',
          code: `import { useState } from 'react'
import { Button, Fab, Icon } from '@clencat/varlet-react'

export default function SpeedDialExample() {
  const [open, setOpen] = useState(false)

  return (
    <Fab
      open={open}
      onOpenChange={setOpen}
      fixed={false}
      color="primary"
      direction="top"
      trigger="click"
      activeIcon={<Icon name="window-close" size={20} />}
    >
      <Button shape="round" color="info" aria-label="Account">
        <Icon name="account-circle" size={20} />
      </Button>
      <Button shape="round" color="success" aria-label="Done">
        <Icon name="check" size={20} />
      </Button>
      <Button shape="round" color="warning" aria-label="Notifications">
        <Icon name="bell" size={20} />
      </Button>
    </Fab>
  )
}`,
        },
        {
          title: 'Hover Trigger & Drag',
          code: `import { Button, Fab, Icon } from '@clencat/varlet-react'

export default function DraggableFabExample() {
  return (
    <Fab
      fixed={false}
      color="danger"
      trigger="hover"
      drag={{ direction: 'xy', attraction: 'xy' }}
      className="relative"
    >
      <Button shape="round" color="primary" aria-label="Share">
        <Icon name="share-outline" size={20} />
      </Button>
      <Button shape="round" color="info" aria-label="Download">
        <Icon name="download" size={20} />
      </Button>
    </Fab>
  )
}`,
        },
      ],
    },
  },
  breadcrumbs: {
    title: 'Breadcrumbs',
    zh: {
      summary:
        '自定义无障碍面包屑导航，由 `<Breadcrumbs>`（渲染 `<nav aria-label><ol>`）与 `<Breadcrumb>` 组合，支持全局或单条分隔符、链接/按钮/当前页形态与禁用态。',
      notes: [
        '根 `<nav>` 默认 `aria-label="Breadcrumb"`，可通过 `aria-label` 或 `ariaLabel` 覆盖；`separator` 默认 `"/"`，`<Breadcrumb separator>` 可覆盖父级值，最后一个条目的分隔符由样式自动隐藏。',
        '`<Breadcrumb>` 根据 props 决定内容元素：有 `href`（且未 disabled/current）渲染 `<a>`；仅传 `onClick` 渲染 `<button type="button">`；否则渲染 `<span>`。',
        '`current` 设置 `aria-current="page"` 并禁用交互；`disabled` 设置 `aria-disabled="true"` 与 `data-disabled`；两者均会阻止 `onClick` 并 `preventDefault`，且不会渲染为链接。',
        '`<li>` 输出 `data-disabled` / `data-current`，末尾分隔符带 `data-slot="separator"`；`classNames` 在 Breadcrumbs 支持 `list`，在 Breadcrumb 支持 `content`/`separator`。',
        '`ref` 分别指向 `<nav>` 与 `<li>`；其余 HTML 属性透传到对应元素。',
      ],
      examples: [
        {
          title: '基础导航路径',
          code: `import { Breadcrumb, Breadcrumbs } from '@clencat/varlet-react'

export default function BasicBreadcrumbsExample() {
  return (
    <Breadcrumbs>
      <Breadcrumb href="#home">首页</Breadcrumb>
      <Breadcrumb href="#products">商品列表</Breadcrumb>
      <Breadcrumb current>详情页</Breadcrumb>
    </Breadcrumbs>
  )
}`,
        },
        {
          title: '自定义分隔符与点击导航',
          code: `import { useState } from 'react'
import { Breadcrumb, Breadcrumbs, Icon } from '@clencat/varlet-react'

const PATHS = ['工作台', '项目', '设置']

export default function CustomSeparatorExample() {
  const [active, setActive] = useState(2)

  return (
    <div className="flex flex-col gap-3">
      <Breadcrumbs separator={<Icon name="arrow-right" size={14} />}>
        {PATHS.map((label, index) => (
          <Breadcrumb
            key={label}
            current={index === active}
            disabled={index > active}
            onClick={index === active ? undefined : () => setActive(index)}
          >
            {label}
          </Breadcrumb>
        ))}
      </Breadcrumbs>
      <span className="text-sm text-on-surface-variant">当前层级：{PATHS[active]}</span>
    </div>
  )
}`,
        },
        {
          title: '插槽样式与禁用项',
          code: `import { Breadcrumb, Breadcrumbs } from '@clencat/varlet-react'

export default function BreadcrumbsSlotsExample() {
  return (
    <Breadcrumbs
      separator=">"
      ariaLabel="页面路径"
      classNames={{ list: 'gap-0' }}
    >
      <Breadcrumb href="#dashboard" classNames={{ content: 'font-medium' }}>
        仪表盘
      </Breadcrumb>
      <Breadcrumb disabled>归档项目</Breadcrumb>
      <Breadcrumb current classNames={{ separator: 'text-primary' }}>
        订单 #1024
      </Breadcrumb>
    </Breadcrumbs>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        'An accessible custom breadcrumb trail built from `<Breadcrumbs>` (rendering `<nav aria-label><ol>`) and `<Breadcrumb>` items with shared or per-item separators, link/button/current rendering, and disabled state.',
      notes: [
        'The root `<nav>` defaults to `aria-label="Breadcrumb"` and can be overridden through `aria-label` or `ariaLabel`. `separator` defaults to `"/"`, and `<Breadcrumb separator>` overrides the parent value. The trailing separator on the last item is hidden by CSS.',
        '`<Breadcrumb>` renders an `<a>` when `href` is provided (and not disabled/current), a `<button type="button">` when only `onClick` is provided, and a `<span>` otherwise.',
        '`current` sets `aria-current="page"` and disables interaction. `disabled` sets `aria-disabled="true"` and `data-disabled`. Both block `onClick` with `preventDefault` and are not rendered as links.',
        'Each `<li>` exposes `data-disabled` / `data-current`, and the trailing separator carries `data-slot="separator"`. `classNames` supports `list` on Breadcrumbs and `content`/`separator` on Breadcrumb.',
        '`ref` points to the `<nav>` and `<li>` elements respectively. Remaining HTML attributes are forwarded to the corresponding element.',
      ],
      examples: [
        {
          title: 'Basic Navigation Trail',
          code: `import { Breadcrumb, Breadcrumbs } from '@clencat/varlet-react'

export default function BasicBreadcrumbsExample() {
  return (
    <Breadcrumbs>
      <Breadcrumb href="#home">Home</Breadcrumb>
      <Breadcrumb href="#products">Products</Breadcrumb>
      <Breadcrumb current>Details</Breadcrumb>
    </Breadcrumbs>
  )
}`,
        },
        {
          title: 'Custom Separator & Click Navigation',
          code: `import { useState } from 'react'
import { Breadcrumb, Breadcrumbs, Icon } from '@clencat/varlet-react'

const PATHS = ['Workspace', 'Projects', 'Settings']

export default function CustomSeparatorExample() {
  const [active, setActive] = useState(2)

  return (
    <div className="flex flex-col gap-3">
      <Breadcrumbs separator={<Icon name="arrow-right" size={14} />}>
        {PATHS.map((label, index) => (
          <Breadcrumb
            key={label}
            current={index === active}
            disabled={index > active}
            onClick={index === active ? undefined : () => setActive(index)}
          >
            {label}
          </Breadcrumb>
        ))}
      </Breadcrumbs>
      <span className="text-sm text-on-surface-variant">Current: {PATHS[active]}</span>
    </div>
  )
}`,
        },
        {
          title: 'Slot Styling & Disabled Item',
          code: `import { Breadcrumb, Breadcrumbs } from '@clencat/varlet-react'

export default function BreadcrumbsSlotsExample() {
  return (
    <Breadcrumbs
      separator=">"
      ariaLabel="Page path"
      classNames={{ list: 'gap-0' }}
    >
      <Breadcrumb href="#dashboard" classNames={{ content: 'font-medium' }}>
        Dashboard
      </Breadcrumb>
      <Breadcrumb disabled>Archived Project</Breadcrumb>
      <Breadcrumb current classNames={{ separator: 'text-primary' }}>
        Order #1024
      </Breadcrumb>
    </Breadcrumbs>
  )
}`,
        },
      ],
    },
  },
  link: {
    title: 'Link',
    zh: {
      summary:
        '语义化超链接组件，封装原生 `<a>`，提供 MD3 语义色、下划线模式、禁用态、安全外链属性与首尾图标插槽。',
      notes: [
        '`color` 默认 `primary`，可选 `default`/`primary`/`info`/`success`/`warning`/`danger`；`underline` 默认 `hover`，可选 `always`/`hover`/`none`。',
        '`external` 为 `true` 时自动设置 `target="_blank"` 与 `rel="noopener noreferrer"`；显式传入的 `target`/`rel` 优先。',
        '`disabled` 时移除 `href`、设置 `tabIndex={-1}`、`aria-disabled="true"` 与 `data-disabled`，并阻止 click 及其冒泡；`textColor` 在禁用时被忽略。',
        '`textSize` 数字会转换为 `px`；`startIcon`/`endIcon` 渲染在带 `aria-hidden="true"` 的包装元素中；`ref` 指向 `<a>`，其余 `AnchorHTMLAttributes` 透传。',
      ],
      examples: [
        {
          title: '颜色与下划线',
          code: `import { Link } from '@clencat/varlet-react'

export default function LinkVariantsExample() {
  return (
    <div className="flex flex-col items-start gap-3">
      <Link href="#docs">默认主色链接</Link>
      <Link href="#docs" color="info" underline="always">始终显示下划线</Link>
      <Link href="#docs" color="success" underline="none">不显示下划线</Link>
      <Link href="#docs" color="danger" textSize={18}>18px 危险操作链接</Link>
    </div>
  )
}`,
        },
        {
          title: '外链与图标',
          code: `import { Icon, Link } from '@clencat/varlet-react'

export default function ExternalLinkExample() {
  return (
    <div className="flex flex-col items-start gap-2">
      <Link
        href="https://example.com/docs"
        external
        startIcon={<Icon name="bookmark-outline" size={16} />}
      >
        在新标签页打开文档
      </Link>
      <Link
        href="https://example.com/download"
        external
        endIcon={<Icon name="arrow-right" size={16} />}
      >
        前往下载页
      </Link>
    </div>
  )
}`,
        },
        {
          title: '禁用与自定义颜色',
          code: `import { Link } from '@clencat/varlet-react'

export default function DisabledLinkExample() {
  return (
    <div className="flex flex-col items-start gap-2">
      <Link href="#account" textColor="var(--color-warning)">
        自定义文字颜色
      </Link>
      <Link href="#account" disabled>
        已禁用链接
      </Link>
      <Link disabled>无地址禁用链接</Link>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        'A semantic hyperlink component wrapping a native `<a>`, with MD3 semantic colors, underline modes, disabled state, safe external-link defaults, and leading/trailing icon slots.',
      notes: [
        '`color` defaults to `primary` and accepts `default`/`primary`/`info`/`success`/`warning`/`danger`. `underline` defaults to `hover` and accepts `always`/`hover`/`none`.',
        'When `external` is `true`, it defaults `target="_blank"` and `rel="noopener noreferrer"`. Explicit `target`/`rel` props take precedence.',
        'When `disabled`, it removes `href`, sets `tabIndex={-1}`, `aria-disabled="true"`, and `data-disabled`, and prevents click propagation. `textColor` is ignored while disabled.',
        'Numeric `textSize` converts to `px`. `startIcon`/`endIcon` render inside `aria-hidden="true"` wrappers. `ref` points to the `<a>`, and remaining `AnchorHTMLAttributes` are forwarded.',
      ],
      examples: [
        {
          title: 'Colors & Underlines',
          code: `import { Link } from '@clencat/varlet-react'

export default function LinkVariantsExample() {
  return (
    <div className="flex flex-col items-start gap-3">
      <Link href="#docs">Default primary link</Link>
      <Link href="#docs" color="info" underline="always">Always underlined</Link>
      <Link href="#docs" color="success" underline="none">No underline</Link>
      <Link href="#docs" color="danger" textSize={18}>18px danger link</Link>
    </div>
  )
}`,
        },
        {
          title: 'External Links & Icons',
          code: `import { Icon, Link } from '@clencat/varlet-react'

export default function ExternalLinkExample() {
  return (
    <div className="flex flex-col items-start gap-2">
      <Link
        href="https://example.com/docs"
        external
        startIcon={<Icon name="bookmark-outline" size={16} />}
      >
        Open docs in a new tab
      </Link>
      <Link
        href="https://example.com/download"
        external
        endIcon={<Icon name="arrow-right" size={16} />}
      >
        Go to download page
      </Link>
    </div>
  )
}`,
        },
        {
          title: 'Disabled & Custom Color',
          code: `import { Link } from '@clencat/varlet-react'

export default function DisabledLinkExample() {
  return (
    <div className="flex flex-col items-start gap-2">
      <Link href="#account" textColor="var(--color-warning)">
        Custom text color
      </Link>
      <Link href="#account" disabled>
        Disabled link
      </Link>
      <Link disabled>Disabled link without href</Link>
    </div>
  )
}`,
        },
      ],
    },
  },
  cell: {
    title: 'Cell',
    zh: {
      summary:
        '通用列表单元组件，支持前置 `icon`、标题/描述、右侧 `extra` 与自定义 `children`，内置边框偏移、MD3 ripple、`clickable` 与 `disabled` 交互状态。',
      notes: [
        '内容结构为 `icon` -> `content`（`title`、`children`、`description`）-> `extra`；值为 `undefined`/`null`/`false` 的图标、标题、描述或 extra 不渲染，`children` 位于 title 与 description 之间。',
        '`border` 默认 `false`，显示底部细线；`borderOffset` 数字转 px 并写入 `--var-cell-border-offset`；`ripple` 默认 `false`，`clickable` 默认 `false`。',
        '`disabled` 为 `true` 时禁用点击与 ripple，设置 `data-disabled` 与 `aria-disabled`，并阻止 `onClick` 执行；交互属性为 `data-border`、`data-clickable`（仅未禁用且 clickable 时）、`data-disabled`。',
        '`classNames` 支持 `root`/`icon`/`content`/`title`/`description`/`extra` 槽位；`ref` 指向根 `<div>`，其余 HTML 属性透传。',
      ],
      examples: [
        {
          title: '基础列表单元',
          code: `import { Cell, Icon } from '@clencat/varlet-react'

export default function BasicCellExample() {
  return (
    <div className="w-80 overflow-hidden rounded-shape-md bg-surface-container-low">
      <Cell
        title="账户安全"
        description="管理登录密码与双重验证"
        icon={<Icon name="lock" size={20} />}
        extra={<Icon name="arrow-right" size={16} />}
        border
      />
      <Cell
        title="消息通知"
        description="接收订单与活动提醒"
        icon={<Icon name="bell-outline" size={20} />}
        border
        borderOffset={52}
      />
    </div>
  )
}`,
        },
        {
          title: '可点击与波纹交互',
          code: `import { useState } from 'react'
import { Cell, Icon } from '@clencat/varlet-react'

export default function InteractiveCellExample() {
  const [count, setCount] = useState(0)

  return (
    <div className="flex w-80 flex-col gap-3">
      <Cell
        clickable
        ripple
        title="点击计数"
        description="带 ripple 的可交互单元"
        icon={<Icon name="palette" size={20} />}
        extra={<span className="text-sm text-primary">{count} 次</span>}
        className="rounded-shape-md bg-surface-container-low"
        onClick={() => setCount((value) => value + 1)}
      />
      <Cell
        disabled
        clickable
        title="不可用项"
        description="禁用时点击不会触发"
        onClick={() => setCount((value) => value + 1)}
        className="rounded-shape-md bg-surface-container-low"
      />
    </div>
  )
}`,
        },
        {
          title: '自定义 children 与插槽样式',
          code: `import { Cell, Chip } from '@clencat/varlet-react'

export default function CellSlotsExample() {
  return (
    <Cell
      title="订单状态"
      description="最近更新时间：10 分钟前"
      extra={<Chip size="small" color="success" variant="tonal">已完成</Chip>}
      border
      classNames={{
        title: 'text-base font-semibold',
        content: 'gap-1',
      }}
    >
      <div className="text-sm text-on-surface-variant">共 3 件商品</div>
    </Cell>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        'A general-purpose list cell with leading `icon`, title/description, trailing `extra`, and custom `children`, plus border offsets, MD3 ripple, and `clickable`/`disabled` interaction states.',
      notes: [
        'Layout order is `icon` -> `content` (`title`, `children`, `description`) -> `extra`. Icon, title, description, or extra values of `undefined`/`null`/`false` are omitted, and `children` renders between title and description.',
        '`border` defaults to `false` and draws a bottom hairline. Numeric `borderOffset` converts to px and writes `--var-cell-border-offset`. `ripple` defaults to `false`, and `clickable` defaults to `false`.',
        'When `disabled` is `true`, click and ripple are disabled, `data-disabled` and `aria-disabled` are set, and `onClick` is blocked. State attributes are `data-border`, `data-clickable` (only when clickable and not disabled), and `data-disabled`.',
        '`classNames` supports `root`/`icon`/`content`/`title`/`description`/`extra`. `ref` points to the root `<div>`, and remaining HTML attributes are forwarded.',
      ],
      examples: [
        {
          title: 'Basic List Cells',
          code: `import { Cell, Icon } from '@clencat/varlet-react'

export default function BasicCellExample() {
  return (
    <div className="w-80 overflow-hidden rounded-shape-md bg-surface-container-low">
      <Cell
        title="Account Security"
        description="Manage password and two-factor auth"
        icon={<Icon name="lock" size={20} />}
        extra={<Icon name="arrow-right" size={16} />}
        border
      />
      <Cell
        title="Notifications"
        description="Receive order and promotion alerts"
        icon={<Icon name="bell-outline" size={20} />}
        border
        borderOffset={52}
      />
    </div>
  )
}`,
        },
        {
          title: 'Clickable & Ripple',
          code: `import { useState } from 'react'
import { Cell, Icon } from '@clencat/varlet-react'

export default function InteractiveCellExample() {
  const [count, setCount] = useState(0)

  return (
    <div className="flex w-80 flex-col gap-3">
      <Cell
        clickable
        ripple
        title="Tap Counter"
        description="Interactive cell with ripple"
        icon={<Icon name="palette" size={20} />}
        extra={<span className="text-sm text-primary">{count} taps</span>}
        className="rounded-shape-md bg-surface-container-low"
        onClick={() => setCount((value) => value + 1)}
      />
      <Cell
        disabled
        clickable
        title="Disabled Cell"
        description="Clicks are ignored while disabled"
        onClick={() => setCount((value) => value + 1)}
        className="rounded-shape-md bg-surface-container-low"
      />
    </div>
  )
}`,
        },
        {
          title: 'Custom Children & Slot Styling',
          code: `import { Cell, Chip } from '@clencat/varlet-react'

export default function CellSlotsExample() {
  return (
    <Cell
      title="Order Status"
      description="Updated 10 minutes ago"
      extra={<Chip size="small" color="success" variant="tonal">Completed</Chip>}
      border
      classNames={{
        title: 'text-base font-semibold',
        content: 'gap-1',
      }}
    >
      <div className="text-sm text-on-surface-variant">3 items in total</div>
    </Cell>
  )
}`,
        },
      ],
    },
  },
  icon: {
    title: 'Icon',
    zh: {
      summary:
        '封装 `@varlet/icons` 字体图标与图片图标：字体图标名渲染 `<i>`，URL 自动渲染 `<img>`，支持尺寸、颜色、命名空间与名称切换过渡。',
      notes: [
        '使用 `@varlet/icons` 字体图标名时必须引入 `@clencat/varlet-react/icons.css`（内部引入 `@varlet/icons/dist/css/varlet-icons.css`）；当 `name` 是 URL 时渲染 `<img>`，不依赖 `icons.css`，并应用默认 `size-5` 与 `object-cover` 样式。',
        '字体图标输出 `${namespace}`、`${namespace}--set`、`${namespace}-${name}` 类，`namespace` 默认 `"var-icon"`；`<i>` 默认 `aria-hidden="true"`，传入 `aria-label` 时移除该属性。',
        '`size` 数字转 px 并设置 `fontSize`（图片图标同时设置宽高）；`color` 设置内联颜色（主要面向字体图标）；`alt` 仅用于图片图标，默认空字符串。',
        '`transition` 默认 `0` 即即时切换；传正数（毫秒）启用 shrink-swap 过渡，默认动画类为 `var-icon-shrinking`，可用 `animationClassName` 覆盖。',
        '`ref` 指向渲染出的 `<i>` 或 `<img>`；其余 HTML 属性透传，可结合 `role`/`tabIndex`/`onClick` 实现可点击图标。',
      ],
      examples: [
        {
          title: '字体图标、尺寸与颜色',
          code: `import { Icon } from '@clencat/varlet-react'

export default function FontIconExample() {
  return (
    <div className="flex items-center gap-4">
      <Icon name="home" />
      <Icon name="heart" size={26} />
      <Icon name="checkbox-marked-circle" size={28} color="var(--color-primary)" />
      <Icon name="warning" size="2rem" color="var(--color-warning)" />
    </div>
  )
}`,
        },
        {
          title: 'URL 图片图标',
          code: `import { Icon } from '@clencat/varlet-react'

export default function ImageIconExample() {
  return (
    <div className="flex items-center gap-4">
      <Icon name="/logo.svg" size={36} alt="品牌图标" className="rounded-xl" />
      <Icon
        name="https://example.com/avatar.png"
        size={52}
        alt="示例头像"
        className="rounded-full"
      />
    </div>
  )
}`,
        },
        {
          title: '名称切换过渡',
          code: `import { useState } from 'react'
import { Button, Icon } from '@clencat/varlet-react'

export default function IconTransitionExample() {
  const [liked, setLiked] = useState(false)

  return (
    <div className="flex items-center gap-3">
      <Icon
        name={liked ? 'heart' : 'heart-outline'}
        size={28}
        color={liked ? 'var(--color-danger)' : undefined}
        transition={200}
      />
      <Button variant="tonal" color="primary" onClick={() => setLiked((value) => !value)}>
        {liked ? '取消收藏' : '收藏'}
      </Button>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        'Wraps `@varlet/icons` font icons and image icons: font names render an `<i>` and URLs render an `<img>` automatically, with size, color, namespace, and name-switch transition support.',
      notes: [
        'Font icon names from `@varlet/icons` require `@clencat/varlet-react/icons.css` (which imports `@varlet/icons/dist/css/varlet-icons.css`). When `name` is a URL it renders an `<img>` without needing `icons.css`, applying default `size-5` and `object-cover` classes.',
        'Font icons receive `${namespace}`, `${namespace}--set`, and `${namespace}-${name}` classes, with `namespace` defaulting to `"var-icon"`. The `<i>` defaults to `aria-hidden="true"` and drops it when `aria-label` is provided.',
        'Numeric `size` converts to px and sets `fontSize` (image icons also get width and height). `color` sets inline color (primarily for font icons). `alt` is used only for image icons and defaults to an empty string.',
        '`transition` defaults to `0` for instant switching. A positive millisecond value enables the shrink-swap transition with the default `var-icon-shrinking` animation class, overridable via `animationClassName`.',
        '`ref` points to the rendered `<i>` or `<img>`. Remaining HTML attributes are forwarded, so `role`/`tabIndex`/`onClick` can be used for interactive icons.',
      ],
      examples: [
        {
          title: 'Font Icons, Sizes & Colors',
          code: `import { Icon } from '@clencat/varlet-react'

export default function FontIconExample() {
  return (
    <div className="flex items-center gap-4">
      <Icon name="home" />
      <Icon name="heart" size={26} />
      <Icon name="checkbox-marked-circle" size={28} color="var(--color-primary)" />
      <Icon name="warning" size="2rem" color="var(--color-warning)" />
    </div>
  )
}`,
        },
        {
          title: 'URL Image Icons',
          code: `import { Icon } from '@clencat/varlet-react'

export default function ImageIconExample() {
  return (
    <div className="flex items-center gap-4">
      <Icon name="/logo.svg" size={36} alt="Brand logo" className="rounded-xl" />
      <Icon
        name="https://example.com/avatar.png"
        size={52}
        alt="Sample avatar"
        className="rounded-full"
      />
    </div>
  )
}`,
        },
        {
          title: 'Name Transition',
          code: `import { useState } from 'react'
import { Button, Icon } from '@clencat/varlet-react'

export default function IconTransitionExample() {
  const [liked, setLiked] = useState(false)

  return (
    <div className="flex items-center gap-3">
      <Icon
        name={liked ? 'heart' : 'heart-outline'}
        size={28}
        color={liked ? 'var(--color-danger)' : undefined}
        transition={200}
      />
      <Button variant="tonal" color="primary" onClick={() => setLiked((value) => !value)}>
        {liked ? 'Remove Favorite' : 'Favorite'}
      </Button>
    </div>
  )
}`,
        },
      ],
    },
  },
  image: {
    title: 'Image',
    zh: {
      summary:
        '图片组件，在原生 `<img>` 外包裹容器，支持尺寸/圆角/`object-fit` 定位、懒加载、ripple、加载占位与失败回退插槽。',
      notes: [
        '根元素是 `<div>`，`ref` 指向内部 `<img>`；`className` 作用于根容器，`classNames.root`/`classNames.img` 分别定制槽位。',
        '默认 `fit="fill"`、`position="50% 50%"`、`block=true`、`lazy=false`、`ripple=false`、`alt=""`；`width`/`height`/`radius` 数字转为 px 应用于根容器。',
        '`lazy` 同时设置原生 `loading="lazy"` 并通过 `useInView`（IntersectionObserver）延迟渲染图片；未进入视口或尚未加载完成时显示 `loadingSlot`，加载后图片淡入。',
        '`errorSlot` 仅在 `src` 加载失败或 `src` 为空时显示并隐藏 `<img>`；切换 `src` 会重置错误状态重新尝试；`onLoad`/`onError` 转发原生事件。',
        '根容器带 `data-loading` 与 `data-error` 状态；`ripple` 在根容器上启用 MD3 水波纹。',
      ],
      examples: [
        {
          title: '尺寸、圆角与裁剪',
          code: `import { Image } from '@clencat/varlet-react'

export default function BasicImageExample() {
  return (
    <div className="flex flex-wrap items-start gap-4">
      <Image
        src="https://picsum.photos/seed/varlet-a/320/200"
        alt="山景缩略图"
        width={320}
        height={200}
        radius={12}
        fit="cover"
      />
      <Image
        src="https://picsum.photos/seed/varlet-b/160/160"
        alt="方形封面"
        width={160}
        height={160}
        radius={16}
        fit="contain"
        position="center"
        className="bg-surface-container-low"
      />
    </div>
  )
}`,
        },
        {
          title: '加载占位与失败回退',
          code: `import { Icon, Image, Loading } from '@clencat/varlet-react'

export default function ImageSlotsExample() {
  return (
    <div className="flex flex-wrap gap-4">
      <Image
        src="https://picsum.photos/seed/varlet-slow/240/160"
        alt="带加载占位"
        width={240}
        height={160}
        radius={12}
        loadingSlot={<Loading size="small" description="图片加载中" />}
      />
      <Image
        src="https://example.invalid/missing.png"
        alt="加载失败的图片"
        width={240}
        height={160}
        radius={12}
        errorSlot={
          <div className="flex flex-col items-center gap-1 text-on-surface-variant">
            <Icon name="alert-circle-outline" size={24} />
            <span className="text-xs">图片加载失败</span>
          </div>
        }
      />
    </div>
  )
}`,
        },
        {
          title: '懒加载与波纹',
          code: `import { Image } from '@clencat/varlet-react'

export default function LazyRippleImageExample() {
  return (
    <div className="flex flex-col gap-3">
      <Image
        src="https://picsum.photos/seed/varlet-lazy/600/320"
        alt="懒加载图片"
        width="100%"
        height={200}
        radius={16}
        lazy
        ripple
        fit="cover"
        classNames={{ root: 'overflow-hidden bg-surface-container-low' }}
      />
      <span className="text-xs text-on-surface-variant">
        滚动到视口附近后才开始加载
      </span>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        'A wrapped native `<img>` with container sizing/radius, `object-fit` positioning, lazy viewport loading, ripple, and dedicated loading/error fallback slots.',
      notes: [
        'The root is a `<div>` and `ref` points to the inner `<img>`. `className` applies to the root container, while `classNames.root`/`classNames.img` style each slot.',
        'Defaults are `fit="fill"`, `position="50% 50%"`, `block=true`, `lazy=false`, `ripple=false`, and `alt=""`. Numeric `width`/`height`/`radius` convert to px on the root container.',
        '`lazy` sets native `loading="lazy"` and defers rendering through `useInView` (IntersectionObserver). `loadingSlot` covers the image before it loads or enters the viewport, then the image fades in.',
        '`errorSlot` appears only when `src` is empty or fails to load, removing the `<img>` while shown. Changing `src` resets the error state and retries loading. `onLoad`/`onError` forward native events.',
        'The root exposes `data-loading` and `data-error`. `ripple` enables the MD3 ripple on the root container.',
      ],
      examples: [
        {
          title: 'Sizing, Radius & Fit',
          code: `import { Image } from '@clencat/varlet-react'

export default function BasicImageExample() {
  return (
    <div className="flex flex-wrap items-start gap-4">
      <Image
        src="https://picsum.photos/seed/varlet-a/320/200"
        alt="Landscape thumbnail"
        width={320}
        height={200}
        radius={12}
        fit="cover"
      />
      <Image
        src="https://picsum.photos/seed/varlet-b/160/160"
        alt="Square cover"
        width={160}
        height={160}
        radius={16}
        fit="contain"
        position="center"
        className="bg-surface-container-low"
      />
    </div>
  )
}`,
        },
        {
          title: 'Loading & Error Slots',
          code: `import { Icon, Image, Loading } from '@clencat/varlet-react'

export default function ImageSlotsExample() {
  return (
    <div className="flex flex-wrap gap-4">
      <Image
        src="https://picsum.photos/seed/varlet-slow/240/160"
        alt="With loading placeholder"
        width={240}
        height={160}
        radius={12}
        loadingSlot={<Loading size="small" description="Loading image" />}
      />
      <Image
        src="https://example.invalid/missing.png"
        alt="Broken image"
        width={240}
        height={160}
        radius={12}
        errorSlot={
          <div className="flex flex-col items-center gap-1 text-on-surface-variant">
            <Icon name="alert-circle-outline" size={24} />
            <span className="text-xs">Image failed to load</span>
          </div>
        }
      />
    </div>
  )
}`,
        },
        {
          title: 'Lazy Loading & Ripple',
          code: `import { Image } from '@clencat/varlet-react'

export default function LazyRippleImageExample() {
  return (
    <div className="flex flex-col gap-3">
      <Image
        src="https://picsum.photos/seed/varlet-lazy/600/320"
        alt="Lazy loaded image"
        width="100%"
        height={200}
        radius={16}
        lazy
        ripple
        fit="cover"
        classNames={{ root: 'overflow-hidden bg-surface-container-low' }}
      />
      <span className="text-xs text-on-surface-variant">
        Image loading starts when it approaches the viewport
      </span>
    </div>
  )
}`,
        },
      ],
    },
  },
  avatar: {
    title: 'Avatar',
    zh: {
      summary:
        '头像组件与 `AvatarGroup` 组合：支持图片、文字/图标回退、预设或数值尺寸、懒加载、边框与悬停放大；组上下文级联尺寸并支持层叠与 `+N` 溢出。',
      notes: [
        '回退优先级：`children` > `fallback` > `alt` 首字母大写 > 默认用户 SVG；图片加载失败或 `src` 为空时显示回退，切换 `src` 会重新尝试加载；`onLoad`/`onError` 转发原生事件。',
        '`size` 支持预设 `mini`(28px)/`small`(36px)/`normal`(48px)/`large`(64px) 或数字(px)，默认 `normal`；在 `AvatarGroup` 内省略时继承组 `size`。`round` 默认 `true`，`fit` 默认 `cover`，`bordered`/`hoverable` 默认 `false`。',
        '传入 `borderColor` 会自动启用边框；`color` 设置文字/回退头像背景色；文字内容使用 ResizeObserver 自动缩放以适配容器。',
        '`lazy` 使用 IntersectionObserver（仅触发一次）延迟加载图片，根元素带 `data-lazy`；`ref` 指向头像根 `<div>`。',
        '`AvatarGroup`：`offset` 默认 `-10`（数字转 px），`vertical` 默认 `false`，`max` 超出时截断并追加 `+N` 溢出头像；`ref` 指向组根 `<div>`。',
      ],
      examples: [
        {
          title: '基础头像与预设尺寸',
          code: `import { Avatar } from '@clencat/varlet-react'

export default function BasicAvatarExample() {
  return (
    <div className="flex items-center gap-4">
      <Avatar
        src="https://i.pravatar.cc/96?img=12"
        alt="李明"
        size="mini"
      />
      <Avatar
        src="https://i.pravatar.cc/96?img=32"
        alt="王芳"
        size="small"
        bordered
      />
      <Avatar
        src="https://i.pravatar.cc/96?img=45"
        alt="张伟"
        size="large"
        bordered
        borderColor="var(--color-primary)"
        hoverable
      />
      <Avatar size={56} round={false} color="var(--color-primary)">
        团队
      </Avatar>
    </div>
  )
}`,
        },
        {
          title: '文字回退与错误重试',
          code: `import { Avatar, Icon } from '@clencat/varlet-react'

export default function AvatarFallbackExample() {
  return (
    <div className="flex items-center gap-4">
      <Avatar alt="alice" />
      <Avatar fallback={<Icon name="account-circle" size={28} />} />
      <Avatar src="https://example.invalid/avatar.png" alt="Bob" fallback="B" />
      <Avatar size="large" color="var(--color-success)">
        前端
      </Avatar>
    </div>
  )
}`,
        },
        {
          title: '头像组与溢出计数',
          code: `import { Avatar, AvatarGroup } from '@clencat/varlet-react'

const MEMBERS = [
  'https://i.pravatar.cc/96?img=1',
  'https://i.pravatar.cc/96?img=2',
  'https://i.pravatar.cc/96?img=3',
  'https://i.pravatar.cc/96?img=4',
  'https://i.pravatar.cc/96?img=5',
]

export default function AvatarGroupExample() {
  return (
    <div className="flex flex-col gap-4">
      <AvatarGroup size="small" max={3} offset={-8}>
        {MEMBERS.map((src, index) => (
          <Avatar key={src} src={src} alt={'成员 ' + (index + 1)} />
        ))}
      </AvatarGroup>
      <AvatarGroup size="mini" vertical offset={-6}>
        <Avatar src={MEMBERS[0]} alt="成员 A" />
        <Avatar src={MEMBERS[1]} alt="成员 B" />
        <Avatar src={MEMBERS[2]} alt="成员 C" />
      </AvatarGroup>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        'Avatar plus `AvatarGroup`: supports images, text/icon fallbacks, preset or numeric sizes, lazy loading, borders, and hover scale. Group context cascades size with overlap and `+N` overflow.',
      notes: [
        'Fallback order is `children` > `fallback` > uppercased first letter of `alt` > default user SVG. Failed or missing `src` shows the fallback, and changing `src` retries loading. `onLoad`/`onError` forward native events.',
        '`size` accepts presets `mini` (28px)/`small` (36px)/`normal` (48px)/`large` (64px) or a number in px, defaulting to `normal`. Inside `AvatarGroup`, an omitted size inherits the group size. `round` defaults to `true`, `fit` to `cover`, and `bordered`/`hoverable` to `false`.',
        'Providing `borderColor` automatically enables the border. `color` sets the background for text/fallback avatars. Text content is auto-scaled with a ResizeObserver to fit the container.',
        '`lazy` defers image loading with an IntersectionObserver that fires once, and adds `data-lazy` to the root. `ref` points to the avatar root `<div>`.',
        '`AvatarGroup`: `offset` defaults to `-10` (numeric values convert to px), `vertical` defaults to `false`, and `max` truncates extra avatars into a `+N` overflow avatar. `ref` points to the group root `<div>`.',
      ],
      examples: [
        {
          title: 'Basic Avatars & Preset Sizes',
          code: `import { Avatar } from '@clencat/varlet-react'

export default function BasicAvatarExample() {
  return (
    <div className="flex items-center gap-4">
      <Avatar
        src="https://i.pravatar.cc/96?img=12"
        alt="Alex"
        size="mini"
      />
      <Avatar
        src="https://i.pravatar.cc/96?img=32"
        alt="Taylor"
        size="small"
        bordered
      />
      <Avatar
        src="https://i.pravatar.cc/96?img=45"
        alt="Jordan"
        size="large"
        bordered
        borderColor="var(--color-primary)"
        hoverable
      />
      <Avatar size={56} round={false} color="var(--color-primary)">
        Team
      </Avatar>
    </div>
  )
}`,
        },
        {
          title: 'Text Fallbacks & Error Recovery',
          code: `import { Avatar, Icon } from '@clencat/varlet-react'

export default function AvatarFallbackExample() {
  return (
    <div className="flex items-center gap-4">
      <Avatar alt="alice" />
      <Avatar fallback={<Icon name="account-circle" size={28} />} />
      <Avatar src="https://example.invalid/avatar.png" alt="Bob" fallback="B" />
      <Avatar size="large" color="var(--color-success)">
        UI
      </Avatar>
    </div>
  )
}`,
        },
        {
          title: 'Avatar Group & Overflow Count',
          code: `import { Avatar, AvatarGroup } from '@clencat/varlet-react'

const MEMBERS = [
  'https://i.pravatar.cc/96?img=1',
  'https://i.pravatar.cc/96?img=2',
  'https://i.pravatar.cc/96?img=3',
  'https://i.pravatar.cc/96?img=4',
  'https://i.pravatar.cc/96?img=5',
]

export default function AvatarGroupExample() {
  return (
    <div className="flex flex-col gap-4">
      <AvatarGroup size="small" max={3} offset={-8}>
        {MEMBERS.map((src, index) => (
          <Avatar key={src} src={src} alt={'Member ' + (index + 1)} />
        ))}
      </AvatarGroup>
      <AvatarGroup size="mini" vertical offset={-6}>
        <Avatar src={MEMBERS[0]} alt="Member A" />
        <Avatar src={MEMBERS[1]} alt="Member B" />
        <Avatar src={MEMBERS[2]} alt="Member C" />
      </AvatarGroup>
    </div>
  )
}`,
        },
      ],
    },
  },
  loading: {
    title: 'Loading',
    zh: {
      summary:
        '加载指示器组件，支持 6 种动画类型、尺寸/半径/语义色与描述文字，也可包裹子内容并在 `loading` 为 true 时叠加半透明遮罩。',
      notes: [
        '`type` 可选 `circle`/`wave`/`dots`/`cube`/`rect`/`disappear`（默认 `circle`）；`size` 可选 `mini`/`small`/`normal`/`large`（默认 `normal`）；`radius` 仅对 `circle` 生效，直径等于 `radius * 2` 并优先于 `size`。',
        '`color` 默认 `primary`，可选语义色 `default`/`primary`/`info`/`success`/`warning`/`danger`，或任意 CSS 颜色字符串（自定义字符串以内联 `color` 应用）。',
        '无 `children` 时渲染独立指示器，带 `role="status"` 与 `aria-live="polite"`；有 `children` 时渲染包裹容器，仅当 `loading` 为 true 才显示遮罩、指示器与 `aria-busy`。',
        '`description` 显示在指示器下方；`classNames` 支持 `root`/`indicator`/`description`/`overlay` 槽位；`ref` 指向根容器。',
      ],
      examples: [
        {
          title: '动画类型与尺寸',
          code: `import { Loading } from '@clencat/varlet-react'

export default function LoadingTypesExample() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Loading type="circle" size="small" />
      <Loading type="wave" size="small" />
      <Loading type="dots" size="small" />
      <Loading type="cube" size="small" />
      <Loading type="rect" size="small" />
      <Loading type="disappear" size="small" />
      <Loading type="circle" size="large" description="正在加载" />
    </div>
  )
}`,
        },
        {
          title: '自定义半径与颜色',
          code: `import { Loading } from '@clencat/varlet-react'

export default function CustomLoadingExample() {
  return (
    <div className="flex items-center gap-6">
      <Loading type="circle" radius={18} color="var(--color-info)" description="同步数据" />
      <Loading type="wave" size="large" color="success" description="提交成功" />
      <Loading type="dots" color="danger" description="连接失败" />
    </div>
  )
}`,
        },
        {
          title: '包裹内容加载遮罩',
          code: `import { useState } from 'react'
import { Button, Loading } from '@clencat/varlet-react'

export default function LoadingOverlayExample() {
  const [loading, setLoading] = useState(false)

  function refresh() {
    setLoading(true)
    window.setTimeout(() => setLoading(false), 1500)
  }

  return (
    <div className="flex w-80 flex-col gap-3">
      <Loading loading={loading} description="刷新中">
        <div className="rounded-shape-md bg-surface-container-low p-4">
          <h3 className="text-base font-medium text-on-surface">本月概览</h3>
          <p className="text-sm text-on-surface-variant">活跃用户 1,280 · 订单 356</p>
        </div>
      </Loading>
      <Button color="primary" onClick={refresh}>
        刷新数据
      </Button>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        'A loading indicator with six animation types, size/radius/semantic colors, and description text. It can also wrap content and show a translucent overlay while `loading` is true.',
      notes: [
        '`type` accepts `circle`/`wave`/`dots`/`cube`/`rect`/`disappear` (default `circle`). `size` accepts `mini`/`small`/`normal`/`large` (default `normal`). `radius` applies only to `circle`, setting diameter to `radius * 2` and taking precedence over `size`.',
        '`color` defaults to `primary` and accepts semantic values `default`/`primary`/`info`/`success`/`warning`/`danger` or any CSS color string (custom colors apply through inline `color`).',
        'Without `children` it renders a standalone indicator with `role="status"` and `aria-live="polite"`. With `children` it renders a wrapper and shows the overlay, indicator, and `aria-busy` only while `loading` is true.',
        '`description` renders below the indicator. `classNames` supports `root`/`indicator`/`description`/`overlay` slots. `ref` points to the root container.',
      ],
      examples: [
        {
          title: 'Types & Sizes',
          code: `import { Loading } from '@clencat/varlet-react'

export default function LoadingTypesExample() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Loading type="circle" size="small" />
      <Loading type="wave" size="small" />
      <Loading type="dots" size="small" />
      <Loading type="cube" size="small" />
      <Loading type="rect" size="small" />
      <Loading type="disappear" size="small" />
      <Loading type="circle" size="large" description="Loading" />
    </div>
  )
}`,
        },
        {
          title: 'Custom Radius & Colors',
          code: `import { Loading } from '@clencat/varlet-react'

export default function CustomLoadingExample() {
  return (
    <div className="flex items-center gap-6">
      <Loading type="circle" radius={18} color="var(--color-info)" description="Syncing" />
      <Loading type="wave" size="large" color="success" description="Submitted" />
      <Loading type="dots" color="danger" description="Connection failed" />
    </div>
  )
}`,
        },
        {
          title: 'Overlay Over Content',
          code: `import { useState } from 'react'
import { Button, Loading } from '@clencat/varlet-react'

export default function LoadingOverlayExample() {
  const [loading, setLoading] = useState(false)

  function refresh() {
    setLoading(true)
    window.setTimeout(() => setLoading(false), 1500)
  }

  return (
    <div className="flex w-80 flex-col gap-3">
      <Loading loading={loading} description="Refreshing">
        <div className="rounded-shape-md bg-surface-container-low p-4">
          <h3 className="text-base font-medium text-on-surface">Monthly Overview</h3>
          <p className="text-sm text-on-surface-variant">1,280 active users · 356 orders</p>
        </div>
      </Loading>
      <Button color="primary" onClick={refresh}>
        Refresh Data
      </Button>
    </div>
  )
}`,
        },
      ],
    },
  },
  chip: {
    title: 'Chip',
    zh: {
      summary:
        'MD3 标签组件，支持 `filled`/`tonal`/`outlined` 变体、六色语义色、四档尺寸、图标插槽、可关闭按钮、elevation 与可选 ripple/点击交互。',
      notes: [
        '`variant` 可选 `filled`/`tonal`/`outlined`（默认 `filled`）；`color` 可选 `default`/`primary`/`info`/`success`/`warning`/`danger`（默认 `default`）；`size` 可选 `mini`/`small`/`normal`/`large`（默认 `normal`）；`round` 默认 `true`，`block` 默认 `false`。',
        '`closable` 渲染内联 SVG 移除按钮（`aria-label="Remove"`），点击时 `stopPropagation` 并调用 `onClose(event)`，不会触发根 `onClick`；`disabled` 时关闭按钮与根点击都被阻止。',
        '传入 `onClick` 或 `ripple` 会自动启用交互样式与 ripple（`disabled` 时禁用）；`elevation` 默认 `false`，`true` 映射 1 级阴影；`textColor` 设置内联文字颜色。',
        '`startIcon`/`endIcon` 位于标签两侧（`endIcon` 在关闭按钮之前）；根元素为 `<span>`，输出 `data-disabled` 与 `aria-disabled`；`ref` 指向该 span。',
      ],
      examples: [
        {
          title: '变体与颜色',
          code: `import { Chip } from '@clencat/varlet-react'

export default function ChipVariantsExample() {
  return (
    <div className="flex flex-wrap gap-2">
      <Chip variant="filled" color="primary">已选中</Chip>
      <Chip variant="tonal" color="info">进行中</Chip>
      <Chip variant="outlined" color="success">已完成</Chip>
      <Chip variant="tonal" color="warning" elevation>待审核</Chip>
      <Chip variant="filled" color="danger" disabled>已关闭</Chip>
      <Chip size="small" variant="outlined">小尺寸</Chip>
    </div>
  )
}`,
        },
        {
          title: '可关闭标签列表',
          code: `import { useState } from 'react'
import { Chip } from '@clencat/varlet-react'

const INITIAL_TAGS = ['设计', '前端', '无障碍', '动效']

export default function ClosableChipsExample() {
  const [tags, setTags] = useState(INITIAL_TAGS)

  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <Chip
          key={tag}
          variant="tonal"
          color="primary"
          closable
          onClose={() => setTags((items) => items.filter((item) => item !== tag))}
        >
          {tag}
        </Chip>
      ))}
    </div>
  )
}`,
        },
        {
          title: '图标、点击与块级标签',
          code: `import { Chip, Icon } from '@clencat/varlet-react'

export default function ChipIconsExample() {
  return (
    <div className="flex w-64 flex-col gap-3">
      <Chip
        color="success"
        variant="tonal"
        startIcon={<Icon name="check" size={16} />}
        onClick={() => console.log('confirmed')}
      >
        确认订单
      </Chip>
      <Chip
        color="info"
        variant="outlined"
        endIcon={<Icon name="arrow-right" size={16} />}
        closable
        onClose={() => console.log('closed')}
      >
        查看物流
      </Chip>
      <Chip block color="warning" variant="filled" textColor="#1f1f1f">
        块级警告标签
      </Chip>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        'An MD3 chip with `filled`/`tonal`/`outlined` variants, six semantic colors, four sizes, icon slots, a close button, elevation, and optional ripple/click interaction.',
      notes: [
        '`variant` accepts `filled`/`tonal`/`outlined` (default `filled`), `color` accepts `default`/`primary`/`info`/`success`/`warning`/`danger` (default `default`), and `size` accepts `mini`/`small`/`normal`/`large` (default `normal`). `round` defaults to `true` and `block` to `false`.',
        '`closable` renders an inline SVG remove button (`aria-label="Remove"`). Clicking it calls `stopPropagation` and `onClose(event)` without triggering the root `onClick`. While `disabled`, both the close button and root click are blocked.',
        'Providing `onClick` or `ripple` enables interactive styling and ripple automatically (disabled when `disabled` is true). `elevation` defaults to `false`, where `true` maps to level 1. `textColor` sets inline text color.',
        '`startIcon`/`endIcon` sit around the label (`endIcon` before the close button). The root is a `<span>` with `data-disabled` and `aria-disabled`. `ref` points to that span.',
      ],
      examples: [
        {
          title: 'Variants & Colors',
          code: `import { Chip } from '@clencat/varlet-react'

export default function ChipVariantsExample() {
  return (
    <div className="flex flex-wrap gap-2">
      <Chip variant="filled" color="primary">Selected</Chip>
      <Chip variant="tonal" color="info">In Progress</Chip>
      <Chip variant="outlined" color="success">Completed</Chip>
      <Chip variant="tonal" color="warning" elevation>Pending</Chip>
      <Chip variant="filled" color="danger" disabled>Closed</Chip>
      <Chip size="small" variant="outlined">Small</Chip>
    </div>
  )
}`,
        },
        {
          title: 'Closable Tag List',
          code: `import { useState } from 'react'
import { Chip } from '@clencat/varlet-react'

const INITIAL_TAGS = ['Design', 'Frontend', 'A11y', 'Motion']

export default function ClosableChipsExample() {
  const [tags, setTags] = useState(INITIAL_TAGS)

  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <Chip
          key={tag}
          variant="tonal"
          color="primary"
          closable
          onClose={() => setTags((items) => items.filter((item) => item !== tag))}
        >
          {tag}
        </Chip>
      ))}
    </div>
  )
}`,
        },
        {
          title: 'Icons, Click & Block Chip',
          code: `import { Chip, Icon } from '@clencat/varlet-react'

export default function ChipIconsExample() {
  return (
    <div className="flex w-64 flex-col gap-3">
      <Chip
        color="success"
        variant="tonal"
        startIcon={<Icon name="check" size={16} />}
        onClick={() => console.log('confirmed')}
      >
        Confirm Order
      </Chip>
      <Chip
        color="info"
        variant="outlined"
        endIcon={<Icon name="arrow-right" size={16} />}
        closable
        onClose={() => console.log('closed')}
      >
        Track Shipment
      </Chip>
      <Chip block color="warning" variant="filled" textColor="#1f1f1f">
        Block Warning Chip
      </Chip>
    </div>
  )
}`,
        },
      ],
    },
  },
  badge: {
    title: 'Badge',
    zh: {
      summary:
        '徽标组件，可独立渲染或包裹目标元素定位到四角，支持数字封顶 `+`、状态点、图标、隐藏指示器与自定义偏移。',
      notes: [
        '`value` 为数字且大于 `maxValue`（默认 `99`）时显示 `${maxValue}+`；字符串原样显示。`dot` 默认 `false` 显示小圆点；`icon` 仅在非 dot 且 value 为空时显示。',
        '传入 `children` 时按 `position`（默认 `right-top`，可选 `right-top`/`right-bottom`/`left-top`/`left-bottom`）绝对定位到目标角标；不传 `children` 时内联独立渲染；`hidden` 仅隐藏指示器而保留 children。',
        '`color` 默认 `danger`，可选 `default`/`primary`/`info`/`success`/`warning`/`danger`；`offsetX`/`offsetY` 数字转 px，定位模式通过 CSS 变量 `--badge-offset-x`/`--badge-offset-y` 调整，独立模式通过 translate 调整。',
        '根元素带 `data-hidden`；指示器带 `data-dot`/`data-icon`/`data-position`；`classNames.root`/`classNames.content` 定制槽位；`ref` 指向根 `<div>`。',
      ],
      examples: [
        {
          title: '基础数值、封顶与状态点',
          code: `import { Badge } from '@clencat/varlet-react'

export default function BadgeValuesExample() {
  return (
    <div className="flex items-center gap-5">
      <Badge value={8} />
      <Badge value={188} maxValue={99} />
      <Badge value="NEW" color="primary" />
      <Badge dot color="success" />
      <Badge value={0} color="warning" />
    </div>
  )
}`,
        },
        {
          title: '包裹元素与角标定位',
          code: `import { Badge, Button, Chip, Icon } from '@clencat/varlet-react'

export default function BadgePositionExample() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Badge value={12}>
        <Button variant="outlined" color="primary">消息</Button>
      </Badge>
      <Badge value="99+" position="right-bottom" offsetX={4} offsetY={4}>
        <Chip variant="tonal" color="primary">收件箱</Chip>
      </Badge>
      <Badge
        icon={<Icon name="check" size={10} />}
        color="success"
        position="left-top"
      >
        <Button variant="tonal" color="success">已同步</Button>
      </Badge>
    </div>
  )
}`,
        },
        {
          title: '隐藏、彩色与样式槽位',
          code: `import { Badge, Button, Icon } from '@clencat/varlet-react'

export default function BadgeCustomExample() {
  return (
    <div className="flex items-center gap-6">
      <Badge value={5} hidden>
        <Button variant="outlined">隐藏徽标</Button>
      </Badge>
      <Badge
        value={3}
        color="info"
        position="left-bottom"
        classNames={{ content: 'ring-2 ring-surface' }}
      >
        <Button variant="tonal" color="info">
          <Icon name="bell" size={16} />
        </Button>
      </Badge>
      <Badge value="热卖" color="danger" />
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        'A badge that renders standalone or wraps a target element at one of four corners, with numeric `+` capping, status dots, icons, hidden state, and custom offsets.',
      notes: [
        'When `value` is a number greater than `maxValue` (default `99`), it displays `${maxValue}+`. Strings render as-is. `dot` defaults to `false` and renders a compact dot. `icon` renders only when not a dot and `value` is empty.',
        'With `children`, the badge is absolutely positioned at `position` (default `right-top`, accepting `right-top`/`right-bottom`/`left-top`/`left-bottom`). Without `children` it renders inline standalone. `hidden` hides only the indicator while keeping children visible.',
        '`color` defaults to `danger` and accepts `default`/`primary`/`info`/`success`/`warning`/`danger`. Numeric `offsetX`/`offsetY` convert to px: positioned badges adjust CSS variables `--badge-offset-x`/`--badge-offset-y`, standalone badges use translate.',
        'The root exposes `data-hidden`, and the indicator exposes `data-dot`/`data-icon`/`data-position`. `classNames.root`/`classNames.content` customize slots. `ref` points to the root `<div>`.',
      ],
      examples: [
        {
          title: 'Values, Capping & Dots',
          code: `import { Badge } from '@clencat/varlet-react'

export default function BadgeValuesExample() {
  return (
    <div className="flex items-center gap-5">
      <Badge value={8} />
      <Badge value={188} maxValue={99} />
      <Badge value="NEW" color="primary" />
      <Badge dot color="success" />
      <Badge value={0} color="warning" />
    </div>
  )
}`,
        },
        {
          title: 'Wrapping Targets & Positions',
          code: `import { Badge, Button, Chip, Icon } from '@clencat/varlet-react'

export default function BadgePositionExample() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Badge value={12}>
        <Button variant="outlined" color="primary">Messages</Button>
      </Badge>
      <Badge value="99+" position="right-bottom" offsetX={4} offsetY={4}>
        <Chip variant="tonal" color="primary">Inbox</Chip>
      </Badge>
      <Badge
        icon={<Icon name="check" size={10} />}
        color="success"
        position="left-top"
      >
        <Button variant="tonal" color="success">Synced</Button>
      </Badge>
    </div>
  )
}`,
        },
        {
          title: 'Hidden, Colors & Slot Styling',
          code: `import { Badge, Button, Icon } from '@clencat/varlet-react'

export default function BadgeCustomExample() {
  return (
    <div className="flex items-center gap-6">
      <Badge value={5} hidden>
        <Button variant="outlined">Hidden Badge</Button>
      </Badge>
      <Badge
        value={3}
        color="info"
        position="left-bottom"
        classNames={{ content: 'ring-2 ring-surface' }}
      >
        <Button variant="tonal" color="info">
          <Icon name="bell" size={16} />
        </Button>
      </Badge>
      <Badge value="HOT" color="danger" />
    </div>
  )
}`,
        },
      ],
    },
  },
  ellipsis: {
    title: 'Ellipsis',
    zh: {
      summary:
        '单行/多行文本省略组件，使用 CSS line-clamp 与 ResizeObserver 检测溢出，支持点击或键盘展开，并自动用 `<Tooltip>` 预览完整内容。',
      notes: [
        '未传 `lineClamp` 时为单行省略；传正整数切换多行 `-webkit-line-clamp`，展开后移除限制；根元素带 `data-clamp`、`data-expanded`、`data-truncated`。',
        '`expand`/`defaultExpand`/`onExpandChange` 支持受控与非受控；仅当 `expandTrigger="click"` 时可点击展开，并自动附加 `role="button"`、`tabIndex={0}`、`aria-expanded`，支持 Enter 与 Space 键。',
        '`expandableOnOverflow` 默认 `false`（始终可点击），为 `true` 时只在文本溢出或已展开时可交互；`tooltip` 默认 `true`，可传 `false` 关闭或传 `EllipsisTooltipOptions` 配置 `side`/`align`/`sideOffset`/`color`/`delay`/`arrow`/`content`。',
        'Tooltip 内容优先级：`tooltipContent` > `tooltip.content` > `children`；展开时 tooltip 自动禁用；`tooltipOnOverflow` 默认 `false`，为 `true` 时仅在文本溢出时显示 tooltip。',
        '`ref` 指向省略内容元素；`onClick`/`onKeyDown` 会先执行用户处理器，未被 `preventDefault()` 时才切换展开状态。',
      ],
      examples: [
        {
          title: '单行与多行省略',
          code: `import { Ellipsis } from '@clencat/varlet-react'

const DESCRIPTION =
  '这是一段很长的产品说明文字，用来展示单行省略和多行截断效果。当容器宽度不足以容纳全部内容时，组件会自动显示省略号，并在悬停时给出完整内容预览。'

export default function BasicEllipsisExample() {
  return (
    <div className="flex w-64 flex-col gap-4">
      <Ellipsis className="text-sm text-on-surface">{DESCRIPTION}</Ellipsis>
      <Ellipsis lineClamp={2} className="text-sm text-on-surface-variant">
        {DESCRIPTION}
      </Ellipsis>
    </div>
  )
}`,
        },
        {
          title: '点击展开与受控状态',
          code: `import { useState } from 'react'
import { Button, Ellipsis } from '@clencat/varlet-react'

const CONTENT =
  '展开后会移除行数限制显示完整段落。再次点击或按 Enter / Space 即可重新收起，方便在列表中节省垂直空间。'

export default function ExpandableEllipsisExample() {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="flex w-72 flex-col gap-3">
      <Ellipsis
        lineClamp={2}
        expand={expanded}
        onExpandChange={setExpanded}
        expandTrigger="click"
        expandableOnOverflow
        tooltip={false}
        className="text-sm text-on-surface"
      >
        {CONTENT}
      </Ellipsis>
      <Button variant="tonal" color="primary" size="small" onClick={() => setExpanded((v) => !v)}>
        {expanded ? '收起内容' : '展开全文'}
      </Button>
    </div>
  )
}`,
        },
        {
          title: '自定义 Tooltip 配置',
          code: `import { Ellipsis } from '@clencat/varlet-react'

export default function EllipsisTooltipExample() {
  return (
    <div className="w-56">
      <Ellipsis
        lineClamp={2}
        tooltip={{ side: 'top', color: 'default', delay: 100, arrow: true }}
        tooltipContent="完整标题：Material Design 3 自适应组件库"
        className="text-sm text-on-surface"
      >
        Material Design 3 自适应组件库与设计令牌说明
      </Ellipsis>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        'Single-line and multi-line text truncation using CSS line-clamp and ResizeObserver overflow detection, with click/keyboard expansion and an automatic `<Tooltip>` preview.',
      notes: [
        'Without `lineClamp` it truncates to one line. A positive integer enables multi-line `-webkit-line-clamp`, which is removed while expanded. The root exposes `data-clamp`, `data-expanded`, and `data-truncated`.',
        '`expand`/`defaultExpand`/`onExpandChange` support controlled and uncontrolled state. Expansion is clickable only with `expandTrigger="click"`, which adds `role="button"`, `tabIndex={0}`, and `aria-expanded`, and handles Enter/Space.',
        '`expandableOnOverflow` defaults to `false` (always clickable). When `true`, interaction requires actual overflow or an expanded state. `tooltip` defaults to `true`; pass `false` to disable or `EllipsisTooltipOptions` with `side`/`align`/`sideOffset`/`color`/`delay`/`arrow`/`content`.',
        'Tooltip content priority is `tooltipContent` > `tooltip.content` > `children`. The tooltip is disabled while expanded. `tooltipOnOverflow` defaults to `false`; when `true`, the tooltip appears only if the text overflows.',
        '`ref` points to the ellipsis content element. User `onClick`/`onKeyDown` handlers run first, and expansion toggles only when the event is not default-prevented.',
      ],
      examples: [
        {
          title: 'Single-line & Multi-line',
          code: `import { Ellipsis } from '@clencat/varlet-react'

const DESCRIPTION =
  'This is a long product description used to demonstrate single-line and multi-line truncation. When the container is too narrow, an ellipsis appears and hovering reveals the full content.'

export default function BasicEllipsisExample() {
  return (
    <div className="flex w-64 flex-col gap-4">
      <Ellipsis className="text-sm text-on-surface">{DESCRIPTION}</Ellipsis>
      <Ellipsis lineClamp={2} className="text-sm text-on-surface-variant">
        {DESCRIPTION}
      </Ellipsis>
    </div>
  )
}`,
        },
        {
          title: 'Click Expansion & Controlled State',
          code: `import { useState } from 'react'
import { Button, Ellipsis } from '@clencat/varlet-react'

const CONTENT =
  'Expanding removes the line clamp and shows the full paragraph. Click again or press Enter / Space to collapse it and save vertical space in lists.'

export default function ExpandableEllipsisExample() {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="flex w-72 flex-col gap-3">
      <Ellipsis
        lineClamp={2}
        expand={expanded}
        onExpandChange={setExpanded}
        expandTrigger="click"
        expandableOnOverflow
        tooltip={false}
        className="text-sm text-on-surface"
      >
        {CONTENT}
      </Ellipsis>
      <Button variant="tonal" color="primary" size="small" onClick={() => setExpanded((v) => !v)}>
        {expanded ? 'Show Less' : 'Show More'}
      </Button>
    </div>
  )
}`,
        },
        {
          title: 'Custom Tooltip Options',
          code: `import { Ellipsis } from '@clencat/varlet-react'

export default function EllipsisTooltipExample() {
  return (
    <div className="w-56">
      <Ellipsis
        lineClamp={2}
        tooltip={{ side: 'top', color: 'default', delay: 100, arrow: true }}
        tooltipContent="Full title: Material Design 3 adaptive component library"
        className="text-sm text-on-surface"
      >
        Material Design 3 adaptive component library and design tokens
      </Ellipsis>
    </div>
  )
}`,
        },
      ],
    },
  },
  'shimmer-text': {
    title: 'ShimmerText',
    zh: {
      summary:
        '流光文字组件，使用共享 `var-shimmer-text` keyframe 与 MD3 语义色 token 扫过文字高光，支持自定义颜色、周期、展开宽度与 reduced-motion 适配。',
      notes: [
        '`color` 默认 `default`（映射 `--color-on-surface-variant`），可选 `primary`/`info`/`success`/`warning`/`danger` 或任意 CSS 颜色字符串；`shimmerColor` 默认 `--color-surface-container-lowest`。',
        '`duration` 数字按秒解释（默认 `1.4`），字符串原样作为 CSS 时间；`spread` 数字按百分比解释（默认 `"200%"`）；`children` 为文字内容。',
        '`disabled` 默认 `false`，设为 `true` 时关闭动画并渲染纯色文本，根元素带 `data-disabled`；组件使用 `prefers-reduced-motion` 感知的共享动画。',
        '根元素为 `<span>`，`ref` 指向它；`style` 在内部 shimmer 变量之后合并，可用于覆盖局部 CSS 变量。',
      ],
      examples: [
        {
          title: '基础流光文字与语义色',
          code: `import { ShimmerText } from '@clencat/varlet-react'

export default function BasicShimmerExample() {
  return (
    <div className="flex flex-col gap-2">
      <ShimmerText className="text-base font-medium">正在生成回答</ShimmerText>
      <ShimmerText color="primary" className="text-sm">主色流光文本</ShimmerText>
      <ShimmerText color="success" className="text-sm">任务处理中</ShimmerText>
    </div>
  )
}`,
        },
        {
          title: '自定义周期、宽度与高光色',
          code: `import { ShimmerText } from '@clencat/varlet-react'

export default function CustomShimmerExample() {
  return (
    <div className="flex flex-col gap-2">
      <ShimmerText duration={2.2} spread="180%" className="text-lg font-semibold">
        深度思考中
      </ShimmerText>
      <ShimmerText
        color="var(--color-info)"
        shimmerColor="var(--color-info-container)"
        duration="1s"
        className="text-sm"
      >
        正在同步数据
      </ShimmerText>
    </div>
  )
}`,
        },
        {
          title: '禁用动画的纯色文本',
          code: `import { useState } from 'react'
import { Button, ShimmerText } from '@clencat/varlet-react'

export default function DisabledShimmerExample() {
  const [animated, setAnimated] = useState(true)

  return (
    <div className="flex items-center gap-3">
      <ShimmerText color="primary" disabled={!animated} className="text-base font-medium">
        {animated ? '正在加载内容' : '内容已就绪'}
      </ShimmerText>
      <Button size="small" variant="tonal" onClick={() => setAnimated((v) => !v)}>
        切换动画
      </Button>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        'Animated gradient shimmer text using the shared `var-shimmer-text` keyframe and MD3 semantic color tokens, with configurable colors, cycle duration, spread, and reduced-motion support.',
      notes: [
        '`color` defaults to `default` (mapped to `--color-on-surface-variant`) and accepts `primary`/`info`/`success`/`warning`/`danger` or any CSS color string. `shimmerColor` defaults to `--color-surface-container-lowest`.',
        'Numeric `duration` is interpreted as seconds (default `1.4`), while strings pass through as CSS time. Numeric `spread` is interpreted as a percentage (default `"200%"`). `children` is the text content.',
        '`disabled` defaults to `false`. Setting it to `true` turns off the animation and renders solid text with `data-disabled` on the root. The shared animation respects `prefers-reduced-motion`.',
        'The root is a `<span>` and `ref` points to it. `style` merges after internal shimmer variables, so it can override local CSS variables.',
      ],
      examples: [
        {
          title: 'Basic Shimmer & Semantic Colors',
          code: `import { ShimmerText } from '@clencat/varlet-react'

export default function BasicShimmerExample() {
  return (
    <div className="flex flex-col gap-2">
      <ShimmerText className="text-base font-medium">Generating a response</ShimmerText>
      <ShimmerText color="primary" className="text-sm">Primary shimmer text</ShimmerText>
      <ShimmerText color="success" className="text-sm">Processing task</ShimmerText>
    </div>
  )
}`,
        },
        {
          title: 'Custom Timing, Spread & Highlight',
          code: `import { ShimmerText } from '@clencat/varlet-react'

export default function CustomShimmerExample() {
  return (
    <div className="flex flex-col gap-2">
      <ShimmerText duration={2.2} spread="180%" className="text-lg font-semibold">
        Thinking deeply
      </ShimmerText>
      <ShimmerText
        color="var(--color-info)"
        shimmerColor="var(--color-info-container)"
        duration="1s"
        className="text-sm"
      >
        Syncing data
      </ShimmerText>
    </div>
  )
}`,
        },
        {
          title: 'Solid Text When Disabled',
          code: `import { useState } from 'react'
import { Button, ShimmerText } from '@clencat/varlet-react'

export default function DisabledShimmerExample() {
  const [animated, setAnimated] = useState(true)

  return (
    <div className="flex items-center gap-3">
      <ShimmerText color="primary" disabled={!animated} className="text-base font-medium">
        {animated ? 'Loading content' : 'Content ready'}
      </ShimmerText>
      <Button size="small" variant="tonal" onClick={() => setAnimated((v) => !v)}>
        Toggle Animation
      </Button>
    </div>
  )
}`,
        },
      ],
    },
  },
  paper: {
    title: 'Paper',
    zh: {
      summary:
        'MD3 表面容器组件，支持 `standard`/`outlined`/`filled` 变体、elevation 阴影、surface 色调、尺寸/圆角/圆形/内联布局，以及 ripple、hoverable、active、disabled 交互层。',
      notes: [
        '`variant` 可选 `standard`/`outlined`/`filled`（默认 `standard`）；`surface` 可选 `default`/`low`（默认 `default`），仅 `standard` 生效；`elevation` 默认 `false`，`true` 映射到 2 级阴影，且仅 `standard` 应用阴影。',
        '`round` 设置 `9999px` 圆角；`radius`/`width`/`height` 数字转为 px；`inline` 默认 `false`，为 `true` 时使用 `inline-flex` 布局；`style` 在尺寸与圆角样式之后合并。',
        '`ripple` 与 `hoverable` 可传布尔值或配置对象 `{ disabled?, color? }`；`active` 可传布尔值或 `{ color? }`；`disabled` 时所有交互、覆盖层与 `onClick` 都会被禁用。',
        '根元素输出 `data-variant`、`data-active`、`data-disabled`、`data-hovered`；激活与悬停覆盖层分别带 `data-slot="active-overlay"` 与 `data-slot="hover-overlay"`；`ref` 指向根 `<div>`。',
      ],
      examples: [
        {
          title: '变体与阴影',
          code: `import { Paper } from '@clencat/varlet-react'

export default function PaperVariantsExample() {
  return (
    <div className="flex flex-wrap items-start gap-4">
      <Paper elevation={2} width={120} height={88} className="p-3">
        标准表面
      </Paper>
      <Paper elevation={4} surface="low" width={120} height={88} className="p-3">
        低色调表面
      </Paper>
      <Paper variant="outlined" width={120} height={88} className="p-3">
        描边表面
      </Paper>
      <Paper variant="filled" width={120} height={88} className="p-3">
        填充表面
      </Paper>
    </div>
  )
}`,
        },
        {
          title: '圆形、尺寸与内联布局',
          code: `import { Icon, Paper } from '@clencat/varlet-react'

export default function PaperShapesExample() {
  return (
    <div className="flex items-center gap-4">
      <Paper round elevation={2} width={56} height={56} inline className="items-center justify-center">
        <Icon name="heart" size={22} />
      </Paper>
      <Paper radius={8} elevation={1} width={120} height={56} inline className="items-center justify-center text-sm">
        圆角 8px
      </Paper>
      <Paper radius="16px" width={160} inline className="items-center gap-2 px-4 py-2 text-sm">
        <Icon name="information" size={16} />
        内联信息条
      </Paper>
    </div>
  )
}`,
        },
        {
          title: '交互状态与点击禁用',
          code: `import { useState } from 'react'
import { Paper } from '@clencat/varlet-react'

export default function InteractivePaperExample() {
  const [selected, setSelected] = useState(false)
  const [disabled, setDisabled] = useState(false)

  return (
    <div className="flex flex-col items-start gap-3">
      <Paper
        elevation={2}
        width={240}
        radius={12}
        hoverable
        ripple
        active={selected}
        disabled={disabled}
        onClick={() => setSelected((value) => !value)}
        className="p-4"
      >
        <div className="text-base font-medium text-on-surface">可选择卡片</div>
        <div className="text-sm text-on-surface-variant">
          {selected ? '已选中' : '点击切换选中状态'}
        </div>
      </Paper>
      <button
        type="button"
        className="text-sm text-primary"
        onClick={() => setDisabled((value) => !value)}
      >
        {disabled ? '恢复交互' : '禁用卡片'}
      </button>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        'An MD3 surface container with `standard`/`outlined`/`filled` variants, elevation shadows, surface tones, sizing/radius/round/inline layout, and ripple, hoverable, active, and disabled interaction layers.',
      notes: [
        '`variant` accepts `standard`/`outlined`/`filled` (default `standard`). `surface` accepts `default`/`low` (default `default`) and applies only to `standard`. `elevation` defaults to `false`, where `true` maps to level 2, and only applies to `standard`.',
        '`round` sets a `9999px` radius. Numeric `radius`/`width`/`height` convert to px. `inline` defaults to `false`; when `true` the paper uses `inline-flex`. `style` merges after size and radius styles.',
        '`ripple` and `hoverable` accept a boolean or an options object `{ disabled?, color? }`. `active` accepts a boolean or `{ color? }`. When `disabled`, all interactions, overlays, and `onClick` are suppressed.',
        'The root exposes `data-variant`, `data-active`, `data-disabled`, and `data-hovered`. Active and hover overlays carry `data-slot="active-overlay"` and `data-slot="hover-overlay"`. `ref` points to the root `<div>`.',
      ],
      examples: [
        {
          title: 'Variants & Elevation',
          code: `import { Paper } from '@clencat/varlet-react'

export default function PaperVariantsExample() {
  return (
    <div className="flex flex-wrap items-start gap-4">
      <Paper elevation={2} width={120} height={88} className="p-3">
        Standard Surface
      </Paper>
      <Paper elevation={4} surface="low" width={120} height={88} className="p-3">
        Low Surface
      </Paper>
      <Paper variant="outlined" width={120} height={88} className="p-3">
        Outlined
      </Paper>
      <Paper variant="filled" width={120} height={88} className="p-3">
        Filled
      </Paper>
    </div>
  )
}`,
        },
        {
          title: 'Round, Sizing & Inline Layout',
          code: `import { Icon, Paper } from '@clencat/varlet-react'

export default function PaperShapesExample() {
  return (
    <div className="flex items-center gap-4">
      <Paper round elevation={2} width={56} height={56} inline className="items-center justify-center">
        <Icon name="heart" size={22} />
      </Paper>
      <Paper radius={8} elevation={1} width={120} height={56} inline className="items-center justify-center text-sm">
        Radius 8px
      </Paper>
      <Paper radius="16px" width={160} inline className="items-center gap-2 px-4 py-2 text-sm">
        <Icon name="information" size={16} />
        Inline Info Bar
      </Paper>
    </div>
  )
}`,
        },
        {
          title: 'Interaction States & Disabled',
          code: `import { useState } from 'react'
import { Paper } from '@clencat/varlet-react'

export default function InteractivePaperExample() {
  const [selected, setSelected] = useState(false)
  const [disabled, setDisabled] = useState(false)

  return (
    <div className="flex flex-col items-start gap-3">
      <Paper
        elevation={2}
        width={240}
        radius={12}
        hoverable
        ripple
        active={selected}
        disabled={disabled}
        onClick={() => setSelected((value) => !value)}
        className="p-4"
      >
        <div className="text-base font-medium text-on-surface">Selectable Card</div>
        <div className="text-sm text-on-surface-variant">
          {selected ? 'Selected' : 'Click to toggle selection'}
        </div>
      </Paper>
      <button
        type="button"
        className="text-sm text-primary"
        onClick={() => setDisabled((value) => !value)}
      >
        {disabled ? 'Enable interaction' : 'Disable card'}
      </button>
    </div>
  )
}`,
        },
      ],
    },
  },
}
