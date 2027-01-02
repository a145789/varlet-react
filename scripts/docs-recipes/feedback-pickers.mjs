export default {
  alert: {
    title: 'Alert',
    zh: {
      summary:
        '`Alert` 用于在页面内展示需要用户关注的状态、提示或警告信息，支持 MD3 `filled` / `tonal` / `outlined` 三种视觉变体与统一 6 色语义色板。',
      notes: [
        '`variant` 可选 `"filled"` / `"tonal"` / `"outlined"`，默认 `"tonal"`；`color` 可选 `"default"` / `"primary"` / `"info"` / `"success"` / `"warning"` / `"danger"`，默认 `"info"`。',
        '`icon` 默认 `true`，按 `color` 渲染内置语义 SVG；传 `false` 隐藏图标，传任意 `ReactNode` 可自定义图标。`title` 与 `message` 均为可选 `ReactNode`，`children` 会追加渲染在消息区域内，`action` 渲染在内容右侧、关闭按钮之前。',
        '`closable` 默认 `false`；开启后点击关闭按钮会先在内部标记关闭、播放退出过渡并在约 220ms 后卸载，同时调用一次 `onClose`。`role` 未显式传入时，`color="danger"` 或 `"warning"` 使用 `"alert"`，其余使用 `"status"`。',
        '`elevation` 支持布尔值或 `0`–`24` 的阴影等级；`classNames` 支持 `root` / `icon` / `content` / `title` / `message` / `closeButton` 槽位；`ref` 指向根 `div`。',
      ],
      examples: [
        {
          title: '语义颜色与视觉变体',
          code: `import { Alert } from '@clencat/varlet-react'

export default function AlertVariantsExample() {
  return (
    <div className="flex flex-col gap-3">
      <Alert
        variant="filled"
        color="primary"
        title="有可用更新"
        message="新版本已准备好，可以立即安装。"
      />
      <Alert variant="tonal" color="success" message="个人资料已保存。" />
      <Alert
        variant="outlined"
        color="warning"
        title="存储空间即将用尽"
        message="清理一些空间后可以继续同步。"
      />
      <Alert variant="outlined" color="danger" message="网络连接失败，请重试。" />
    </div>
  )
}`,
        },
        {
          title: '关闭按钮、操作区与隐藏图标',
          code: `import { useState } from 'react'
import { Alert, Button } from '@clencat/varlet-react'

export default function AlertClosableExample() {
  const [closedCount, setClosedCount] = useState(0)

  return (
    <div className="flex flex-col gap-3">
      <Alert
        variant="tonal"
        color="info"
        icon={false}
        title="新评论"
        message="有人回复了你的帖子。"
        action={
          <Button size="mini" variant="text" color="primary">
            查看
          </Button>
        }
        closable
        onClose={() => setClosedCount((count) => count + 1)}
      >
        <span className="ml-1 text-primary">刚刚</span>
      </Alert>
      <span className="text-sm text-on-surface-variant">已关闭次数：{closedCount}</span>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Alert` displays inline status, notice, or warning messages with Material Design 3 `filled` / `tonal` / `outlined` variants and the unified 6-color semantic palette.',
      notes: [
        '`variant` accepts `"filled"` / `"tonal"` / `"outlined"` and defaults to `"tonal"`. `color` accepts `"default"` / `"primary"` / `"info"` / `"success"` / `"warning"` / `"danger"` and defaults to `"info"`.',
        '`icon` defaults to `true` and renders a built-in semantic SVG for the active `color`. Pass `false` to hide it or any `ReactNode` to customize it. `title` and `message` are optional `ReactNode` values; `children` is appended inside the message area and `action` renders beside the content before the close button.',
        '`closable` defaults to `false`. When enabled, clicking the close button marks the alert closed internally, plays the exit transition, unmounts after about 220ms, and calls `onClose` once. If `role` is omitted, `color="danger"` or `"warning"` uses `"alert"`; otherwise it uses `"status"`.',
        '`elevation` accepts a boolean or a shadow level from `0` to `24`. `classNames` supports the `root` / `icon` / `content` / `title` / `message` / `closeButton` slots. `ref` points to the root `div`.',
      ],
      examples: [
        {
          title: 'Semantic Colors and Variants',
          code: `import { Alert } from '@clencat/varlet-react'

export default function AlertVariantsExample() {
  return (
    <div className="flex flex-col gap-3">
      <Alert
        variant="filled"
        color="primary"
        title="Update available"
        message="A new version is ready to install."
      />
      <Alert variant="tonal" color="success" message="Profile saved." />
      <Alert
        variant="outlined"
        color="warning"
        title="Storage almost full"
        message="Free up some space to continue syncing."
      />
      <Alert variant="outlined" color="danger" message="Network request failed. Try again." />
    </div>
  )
}`,
        },
        {
          title: 'Closable Alert with Action and Hidden Icon',
          code: `import { useState } from 'react'
import { Alert, Button } from '@clencat/varlet-react'

export default function AlertClosableExample() {
  const [closedCount, setClosedCount] = useState(0)

  return (
    <div className="flex flex-col gap-3">
      <Alert
        variant="tonal"
        color="info"
        icon={false}
        title="New comment"
        message="Someone replied to your post."
        action={
          <Button size="mini" variant="text" color="primary">
            View
          </Button>
        }
        closable
        onClose={() => setClosedCount((count) => count + 1)}
      >
        <span className="ml-1 text-primary">Just now</span>
      </Alert>
      <span className="text-sm text-on-surface-variant">Closed {closedCount} times</span>
    </div>
  )
}`,
        },
      ],
    },
  },
  drag: {
    title: 'Drag',
    zh: {
      summary:
        '`Drag` 是基于原生 Pointer Events 的轻量拖拽容器，支持方向约束、容器边界限制、释放时边缘吸附与动画过渡。',
      notes: [
        '`direction` 可选 `"x"` / `"y"` / `"xy"` / `"both"`，默认 `"xy"`；`"both"` 是 `"xy"` 的向后兼容别名。`disabled` 默认 `false`，`fixed` 默认 `false`（改为相对视口定位）。',
        '`boundary` 接收 `{ top, right, bottom, left }` 内边距（数字或 CSS 数值字符串），用于把拖拽范围限制在父容器内；`fixed` 为 `true` 时边界容器改为视口。',
        '`attraction` 可选 `"x"` / `"y"` / `"xy"` / `"both"`，在释放时自动吸附到对应轴上最近的边界边缘；`onEnd` 在吸附计算完成后触发。',
        '`onStart` / `onMove` / `onEnd` 都会收到当前 `{ x, y }` 偏移和原始 Pointer 事件。`ref` 暴露 `DragHandle`，其 `reset()` 会把偏移重置回 `(0, 0)`；拖拽发生移动后，紧随其后的 click 会被阻止。',
      ],
      examples: [
        {
          title: '边界限制、边缘吸附与重置',
          code: `import { useRef } from 'react'
import { Button, Drag } from '@clencat/varlet-react'
import type { DragHandle } from '@clencat/varlet-react'

export default function DragBoundaryExample() {
  const dragRef = useRef<DragHandle | null>(null)

  return (
    <div className="flex flex-col gap-3">
      <div className="relative h-36 overflow-hidden rounded-shape-md border border-dashed border-outline-variant bg-surface-container-low p-4">
        <Drag
          ref={dragRef}
          direction="xy"
          attraction="x"
          boundary={{ top: 12, right: 12, bottom: 12, left: 12 }}
        >
          <Button color="primary">拖动我</Button>
        </Drag>
      </div>
      <Button variant="tonal" onClick={() => dragRef.current?.reset()}>
        重置位置
      </Button>
    </div>
  )
}`,
        },
        {
          title: '单轴拖拽与位置回调',
          code: `import { useState } from 'react'
import { Button, Drag } from '@clencat/varlet-react'
import type { DragPosition } from '@clencat/varlet-react'

export default function DragAxisExample() {
  const [position, setPosition] = useState<DragPosition>({ x: 0, y: 0 })

  return (
    <div className="flex flex-col gap-3">
      <div className="relative h-24 overflow-hidden rounded-shape-md border border-dashed border-outline-variant bg-surface-container-low p-3">
        <Drag
          direction="x"
          zIndex={2}
          onMove={(next) => setPosition(next)}
          onEnd={(next) => setPosition(next)}
        >
          <Button color="primary">只允许水平拖动</Button>
        </Drag>
      </div>
      <span className="text-sm text-on-surface-variant">
        当前偏移：x = {Math.round(position.x)}px，y = {Math.round(position.y)}px
      </span>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Drag` is a lightweight draggable wrapper built on native Pointer Events, with axis constraints, boundary clamping, edge attraction on release, and transition animation.',
      notes: [
        '`direction` accepts `"x"` / `"y"` / `"xy"` / `"both"` and defaults to `"xy"`. `"both"` is a backward-compatible alias for `"xy"`. `disabled` defaults to `false`, and `fixed` defaults to `false` (set it to `true` to position relative to the viewport).',
        '`boundary` accepts `{ top, right, bottom, left }` insets as numbers or numeric CSS strings and restricts dragging to the containing element. When `fixed` is `true`, the boundary container is the viewport instead.',
        '`attraction` accepts `"x"` / `"y"` / `"xy"` / `"both"` and snaps the element to the nearest edge along the given axis on release. `onEnd` fires after the attraction snap calculation.',
        '`onStart` / `onMove` / `onEnd` receive the current `{ x, y }` offset and the original pointer event. `ref` exposes `DragHandle`, whose `reset()` restores the offset to `(0, 0)`. A click that follows actual dragging is suppressed.',
      ],
      examples: [
        {
          title: 'Boundary, Attraction, and Reset',
          code: `import { useRef } from 'react'
import { Button, Drag } from '@clencat/varlet-react'
import type { DragHandle } from '@clencat/varlet-react'

export default function DragBoundaryExample() {
  const dragRef = useRef<DragHandle | null>(null)

  return (
    <div className="flex flex-col gap-3">
      <div className="relative h-36 overflow-hidden rounded-shape-md border border-dashed border-outline-variant bg-surface-container-low p-4">
        <Drag
          ref={dragRef}
          direction="xy"
          attraction="x"
          boundary={{ top: 12, right: 12, bottom: 12, left: 12 }}
        >
          <Button color="primary">Drag me</Button>
        </Drag>
      </div>
      <Button variant="tonal" onClick={() => dragRef.current?.reset()}>
        Reset position
      </Button>
    </div>
  )
}`,
        },
        {
          title: 'Single-Axis Drag and Position Callbacks',
          code: `import { useState } from 'react'
import { Button, Drag } from '@clencat/varlet-react'
import type { DragPosition } from '@clencat/varlet-react'

export default function DragAxisExample() {
  const [position, setPosition] = useState<DragPosition>({ x: 0, y: 0 })

  return (
    <div className="flex flex-col gap-3">
      <div className="relative h-24 overflow-hidden rounded-shape-md border border-dashed border-outline-variant bg-surface-container-low p-3">
        <Drag
          direction="x"
          zIndex={2}
          onMove={(next) => setPosition(next)}
          onEnd={(next) => setPosition(next)}
        >
          <Button color="primary">Horizontal drag only</Button>
        </Drag>
      </div>
      <span className="text-sm text-on-surface-variant">
        Offset: x = {Math.round(position.x)}px, y = {Math.round(position.y)}px
      </span>
    </div>
  )
}`,
        },
      ],
    },
  },
  snackbar: {
    title: 'Snackbar',
    zh: {
      summary:
        '`Snackbar` 提供轻量消息提示，支持声明式受控/非受控使用，也提供 `snackbar` 命令式 API；内置语义类型图标、位置、自动关闭、进度条与操作区。',
      notes: [
        '`type` 可选 `"default"` / `"info"` / `"success"` / `"warning"` / `"danger"` / `"loading"`，默认 `"default"`；`position` 可选 `"top"` / `"center"` / `"bottom"`，默认 `"bottom"`。`duration` 默认 `3000`，但 `type="loading"` 时默认 `0`（不自动关闭），传 `0` 可禁用自动关闭。',
        '`progress` 默认 `false`，仅在 `duration > 0` 时显示底部倒计时进度条；`forbidClick` 默认 `false`，`type="loading"` 时默认为 `true`；`lockScroll` 默认 `false`；`vertical` 默认 `false`，为 `true` 时操作区堆叠到内容下方。',
        '`content` 为主内容，未提供时回退渲染 `children`；`action` 为可选尾部操作区；`elevation` 默认 `true` 并映射为等级 4。`loadingType` / `loadingSize`（默认 `"small"`）/ `loadingRadius` / `loadingColor`（默认 `"currentColor"`）透传给内部 `<Loading />`。',
        '`onOpened` / `onClosed` 分别在进入/退出动画结束后触发；`onOpenChange` 在打开、关闭与自动关闭时触发。`classNames` 支持 `root` / `content` / `action` 槽位；`ref` 指向提示条表面元素。',
        '命令式 API `snackbar` 提供 `open` / `info` / `success` / `warning` / `danger` / `loading` / `clear` / `setDefaultOptions` / `resetDefaultOptions`；前 6 个方法接受字符串（等价 `{ content }`）或 `SnackbarOptions`，返回 `{ close }` 句柄。`snackbar.loading()` 默认 `duration: 0`，同一时间只保留一个命令式实例，新调用会先关闭上一个。`SnackbarOptions` 额外支持 `onClose` 回调。',
        '`<VarletProvider>` 通过 `host-registry` 按需挂载命令式宿主；在手动 CSS 按需引入模式下，必须同时引入 `styles/snackbar.css` 与 `styles/provider.css`，且不要重复挂载 `SnackbarHost` 组件。',
      ],
      examples: [
        {
          title: '声明式提示与操作区',
          code: `import { useState } from 'react'
import { Button, Snackbar } from '@clencat/varlet-react'

export default function SnackbarDeclarativeExample() {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex flex-col items-start gap-3">
      <Button color="primary" onClick={() => setOpen(true)}>
        显示提示
      </Button>
      <Snackbar
        open={open}
        onOpenChange={setOpen}
        type="success"
        content="保存成功"
        duration={4000}
        progress
        vertical
        action={
          <Button size="mini" variant="text" color="default" onClick={() => setOpen(false)}>
            关闭
          </Button>
        }
      />
    </div>
  )
}`,
        },
        {
          title: '命令式调用与加载态',
          code: `import { Button, VarletProvider, snackbar } from '@clencat/varlet-react'

export default function SnackbarImperativeExample() {
  function showLoading(): void {
    const handle = snackbar.loading({ content: '上传中...', position: 'center' })
    window.setTimeout(() => {
      handle.close()
      snackbar.success('上传完成')
    }, 1200)
  }

  return (
    <VarletProvider>
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => snackbar.info('这是一条信息')}>信息</Button>
        <Button color="success" onClick={() => snackbar.success('保存成功')}>
          成功
        </Button>
        <Button color="danger" onClick={() => snackbar.danger('请求失败')}>
          错误
        </Button>
        <Button color="primary" onClick={showLoading}>
          加载
        </Button>
      </div>
    </VarletProvider>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Snackbar` shows lightweight status messages through declarative controlled or uncontrolled usage and a `snackbar` imperative API, with semantic type icons, position, auto-dismiss, progress, and an action slot.',
      notes: [
        '`type` accepts `"default"` / `"info"` / `"success"` / `"warning"` / `"danger"` / `"loading"` and defaults to `"default"`. `position` accepts `"top"` / `"center"` / `"bottom"` and defaults to `"bottom"`. `duration` defaults to `3000`, except `type="loading"` defaults to `0` (no auto-dismiss); pass `0` to disable auto-dismiss.',
        '`progress` defaults to `false` and shows the bottom countdown bar only when `duration > 0`. `forbidClick` defaults to `false`, or `true` when `type="loading"`. `lockScroll` defaults to `false`. `vertical` defaults to `false`; when `true`, the action stacks below the content.',
        '`content` is the main message and falls back to `children` when omitted. `action` renders an optional trailing action. `elevation` defaults to `true` and maps to level 4. `loadingType` / `loadingSize` (default `"small"`) / `loadingRadius` / `loadingColor` (default `"currentColor"`) are forwarded to the internal `<Loading />`.',
        '`onOpened` / `onClosed` fire after enter/exit animations finish. `onOpenChange` fires on open, close, and auto-dismiss. `classNames` supports the `root` / `content` / `action` slots, and `ref` points to the snackbar surface element.',
        'The `snackbar` imperative API exposes `open` / `info` / `success` / `warning` / `danger` / `loading` / `clear` / `setDefaultOptions` / `resetDefaultOptions`. The first six accept a string (shorthand for `{ content }`) or `SnackbarOptions` and return a `{ close }` handle. `snackbar.loading()` defaults `duration` to `0`. Only one imperative snackbar exists at a time; a new call closes the previous one. `SnackbarOptions` also supports an `onClose` callback.',
        '`<VarletProvider>` mounts imperative hosts on demand via `host-registry`. In manual CSS tree-shaking mode you MUST import `styles/snackbar.css` alongside `styles/provider.css`, and do NOT mount duplicate `SnackbarHost` components.',
      ],
      examples: [
        {
          title: 'Declarative Snackbar with Action',
          code: `import { useState } from 'react'
import { Button, Snackbar } from '@clencat/varlet-react'

export default function SnackbarDeclarativeExample() {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex flex-col items-start gap-3">
      <Button color="primary" onClick={() => setOpen(true)}>
        Show snackbar
      </Button>
      <Snackbar
        open={open}
        onOpenChange={setOpen}
        type="success"
        content="Saved successfully"
        duration={4000}
        progress
        vertical
        action={
          <Button size="mini" variant="text" color="default" onClick={() => setOpen(false)}>
            Close
          </Button>
        }
      />
    </div>
  )
}`,
        },
        {
          title: 'Imperative Calls and Loading State',
          code: `import { Button, VarletProvider, snackbar } from '@clencat/varlet-react'

export default function SnackbarImperativeExample() {
  function showLoading(): void {
    const handle = snackbar.loading({ content: 'Uploading...', position: 'center' })
    window.setTimeout(() => {
      handle.close()
      snackbar.success('Upload complete')
    }, 1200)
  }

  return (
    <VarletProvider>
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => snackbar.info('Heads up')}>Info</Button>
        <Button color="success" onClick={() => snackbar.success('Saved successfully')}>
          Success
        </Button>
        <Button color="danger" onClick={() => snackbar.danger('Request failed')}>
          Danger
        </Button>
        <Button color="primary" onClick={showLoading}>
          Loading
        </Button>
      </div>
    </VarletProvider>
  )
}`,
        },
      ],
    },
  },
  'action-sheet': {
    title: 'ActionSheet',
    zh: {
      summary:
        '`ActionSheet` 是底部弹出的动作选择面板，既可通过声明式 `open` 控制，也可通过 `actionSheet.open()` 以 Promise 获取用户选择结果。',
      notes: [
        '`actions` 默认 `[]`，每项类型为 `ActionSheetAction`：`name`（必填，`ReactNode`）、`key`、`icon`、`color`（非禁用时的自定义文本色）、`disabled`（默认 `false`）、`className`。`onSelect(action, index)` 仅在启用项被点击时触发。',
        '`title` 未传时使用当前语言包的 `actionSheetTitle`，传 `null` 隐藏；`cancelButton` 默认 `true`，`cancelButtonText` 未传时使用语言包的 `dialogCancelButtonText`。',
        '`closeOnClickAction` 默认 `true`，选择启用项后自动关闭；`closeOnClickOverlay` / `closeOnEscape` 默认 `true`；`overlay` 默认 `true`，`overlayStyle` 自定义遮罩内联样式；`lockScroll` 默认 `true`；`safeArea` 默认 `true`。`onOpened` / `onClosed` 在动画完成后触发，`onClickOverlay` 在点击遮罩时触发。',
        '`className` 应用到弹出面板表面，`classNames` 支持 `backdrop` / `popup` / `title` / `action` / `cancelButton` 槽位。',
        '命令式 API `actionSheet` 提供 `open(options)`（返回 `Promise<ActionSheetAction | "close">`）、`close()`、`setDefaultOptions()`、`resetDefaultOptions()`；`ActionSheetOptions` 省略 `open` / `defaultOpen` / `onOpenChange`。选择动作且 `closeOnClickAction` 不为 `false` 时结果为被选中的动作对象，点击取消、遮罩、Escape 或关闭时为 `"close"`。',
        '`<VarletProvider>` 通过 `host-registry` 按需挂载命令式宿主；在手动 CSS 按需引入模式下，必须同时引入 `styles/action-sheet.css` 与 `styles/provider.css`，且不要重复挂载 `ActionSheetHost` 组件。',
      ],
      examples: [
        {
          title: '声明式动作面板',
          code: `import { useState } from 'react'
import { ActionSheet, Button } from '@clencat/varlet-react'
import type { ActionSheetAction } from '@clencat/varlet-react'

const ACTIONS: readonly ActionSheetAction[] = [
  { key: 'share', name: '分享' },
  { key: 'edit', name: '编辑' },
  { key: 'delete', name: '删除', color: 'var(--color-danger)' },
  { key: 'disabled', name: '不可用选项', disabled: true },
]

export default function ActionSheetDeclarativeExample() {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState('')

  return (
    <div className="flex flex-col items-start gap-3">
      <Button color="primary" onClick={() => setOpen(true)}>
        打开动作面板
      </Button>
      <ActionSheet
        open={open}
        onOpenChange={setOpen}
        title="选择一个操作"
        actions={ACTIONS}
        onSelect={(action) => setSelected(String(action.key))}
      />
      {selected ? <span className="text-sm text-on-surface-variant">已选择：{selected}</span> : null}
    </div>
  )
}`,
        },
        {
          title: '命令式调用与结果处理',
          code: `import { useState } from 'react'
import { Button, VarletProvider, actionSheet } from '@clencat/varlet-react'
import type { ActionSheetResult } from '@clencat/varlet-react'

export default function ActionSheetImperativeExample() {
  const [result, setResult] = useState('')

  async function handleOpen(): Promise<void> {
    const selected: ActionSheetResult = await actionSheet.open({
      title: '选择操作',
      actions: [
        { key: 'share', name: '分享' },
        { key: 'edit', name: '编辑' },
        { key: 'delete', name: '删除', color: 'var(--color-danger)' },
      ],
    })
    setResult(selected === 'close' ? '已关闭' : String(selected.name))
  }

  return (
    <VarletProvider>
      <div className="flex flex-col items-start gap-3">
        <Button color="primary" onClick={handleOpen}>
          打开命令式面板
        </Button>
        {result ? <span className="text-sm text-on-surface-variant">结果：{result}</span> : null}
      </div>
    </VarletProvider>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`ActionSheet` is a bottom-sheet action picker that works declaratively with `open` or imperatively through `actionSheet.open()`, which resolves with the selected action.',
      notes: [
        '`actions` defaults to `[]`. Each `ActionSheetAction` supports `name` (required, `ReactNode`), `key`, `icon`, `color` (custom text color when enabled), `disabled` (default `false`), and `className`. `onSelect(action, index)` fires only for enabled actions that are clicked.',
        'When `title` is omitted it uses the active locale `actionSheetTitle`; pass `null` to hide it. `cancelButton` defaults to `true`, and `cancelButtonText` falls back to the locale `dialogCancelButtonText`.',
        '`closeOnClickAction` defaults to `true`, closing the sheet after selecting an enabled action. `closeOnClickOverlay` and `closeOnEscape` default to `true`. `overlay` defaults to `true` and `overlayStyle` customizes the backdrop inline style. `lockScroll` defaults to `true`, and `safeArea` defaults to `true`. `onOpened` / `onClosed` fire after animations, and `onClickOverlay` fires on backdrop click.',
        '`className` is applied to the popup sheet surface. `classNames` supports the `backdrop` / `popup` / `title` / `action` / `cancelButton` slots.',
        'The `actionSheet` imperative API exposes `open(options)` (resolving `Promise<ActionSheetAction | "close">`), `close()`, `setDefaultOptions()`, and `resetDefaultOptions()`. `ActionSheetOptions` omits `open` / `defaultOpen` / `onOpenChange`. Selecting an action with `closeOnClickAction` not set to `false` resolves with that action object; cancel, backdrop, Escape, or programmatic close resolves with `"close"`.',
        '`<VarletProvider>` mounts imperative hosts on demand via `host-registry`. In manual CSS tree-shaking mode you MUST import `styles/action-sheet.css` alongside `styles/provider.css`, and do NOT mount duplicate `ActionSheetHost` components.',
      ],
      examples: [
        {
          title: 'Declarative Action Sheet',
          code: `import { useState } from 'react'
import { ActionSheet, Button } from '@clencat/varlet-react'
import type { ActionSheetAction } from '@clencat/varlet-react'

const ACTIONS: readonly ActionSheetAction[] = [
  { key: 'share', name: 'Share' },
  { key: 'edit', name: 'Edit' },
  { key: 'delete', name: 'Delete', color: 'var(--color-danger)' },
  { key: 'disabled', name: 'Disabled action', disabled: true },
]

export default function ActionSheetDeclarativeExample() {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState('')

  return (
    <div className="flex flex-col items-start gap-3">
      <Button color="primary" onClick={() => setOpen(true)}>
        Open action sheet
      </Button>
      <ActionSheet
        open={open}
        onOpenChange={setOpen}
        title="Choose an action"
        actions={ACTIONS}
        onSelect={(action) => setSelected(String(action.key))}
      />
      {selected ? (
        <span className="text-sm text-on-surface-variant">Selected: {selected}</span>
      ) : null}
    </div>
  )
}`,
        },
        {
          title: 'Imperative Call and Result Handling',
          code: `import { useState } from 'react'
import { Button, VarletProvider, actionSheet } from '@clencat/varlet-react'
import type { ActionSheetResult } from '@clencat/varlet-react'

export default function ActionSheetImperativeExample() {
  const [result, setResult] = useState('')

  async function handleOpen(): Promise<void> {
    const selected: ActionSheetResult = await actionSheet.open({
      title: 'Choose an action',
      actions: [
        { key: 'share', name: 'Share' },
        { key: 'edit', name: 'Edit' },
        { key: 'delete', name: 'Delete', color: 'var(--color-danger)' },
      ],
    })
    setResult(selected === 'close' ? 'Closed' : String(selected.name))
  }

  return (
    <VarletProvider>
      <div className="flex flex-col items-start gap-3">
        <Button color="primary" onClick={handleOpen}>
          Open imperative sheet
        </Button>
        {result ? (
          <span className="text-sm text-on-surface-variant">Result: {result}</span>
        ) : null}
      </div>
    </VarletProvider>
  )
}`,
        },
      ],
    },
  },
  'floating-panel': {
    title: 'FloatingPanel',
    zh: {
      summary:
        '`FloatingPanel` 是可拖拽的底部浮层面板，可在多个高度锚点之间平滑吸附，适合地图、列表或媒体场景中的常驻抽屉。',
      notes: [
        '`anchors` 默认 `[100, 320]`（单位 px，从底部向上的高度），传入空数组时回退到默认值；`anchor` 为受控当前高度，`defaultAnchor` 为非受控初始高度（默认最小锚点），`onAnchorChange(anchor)` 在释放并吸附到新锚点时触发。',
        '`fixed` 默认 `true` 使用视口固定定位；嵌入局部容器时传入 `fixed={false}`，面板会改为 `absolute` 定位，请给父容器设置 `relative` 与合适高度/溢出裁剪。`zIndex` 默认 `999`。',
        '`duration` 默认 `300`（吸附过渡毫秒数）；`contentDraggable` 默认 `true`，允许从内容区域开始拖拽（内容滚动到最大锚点且已滚动时不会触发拖拽）；`safeArea` 默认 `false`；`elevation` 默认 `true` 并映射为等级 3。',
        '`header` 可替换默认的胶囊把手；`classNames` 支持 `header` / `handle` / `content` 槽位；`ref` 指向根 `div`。',
      ],
      examples: [
        {
          title: '嵌入容器中的多锚点面板',
          code: `import { useState } from 'react'
import { FloatingPanel } from '@clencat/varlet-react'

export default function FloatingPanelEmbeddedExample() {
  const [anchor, setAnchor] = useState(160)

  return (
    <div className="relative h-[420px] overflow-hidden rounded-shape-md bg-surface-container-low">
      <FloatingPanel
        fixed={false}
        zIndex={10}
        anchors={[100, 220, 360]}
        anchor={anchor}
        onAnchorChange={setAnchor}
      >
        <div className="flex flex-col gap-2 py-2 text-sm text-on-surface">
          <span>当前锚点高度：{Math.floor(anchor)}px</span>
          <span>拖动顶部把手在 100 / 220 / 360 之间切换。</span>
        </div>
      </FloatingPanel>
    </div>
  )
}`,
        },
        {
          title: '自定义头部与禁用内容区拖拽',
          code: `import { FloatingPanel } from '@clencat/varlet-react'

export default function FloatingPanelHeaderExample() {
  return (
    <div className="relative h-[360px] overflow-hidden rounded-shape-md bg-surface-container-low">
      <FloatingPanel
        fixed={false}
        zIndex={10}
        anchors={[120, 280]}
        defaultAnchor={120}
        contentDraggable={false}
        safeArea
        header={
          <div className="flex h-full items-center gap-2 text-sm font-medium text-on-surface-ink">
            <span className="h-1 w-8 rounded-shape-full bg-outline" aria-hidden="true" />
            <span>最近项目</span>
          </div>
        }
      >
        <div className="flex flex-col gap-2 text-sm text-on-surface">
          <span>仅头部可拖拽，内容区域可以独立滚动。</span>
        </div>
      </FloatingPanel>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`FloatingPanel` is a draggable bottom panel that smoothly snaps between configured height anchors, useful for persistent drawers in maps, lists, or media views.',
      notes: [
        '`anchors` defaults to `[100, 320]` (height in pixels from the bottom edge); an empty array falls back to the default. `anchor` controls the current height, `defaultAnchor` sets the initial uncontrolled height (defaults to the smallest anchor), and `onAnchorChange(anchor)` fires when the panel snaps to a new anchor on release.',
        '`fixed` defaults to `true` for viewport positioning. For embedded containers pass `fixed={false}` so the panel renders with `absolute` positioning; give the parent `relative` positioning, a height, and overflow clipping. `zIndex` defaults to `999`.',
        '`duration` defaults to `300` (snap transition in milliseconds). `contentDraggable` defaults to `true`, allowing drags to start inside the content area (when scrolled at the largest anchor, scrolling content takes precedence). `safeArea` defaults to `false`. `elevation` defaults to `true` and maps to level 3.',
        '`header` replaces the default pill handle. `classNames` supports the `header` / `handle` / `content` slots, and `ref` points to the root `div`.',
      ],
      examples: [
        {
          title: 'Embedded Panel with Multiple Anchors',
          code: `import { useState } from 'react'
import { FloatingPanel } from '@clencat/varlet-react'

export default function FloatingPanelEmbeddedExample() {
  const [anchor, setAnchor] = useState(160)

  return (
    <div className="relative h-[420px] overflow-hidden rounded-shape-md bg-surface-container-low">
      <FloatingPanel
        fixed={false}
        zIndex={10}
        anchors={[100, 220, 360]}
        anchor={anchor}
        onAnchorChange={setAnchor}
      >
        <div className="flex flex-col gap-2 py-2 text-sm text-on-surface">
          <span>Current anchor height: {Math.floor(anchor)}px</span>
          <span>Drag the header handle to snap between 100 / 220 / 360.</span>
        </div>
      </FloatingPanel>
    </div>
  )
}`,
        },
        {
          title: 'Custom Header and Header-Only Dragging',
          code: `import { FloatingPanel } from '@clencat/varlet-react'

export default function FloatingPanelHeaderExample() {
  return (
    <div className="relative h-[360px] overflow-hidden rounded-shape-md bg-surface-container-low">
      <FloatingPanel
        fixed={false}
        zIndex={10}
        anchors={[120, 280]}
        defaultAnchor={120}
        contentDraggable={false}
        safeArea
        header={
          <div className="flex h-full items-center gap-2 text-sm font-medium text-on-surface-ink">
            <span className="h-1 w-8 rounded-shape-full bg-outline" aria-hidden="true" />
            <span>Recent items</span>
          </div>
        }
      >
        <div className="flex flex-col gap-2 text-sm text-on-surface">
          <span>Only the header drags; the content area scrolls independently.</span>
        </div>
      </FloatingPanel>
    </div>
  )
}`,
        },
      ],
    },
  },
  dialog: {
    title: 'Dialog',
    zh: {
      summary:
        '`Dialog` 提供 MD3 确认/提示对话框，支持扁平声明式属性、`dialog.open()` 命令式 Promise 调用以及基于 Base UI 原语的 `Dialog.Root` 复合写法。',
      notes: [
        '扁平模式：`open` / `defaultOpen`（默认 `false`）/ `onOpenChange` 控制显隐；`title` 未传时使用语言包 `dialogTitle`，传 `null` 或 `""` 隐藏；`message` 为正文；`messageAlign` 可选 `"left"` / `"center"` / `"right"`，默认 `"left"`；`children` 渲染在正文下方。',
        '按钮与交互：`confirmButton` / `cancelButton` 默认 `true`，`confirmButtonText` / `cancelButtonText` 未传时使用语言包文案，`confirmButtonProps` / `cancelButtonProps` 透传给内部 `<Button />`；`showCloseButton` 默认 `false`；`overlay` 默认 `true`；`lockScroll` 默认 `true`；`closeOnClickOverlay` / `closeOnEscape` 默认 `true`；`modal` 默认 `true`，支持 `boolean | "trap-focus"`（当 `modal={true}` 且 `lockScroll={false}` 时内部使用 `"trap-focus"`）。',
        '回调：`onConfirm` / `onCancel` 分别在确认、取消时触发；`onClose` 仅在右上角关闭按钮、遮罩或 Escape 关闭时触发；`onClickOverlay` / `onKeyEscape` 在对应交互时触发；`onOpenChangeComplete(open)`、`onOpened`、`onClosed` 在动画完成后触发。`classNames` 支持 `backdrop` / `viewport` / `popup` / `closeButton` / `title` / `message` / `actions`；`className`、`style`、`dialogStyle` 与 `width`（数字自动转 px）作用于弹窗表面，`overlayStyle` 作用于遮罩。',
        '`onBeforeClose(action, done)` 在关闭前拦截，`action` 为 `"confirm" | "cancel" | "close"`：返回 `false`（或解析为 `false` 的 Promise）阻止关闭；返回 `true` / `undefined` 继续；若函数声明了第二个参数 `done`，则关闭会等待 `done()` 被调用。',
        '命令式 API `dialog` 提供 `open(options | string)`（返回 `Promise<DialogAction>`，字符串等价 `{ message }`）、`close()`、`setDefaultOptions()`、`resetDefaultOptions()`；`DialogOptions` 省略 `open` / `defaultOpen` / `onOpenChange`，也支持 `onBeforeClose`。',
        '复合模式：`Dialog.Root` / `Dialog.Trigger` / `Dialog.Portal` / `Dialog.Viewport` / `Dialog.Backdrop` / `Dialog.Popup` / `Dialog.Title` / `Dialog.Description` / `Dialog.Close` 透传或封装 `@base-ui/react/dialog`，`Dialog.Portal` 默认挂载到最近 Provider 的 portal 容器；`Dialog.Trigger` / `Dialog.Close` 使用 `render` 组合自定义元素。',
        '`<VarletProvider>` 通过 `host-registry` 按需挂载命令式宿主；在手动 CSS 按需引入模式下，必须同时引入 `styles/dialog.css` 与 `styles/provider.css`，且不要重复挂载 `DialogHost` 组件。',
      ],
      examples: [
        {
          title: '扁平声明式对话框',
          code: `import { useState } from 'react'
import { Button, Dialog } from '@clencat/varlet-react'

export default function DialogFlatExample() {
  const [open, setOpen] = useState(false)
  const [result, setResult] = useState('')

  return (
    <div className="flex flex-col items-start gap-3">
      <Button color="primary" onClick={() => setOpen(true)}>
        打开对话框
      </Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="发布更改？"
        message="发布后所有成员都能看到最新内容。"
        messageAlign="center"
        showCloseButton
        confirmButtonText="发布"
        cancelButtonText="稍后"
        confirmButtonProps={{ color: 'primary', variant: 'filled' }}
        cancelButtonProps={{ color: 'primary', variant: 'text' }}
        onConfirm={() => setResult('confirmed')}
        onCancel={() => setResult('cancelled')}
        onClose={() => setResult('closed')}
      >
        <p className="mt-3 text-sm text-on-surface-variant">发布后仍然可以继续编辑。</p>
      </Dialog>
      {result ? <span className="text-sm text-on-surface-variant">结果：{result}</span> : null}
    </div>
  )
}`,
        },
        {
          title: '命令式 dialog.open() 与 onBeforeClose(action, done)',
          code: `import { useState } from 'react'
import { Button, VarletProvider, dialog } from '@clencat/varlet-react'

export default function DialogImperativeExample() {
  const [result, setResult] = useState('')

  async function handleOpen(): Promise<void> {
    const action = await dialog.open({
      title: '删除草稿？',
      message: '删除后无法恢复。',
      confirmButtonText: '删除',
      confirmButtonProps: { color: 'danger', variant: 'filled' },
      onBeforeClose: (nextAction, done) => {
        if (nextAction === 'confirm') {
          window.setTimeout(() => done(), 600)
          return
        }
        done()
      },
    })
    setResult(action)
  }

  return (
    <VarletProvider>
      <div className="flex flex-col items-start gap-3">
        <Button color="danger" onClick={handleOpen}>
          打开命令式对话框
        </Button>
        {result ? <span className="text-sm text-on-surface-variant">结果：{result}</span> : null}
      </div>
    </VarletProvider>
  )
}`,
        },
        {
          title: '复合模式 Dialog.Root 与子部件',
          code: `import { Button, Dialog } from '@clencat/varlet-react'

export default function DialogCompoundExample() {
  return (
    <Dialog.Root>
      <Dialog.Trigger
        render={
          <Button color="primary" variant="outlined">
            打开复合对话框
          </Button>
        }
      />
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Viewport className="fixed inset-0 z-[var(--z-overlay)] flex items-center justify-center p-6">
          <Dialog.Popup className="p-6">
            <Dialog.Title>自定义对话框</Dialog.Title>
            <Dialog.Description className="mt-2 text-sm text-on-surface-variant">
              使用 Dialog.Root、Dialog.Portal、Dialog.Viewport 等子部件自由组合内容。
            </Dialog.Description>
            <div className="mt-5 flex justify-end">
              <Dialog.Close
                render={
                  <Button variant="text" color="primary">
                    关闭
                  </Button>
                }
              />
            </div>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Dialog` provides Material Design 3 confirmation and message dialogs through flat declarative props, a `dialog.open()` imperative Promise API, and a Base UI based `Dialog.Root` compound API.',
      notes: [
        'Flat mode: `open` / `defaultOpen` (default `false`) / `onOpenChange` control visibility. When `title` is omitted it uses the locale `dialogTitle`; pass `null` or `""` to hide it. `message` is the body, `messageAlign` accepts `"left"` / `"center"` / `"right"` and defaults to `"left"`, and `children` renders below the message.',
        'Buttons and interaction: `confirmButton` and `cancelButton` default to `true`. `confirmButtonText` / `cancelButtonText` fall back to locale text, and `confirmButtonProps` / `cancelButtonProps` are forwarded to the internal `<Button />`. `showCloseButton` defaults to `false`, `overlay` to `true`, `lockScroll` to `true`, and `closeOnClickOverlay` / `closeOnEscape` to `true`. `modal` defaults to `true` and accepts `boolean | "trap-focus"` (when `modal={true}` and `lockScroll={false}`, `"trap-focus"` is used internally).',
        'Callbacks: `onConfirm` / `onCancel` fire on confirm and cancel. `onClose` fires only when closed via the top-right close button, backdrop, or Escape. `onClickOverlay` / `onKeyEscape` fire for those interactions. `onOpenChangeComplete(open)`, `onOpened`, and `onClosed` fire after animations finish. `classNames` supports `backdrop` / `viewport` / `popup` / `closeButton` / `title` / `message` / `actions`. `className`, `style`, `dialogStyle`, and `width` (numbers become px) apply to the popup surface, while `overlayStyle` applies to the backdrop.',
        '`onBeforeClose(action, done)` intercepts closing, where `action` is `"confirm" | "cancel" | "close"`. Return `false` (or a Promise resolving to `false`) to prevent closing, return `true` / `undefined` to proceed, or declare the second `done` parameter to delay closing until `done()` is called.',
        'The `dialog` imperative API exposes `open(options | string)` (resolving `Promise<DialogAction>`; a string is shorthand for `{ message }`), `close()`, `setDefaultOptions()`, and `resetDefaultOptions()`. `DialogOptions` omits `open` / `defaultOpen` / `onOpenChange` and also supports `onBeforeClose`.',
        'Compound mode: `Dialog.Root` / `Dialog.Trigger` / `Dialog.Portal` / `Dialog.Viewport` / `Dialog.Backdrop` / `Dialog.Popup` / `Dialog.Title` / `Dialog.Description` / `Dialog.Close` pass through or wrap `@base-ui/react/dialog`. `Dialog.Portal` mounts into the nearest provider portal container by default, and `Dialog.Trigger` / `Dialog.Close` compose custom elements through `render`.',
        '`<VarletProvider>` mounts imperative hosts on demand via `host-registry`. In manual CSS tree-shaking mode you MUST import `styles/dialog.css` alongside `styles/provider.css`, and do NOT mount duplicate `DialogHost` components.',
      ],
      examples: [
        {
          title: 'Flat Declarative Dialog',
          code: `import { useState } from 'react'
import { Button, Dialog } from '@clencat/varlet-react'

export default function DialogFlatExample() {
  const [open, setOpen] = useState(false)
  const [result, setResult] = useState('')

  return (
    <div className="flex flex-col items-start gap-3">
      <Button color="primary" onClick={() => setOpen(true)}>
        Open dialog
      </Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Publish changes?"
        message="Everyone will see the latest content after publishing."
        messageAlign="center"
        showCloseButton
        confirmButtonText="Publish"
        cancelButtonText="Later"
        confirmButtonProps={{ color: 'primary', variant: 'filled' }}
        cancelButtonProps={{ color: 'primary', variant: 'text' }}
        onConfirm={() => setResult('confirmed')}
        onCancel={() => setResult('cancelled')}
        onClose={() => setResult('closed')}
      >
        <p className="mt-3 text-sm text-on-surface-variant">You can keep editing after publishing.</p>
      </Dialog>
      {result ? <span className="text-sm text-on-surface-variant">Result: {result}</span> : null}
    </div>
  )
}`,
        },
        {
          title: 'Imperative dialog.open() with onBeforeClose(action, done)',
          code: `import { useState } from 'react'
import { Button, VarletProvider, dialog } from '@clencat/varlet-react'

export default function DialogImperativeExample() {
  const [result, setResult] = useState('')

  async function handleOpen(): Promise<void> {
    const action = await dialog.open({
      title: 'Delete draft?',
      message: 'This action cannot be undone.',
      confirmButtonText: 'Delete',
      confirmButtonProps: { color: 'danger', variant: 'filled' },
      onBeforeClose: (nextAction, done) => {
        if (nextAction === 'confirm') {
          window.setTimeout(() => done(), 600)
          return
        }
        done()
      },
    })
    setResult(action)
  }

  return (
    <VarletProvider>
      <div className="flex flex-col items-start gap-3">
        <Button color="danger" onClick={handleOpen}>
          Open imperative dialog
        </Button>
        {result ? <span className="text-sm text-on-surface-variant">Result: {result}</span> : null}
      </div>
    </VarletProvider>
  )
}`,
        },
        {
          title: 'Compound Dialog.Root and Subparts',
          code: `import { Button, Dialog } from '@clencat/varlet-react'

export default function DialogCompoundExample() {
  return (
    <Dialog.Root>
      <Dialog.Trigger
        render={
          <Button color="primary" variant="outlined">
            Open compound dialog
          </Button>
        }
      />
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Viewport className="fixed inset-0 z-[var(--z-overlay)] flex items-center justify-center p-6">
          <Dialog.Popup className="p-6">
            <Dialog.Title>Custom dialog</Dialog.Title>
            <Dialog.Description className="mt-2 text-sm text-on-surface-variant">
              Compose content freely with Dialog.Root, Dialog.Portal, Dialog.Viewport, and the other subparts.
            </Dialog.Description>
            <div className="mt-5 flex justify-end">
              <Dialog.Close
                render={
                  <Button variant="text" color="primary">
                    Close
                  </Button>
                }
              />
            </div>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}`,
        },
      ],
    },
  },
  'pull-refresh': {
    title: 'PullRefresh',
    zh: {
      summary:
        '`PullRefresh` 是基于 Pointer Events 的下拉刷新容器，使用 GPU `translate3d` 跟手反馈，并在松手超过阈值时触发刷新。',
      notes: [
        '`refreshing` 默认 `false`，为受控刷新状态；从 `true` 变为 `false` 时会短暂展示成功状态并停留 `successDuration`（默认 `500`ms）后回弹。由下拉手势触发 `onRefresh()` 时，父组件需要把 `refreshing` 设为 `true`。',
        '`headHeight` 默认 `56`（刷新头部高度 px）；`pullDistance` 下拉触发阈值，未传时默认等于 `headHeight`；`animationDuration` 默认 `300`（数字毫秒或 CSS 时间字符串）；`disabled` 默认 `false`。',
        '只有滚动容器位于顶部（`scrollTop <= 0`）时才允许下拉；默认检查最近的滚动祖先，也可通过 `target` 传入 CSS 选择器、元素或返回 `HTMLElement | Window | null` 的函数。',
        '默认文案为英文 `"Pull down to refresh"` / `"Release to refresh"` / `"Refreshing..."` / `"Refreshed"`，可通过 `pullingText` / `loosingText` / `loadingText` / `successText` 传入任意 `ReactNode`。根元素暴露 `data-status` 属性，取值为 `"idle" | "pulling" | "loosing" | "loading" | "success"`；`ref` 指向根 `div`。',
      ],
      examples: [
        {
          title: '受控刷新列表',
          code: `import { useState } from 'react'
import { PullRefresh } from '@clencat/varlet-react'

export default function PullRefreshBasicExample() {
  const [refreshing, setRefreshing] = useState(false)
  const [items, setItems] = useState(['列表项 1', '列表项 2', '列表项 3'])

  function handleRefresh(): void {
    setRefreshing(true)
    window.setTimeout(() => {
      setItems((prev) => ['新的列表项', ...prev])
      setRefreshing(false)
    }, 1200)
  }

  return (
    <div className="h-64 overflow-y-auto rounded-shape-md bg-surface">
      <PullRefresh
        refreshing={refreshing}
        onRefresh={handleRefresh}
        successDuration={600}
        pullingText="下拉刷新..."
        loosingText="释放刷新..."
        loadingText="刷新中..."
        successText="刷新成功"
      >
        <div className="flex flex-col gap-2 p-4">
          {items.map((item) => (
            <div
              key={item}
              className="rounded-shape-sm bg-surface-container-high px-3 py-2 text-sm text-on-surface"
            >
              {item}
            </div>
          ))}
        </div>
      </PullRefresh>
    </div>
  )
}`,
        },
        {
          title: '指定滚动容器与自定义参数',
          code: `import { useState } from 'react'
import { PullRefresh } from '@clencat/varlet-react'

export default function PullRefreshTargetExample() {
  const [refreshing, setRefreshing] = useState(false)

  function handleRefresh(): void {
    setRefreshing(true)
    window.setTimeout(() => setRefreshing(false), 900)
  }

  return (
    <div id="local-scroll" className="h-64 overflow-y-auto rounded-shape-md bg-surface">
      <PullRefresh
        refreshing={refreshing}
        onRefresh={handleRefresh}
        target="#local-scroll"
        headHeight={64}
        pullDistance={80}
        animationDuration={250}
      >
        <div className="flex flex-col gap-2 p-4 text-sm text-on-surface">
          {Array.from({ length: 20 }, (_, index) => (
            <div key={index} className="rounded-shape-sm bg-surface-container-high px-3 py-2">
              列表项 {index + 1}
            </div>
          ))}
        </div>
      </PullRefresh>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`PullRefresh` is a Pointer Events pull-to-refresh container with GPU-accelerated `translate3d` feedback that triggers a refresh when released past the threshold.',
      notes: [
        '`refreshing` defaults to `false` and is the controlled refresh state. Transitioning from `true` to `false` briefly shows the success state for `successDuration` (default `500`ms) before snapping back. When the gesture calls `onRefresh()`, the parent should set `refreshing` to `true`.',
        '`headHeight` defaults to `56` (refresh header height in px). `pullDistance` is the pull threshold in pixels and defaults to `headHeight` when omitted. `animationDuration` defaults to `300` (milliseconds or a CSS duration string), and `disabled` defaults to `false`.',
        'Pulling is only enabled when the scroll container is at the top (`scrollTop <= 0`). The nearest scrollable ancestor is checked by default; pass a CSS selector, element, or function returning `HTMLElement | Window | null` as `target` to override it.',
        'Default texts are `"Pull down to refresh"` / `"Release to refresh"` / `"Refreshing..."` / `"Refreshed"`. Override them with any `ReactNode` through `pullingText` / `loosingText` / `loadingText` / `successText`. The root exposes `data-status` with values `"idle" | "pulling" | "loosing" | "loading" | "success"`, and `ref` points to the root `div`.',
      ],
      examples: [
        {
          title: 'Controlled Refresh List',
          code: `import { useState } from 'react'
import { PullRefresh } from '@clencat/varlet-react'

export default function PullRefreshBasicExample() {
  const [refreshing, setRefreshing] = useState(false)
  const [items, setItems] = useState(['Item 1', 'Item 2', 'Item 3'])

  function handleRefresh(): void {
    setRefreshing(true)
    window.setTimeout(() => {
      setItems((prev) => ['New item', ...prev])
      setRefreshing(false)
    }, 1200)
  }

  return (
    <div className="h-64 overflow-y-auto rounded-shape-md bg-surface">
      <PullRefresh
        refreshing={refreshing}
        onRefresh={handleRefresh}
        successDuration={600}
        pullingText="Pull down to refresh..."
        loosingText="Release to refresh..."
        loadingText="Refreshing..."
        successText="Refreshed"
      >
        <div className="flex flex-col gap-2 p-4">
          {items.map((item) => (
            <div
              key={item}
              className="rounded-shape-sm bg-surface-container-high px-3 py-2 text-sm text-on-surface"
            >
              {item}
            </div>
          ))}
        </div>
      </PullRefresh>
    </div>
  )
}`,
        },
        {
          title: 'Custom Scroll Target and Options',
          code: `import { useState } from 'react'
import { PullRefresh } from '@clencat/varlet-react'

export default function PullRefreshTargetExample() {
  const [refreshing, setRefreshing] = useState(false)

  function handleRefresh(): void {
    setRefreshing(true)
    window.setTimeout(() => setRefreshing(false), 900)
  }

  return (
    <div id="local-scroll" className="h-64 overflow-y-auto rounded-shape-md bg-surface">
      <PullRefresh
        refreshing={refreshing}
        onRefresh={handleRefresh}
        target="#local-scroll"
        headHeight={64}
        pullDistance={80}
        animationDuration={250}
      >
        <div className="flex flex-col gap-2 p-4 text-sm text-on-surface">
          {Array.from({ length: 20 }, (_, index) => (
            <div key={index} className="rounded-shape-sm bg-surface-container-high px-3 py-2">
              Item {index + 1}
            </div>
          ))}
        </div>
      </PullRefresh>
    </div>
  )
}`,
        },
      ],
    },
  },
  overlay: {
    title: 'Overlay',
    zh: {
      summary:
        '`Overlay` 是独立的全屏遮罩层，可承载自定义内容并处理遮罩点击、Escape 关闭与滚动锁定，默认通过 Portal 挂载到最近 Provider 的 portal 容器。',
      notes: [
        '`open` / `defaultOpen`（默认 `false`）/ `onOpenChange` 控制显隐；`zIndex` 默认 `1000`；`lockScroll` 默认 `true`；`closeOnClick` 默认 `true`；`closeOnKeyEscape` 默认 `true`。',
        '点击遮罩会先调用 `onClick`，若事件未 `preventDefault()` 且 `closeOnClick` 为 `true` 则关闭；`children` 会渲染在内部内容容器中并阻止点击冒泡到遮罩，因此点击内容不会触发关闭。',
        '按下 Escape 时调用 `onKeyEscape`，并在 `closeOnKeyEscape` 为 `true` 时关闭；`className` / `style` 作用于遮罩根元素，`style` 会合并并覆盖 `zIndex`。`ref` 指向遮罩根元素。',
        '组件使用 `createPortal` 挂载到最近 `<VarletProvider>` / `<StyleProvider>` 的 portal 容器，没有 Provider 时挂载到 `document.body`。',
      ],
      examples: [
        {
          title: '受控遮罩与内容卡片',
          code: `import { useState } from 'react'
import { Button, Overlay } from '@clencat/varlet-react'

export default function OverlayContentExample() {
  const [open, setOpen] = useState(false)
  const [clicks, setClicks] = useState(0)

  return (
    <div className="flex flex-col items-start gap-3">
      <Button color="primary" onClick={() => setOpen(true)}>
        打开遮罩
      </Button>
      <span className="text-sm text-on-surface-variant">遮罩点击次数：{clicks}</span>
      <Overlay
        open={open}
        onOpenChange={setOpen}
        zIndex={1200}
        onClick={() => setClicks((count) => count + 1)}
      >
        <div className="w-72 rounded-shape-lg bg-surface-container-high p-5 shadow-elevation-3">
          <h3 className="text-base font-medium text-on-surface-ink">提示</h3>
          <p className="mt-1 text-sm text-on-surface-variant">
            点击遮罩空白处可以关闭，点击卡片内容不会关闭。
          </p>
          <Button className="mt-4" variant="tonal" onClick={() => setOpen(false)}>
            关闭
          </Button>
        </div>
      </Overlay>
    </div>
  )
}`,
        },
        {
          title: '禁用遮罩点击与 Escape 回调',
          code: `import { useState } from 'react'
import { Button, Overlay } from '@clencat/varlet-react'

export default function OverlayOptionsExample() {
  const [open, setOpen] = useState(false)
  const [escaped, setEscaped] = useState(0)

  return (
    <div className="flex flex-col items-start gap-3">
      <Button variant="tonal" onClick={() => setOpen(true)}>
        打开遮罩
      </Button>
      <span className="text-sm text-on-surface-variant">
        按 Escape 次数：{escaped}
      </span>
      <Overlay
        open={open}
        onOpenChange={setOpen}
        closeOnClick={false}
        lockScroll={false}
        onKeyEscape={() => setEscaped((count) => count + 1)}
      >
        <div className="rounded-shape-lg bg-surface-container-high p-5 shadow-elevation-3">
          <p className="text-sm text-on-surface">此遮罩不能通过点击空白处关闭。</p>
          <Button className="mt-4" size="small" variant="tonal" onClick={() => setOpen(false)}>
            关闭
          </Button>
        </div>
      </Overlay>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Overlay` is a standalone full-screen backdrop that can host custom content and handle backdrop clicks, Escape dismissal, and scroll locking. It portals into the nearest provider portal container by default.',
      notes: [
        '`open` / `defaultOpen` (default `false`) / `onOpenChange` control visibility. `zIndex` defaults to `1000`, `lockScroll` to `true`, `closeOnClick` to `true`, and `closeOnKeyEscape` to `true`.',
        'Clicking the backdrop calls `onClick` first; if the event is not `preventDefault()`ed and `closeOnClick` is `true`, the overlay closes. `children` renders inside an internal content wrapper that stops click propagation, so clicking the content does not close the overlay.',
        'Pressing Escape calls `onKeyEscape` and closes when `closeOnKeyEscape` is `true`. `className` / `style` apply to the backdrop root, and `style` merges over `zIndex`. `ref` points to the backdrop root element.',
        'The component uses `createPortal` to mount into the nearest `<VarletProvider>` / `<StyleProvider>` portal container, or `document.body` when outside any provider.',
      ],
      examples: [
        {
          title: 'Controlled Overlay with Content Card',
          code: `import { useState } from 'react'
import { Button, Overlay } from '@clencat/varlet-react'

export default function OverlayContentExample() {
  const [open, setOpen] = useState(false)
  const [clicks, setClicks] = useState(0)

  return (
    <div className="flex flex-col items-start gap-3">
      <Button color="primary" onClick={() => setOpen(true)}>
        Open overlay
      </Button>
      <span className="text-sm text-on-surface-variant">Backdrop clicks: {clicks}</span>
      <Overlay
        open={open}
        onOpenChange={setOpen}
        zIndex={1200}
        onClick={() => setClicks((count) => count + 1)}
      >
        <div className="w-72 rounded-shape-lg bg-surface-container-high p-5 shadow-elevation-3">
          <h3 className="text-base font-medium text-on-surface-ink">Notice</h3>
          <p className="mt-1 text-sm text-on-surface-variant">
            Click the empty backdrop to close; clicking the card content does not close it.
          </p>
          <Button className="mt-4" variant="tonal" onClick={() => setOpen(false)}>
            Close
          </Button>
        </div>
      </Overlay>
    </div>
  )
}`,
        },
        {
          title: 'Disable Backdrop Click and Handle Escape',
          code: `import { useState } from 'react'
import { Button, Overlay } from '@clencat/varlet-react'

export default function OverlayOptionsExample() {
  const [open, setOpen] = useState(false)
  const [escaped, setEscaped] = useState(0)

  return (
    <div className="flex flex-col items-start gap-3">
      <Button variant="tonal" onClick={() => setOpen(true)}>
        Open overlay
      </Button>
      <span className="text-sm text-on-surface-variant">
        Escape key count: {escaped}
      </span>
      <Overlay
        open={open}
        onOpenChange={setOpen}
        closeOnClick={false}
        lockScroll={false}
        onKeyEscape={() => setEscaped((count) => count + 1)}
      >
        <div className="rounded-shape-lg bg-surface-container-high p-5 shadow-elevation-3">
          <p className="text-sm text-on-surface">This overlay cannot close by clicking the backdrop.</p>
          <Button className="mt-4" size="small" variant="tonal" onClick={() => setOpen(false)}>
            Close
          </Button>
        </div>
      </Overlay>
    </div>
  )
}`,
        },
      ],
    },
  },
  popup: {
    title: 'Popup',
    zh: {
      summary:
        '`Popup` 是通用弹出层容器，基于 `@base-ui/react/dialog` 实现 Portal、焦点管理、遮罩与进出场动画，支持五个弹出位置与安全区适配。',
      notes: [
        '`open` / `defaultOpen`（默认 `false`）/ `onOpenChange` 控制显隐；`position` 可选 `"center"` / `"top"` / `"bottom"` / `"left"` / `"right"`，默认 `"center"`；`overlay` 默认 `true`；`lockScroll` 默认 `true`（为 `false` 时仍保留焦点陷阱）；`defaultStyle` 默认 `true`，关闭后不应用默认 MD3 背景/阴影/圆角。',
        '`closeOnClickOverlay` / `closeOnEscape` 默认 `true`；`safeArea` 默认 `false`（按 `position` 应用对应方向安全区内边距）；`safeAreaTop` 默认 `false`（仅应用顶部安全区）；`zIndex` 同时作用于遮罩、视口与弹层表面。',
        '`container` 指定 Portal 挂载元素，默认使用最近 `<VarletProvider>` / `<StyleProvider>` 的 portal 容器或 `document.body`；`className` / `style` 作用于弹层表面，`overlayStyle` 作用于遮罩，`classNames` 支持 `backdrop` / `popup` 槽位。',
        '`onOpened` / `onClosed` 在动画完成后触发，`onOpenChangeComplete(open)` 在所有开关完成时触发；`onClickOverlay` 在遮罩被点击时触发，`onKeyEscape` 在按下 Escape 时触发。`ref` 指向弹层表面元素。',
      ],
      examples: [
        {
          title: '底部弹出层与安全区',
          code: `import { useState } from 'react'
import { Button, Popup } from '@clencat/varlet-react'

export default function PopupBottomExample() {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex flex-col items-start gap-3">
      <Button color="primary" onClick={() => setOpen(true)}>
        打开底部弹层
      </Button>
      <Popup
        open={open}
        onOpenChange={setOpen}
        position="bottom"
        safeArea
        className="w-full max-w-md p-0"
      >
        <div className="p-5">
          <h3 className="text-base font-medium text-on-surface-ink">底部弹出层</h3>
          <p className="mt-2 text-sm text-on-surface-variant">
            点击遮罩、按 Escape 或点击下方按钮均可关闭。
          </p>
          <Button className="mt-4" onClick={() => setOpen(false)}>
            关闭
          </Button>
        </div>
      </Popup>
    </div>
  )
}`,
        },
        {
          title: '顶部位置、遮罩样式与事件',
          code: `import { useState } from 'react'
import { Button, Popup } from '@clencat/varlet-react'

export default function PopupTopExample() {
  const [open, setOpen] = useState(false)
  const [overlayClicks, setOverlayClicks] = useState(0)

  return (
    <div className="flex flex-col items-start gap-3">
      <Button variant="tonal" color="primary" onClick={() => setOpen(true)}>
        打开顶部弹层
      </Button>
      <span className="text-sm text-on-surface-variant">遮罩点击次数：{overlayClicks}</span>
      <Popup
        open={open}
        onOpenChange={setOpen}
        position="top"
        safeAreaTop
        overlayStyle={{ backgroundColor: 'rgba(0, 0, 0, 0.32)' }}
        onClickOverlay={() => setOverlayClicks((count) => count + 1)}
        onOpened={() => setOverlayClicks(0)}
      >
        <div className="p-5">
          <p className="text-sm text-on-surface">顶部弹层内容。</p>
          <Button className="mt-4" variant="tonal" onClick={() => setOpen(false)}>
            关闭
          </Button>
        </div>
      </Popup>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Popup` is a general-purpose popup layer built on `@base-ui/react/dialog`, providing portal mounting, focus management, backdrop, enter/exit animations, five placements, and safe-area support.',
      notes: [
        '`open` / `defaultOpen` (default `false`) / `onOpenChange` control visibility. `position` accepts `"center"` / `"top"` / `"bottom"` / `"left"` / `"right"` and defaults to `"center"`. `overlay` defaults to `true`, `lockScroll` to `true` (when `false`, focus trapping remains active), and `defaultStyle` to `true` (disable it to skip default MD3 background, elevation, and corners).',
        '`closeOnClickOverlay` and `closeOnEscape` default to `true`. `safeArea` defaults to `false` and applies safe-area padding matching `position`; `safeAreaTop` defaults to `false` and applies top safe-area padding only. `zIndex` applies to the backdrop, viewport, and popup surface.',
        '`container` sets the portal mount element and defaults to the nearest `<VarletProvider>` / `<StyleProvider>` portal container or `document.body`. `className` / `style` apply to the popup surface, `overlayStyle` applies to the backdrop, and `classNames` supports `backdrop` / `popup` slots.',
        '`onOpened` / `onClosed` fire after animations finish, and `onOpenChangeComplete(open)` fires whenever open state settles. `onClickOverlay` fires when the backdrop is clicked, and `onKeyEscape` fires on Escape. `ref` points to the popup surface element.',
      ],
      examples: [
        {
          title: 'Bottom Popup with Safe Area',
          code: `import { useState } from 'react'
import { Button, Popup } from '@clencat/varlet-react'

export default function PopupBottomExample() {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex flex-col items-start gap-3">
      <Button color="primary" onClick={() => setOpen(true)}>
        Open bottom popup
      </Button>
      <Popup
        open={open}
        onOpenChange={setOpen}
        position="bottom"
        safeArea
        className="w-full max-w-md p-0"
      >
        <div className="p-5">
          <h3 className="text-base font-medium text-on-surface-ink">Bottom popup</h3>
          <p className="mt-2 text-sm text-on-surface-variant">
            Close it by clicking the backdrop, pressing Escape, or using the button below.
          </p>
          <Button className="mt-4" onClick={() => setOpen(false)}>
            Close
          </Button>
        </div>
      </Popup>
    </div>
  )
}`,
        },
        {
          title: 'Top Position, Overlay Style, and Events',
          code: `import { useState } from 'react'
import { Button, Popup } from '@clencat/varlet-react'

export default function PopupTopExample() {
  const [open, setOpen] = useState(false)
  const [overlayClicks, setOverlayClicks] = useState(0)

  return (
    <div className="flex flex-col items-start gap-3">
      <Button variant="tonal" color="primary" onClick={() => setOpen(true)}>
        Open top popup
      </Button>
      <span className="text-sm text-on-surface-variant">Backdrop clicks: {overlayClicks}</span>
      <Popup
        open={open}
        onOpenChange={setOpen}
        position="top"
        safeAreaTop
        overlayStyle={{ backgroundColor: 'rgba(0, 0, 0, 0.32)' }}
        onClickOverlay={() => setOverlayClicks((count) => count + 1)}
        onOpened={() => setOverlayClicks(0)}
      >
        <div className="p-5">
          <p className="text-sm text-on-surface">Top popup content.</p>
          <Button className="mt-4" variant="tonal" onClick={() => setOpen(false)}>
            Close
          </Button>
        </div>
      </Popup>
    </div>
  )
}`,
        },
      ],
    },
  },
  menu: {
    title: 'Menu',
    zh: {
      summary:
        '`Menu` 基于 `@base-ui/react/menu` 封装，只提供复合模式：`Menu.Root` / `Menu.Trigger` / `Menu.Portal` / `Menu.Positioner` / `Menu.Popup` / `Menu.Item` / `Menu.Separator` / `Menu.Group` / `Menu.GroupLabel`。',
      notes: [
        '`Menu.Positioner` 的 `sideOffset` 默认 `6`，其余 `side` / `align` 等属性透传 Base UI Positioner；`Menu.Popup` 的 `radius` 可选 `"normal"`（4px）或 `"large"`（16px），默认 `"normal"`，其余属性透传 Base UI Popup。',
        '`Menu.Item` 在 Base UI MenuItem 基础上支持 `icon`（标签前的可选图标节点）与 `danger`（默认 `false`，危险操作样式）；`disabled` / `onClick` 等 Base UI 属性透传。',
        '`Menu.Root` / `Menu.Trigger` 直接使用 Base UI 原语：`Root` 支持 `open` / `defaultOpen` / `onOpenChange` / `disabled` 等受控属性，`Trigger` 通过 `render` 组合自定义触发元素。`Menu.Portal` 支持 `container` 覆盖，默认挂载到最近 Provider 的 portal 容器。',
        '`Menu.Separator` / `Menu.Group` / `Menu.GroupLabel` 分别封装 Base UI Separator、Group 与 GroupLabel，便于分组与分隔菜单项。',
      ],
      examples: [
        {
          title: '基础菜单、图标与危险项',
          code: `import { Button, Menu } from '@clencat/varlet-react'

export default function MenuBasicExample() {
  return (
    <Menu.Root>
      <Menu.Trigger render={<Button color="primary">操作菜单</Button>} />
      <Menu.Portal>
        <Menu.Positioner side="bottom" align="start" sideOffset={8}>
          <Menu.Popup radius="large">
            <Menu.Item icon={<span aria-hidden="true">★</span>}>收藏</Menu.Item>
            <Menu.Item>复制</Menu.Item>
            <Menu.Separator />
            <Menu.Item danger>删除</Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}`,
        },
        {
          title: '分组与受控打开状态',
          code: `import { useState } from 'react'
import { Button, Menu } from '@clencat/varlet-react'

export default function MenuGroupedExample() {
  const [open, setOpen] = useState(false)

  return (
    <Menu.Root open={open} onOpenChange={setOpen}>
      <Menu.Trigger render={<Button variant="tonal">偏好设置</Button>} />
      <Menu.Portal>
        <Menu.Positioner align="end">
          <Menu.Popup>
            <Menu.Group>
              <Menu.GroupLabel>账户</Menu.GroupLabel>
              <Menu.Item onClick={() => setOpen(false)}>个人资料</Menu.Item>
              <Menu.Item onClick={() => setOpen(false)}>设置</Menu.Item>
            </Menu.Group>
            <Menu.Separator />
            <Menu.Item danger onClick={() => setOpen(false)}>
              退出登录
            </Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Menu` wraps `@base-ui/react/menu` and exposes only the compound API: `Menu.Root` / `Menu.Trigger` / `Menu.Portal` / `Menu.Positioner` / `Menu.Popup` / `Menu.Item` / `Menu.Separator` / `Menu.Group` / `Menu.GroupLabel`.',
      notes: [
        '`Menu.Positioner` defaults `sideOffset` to `6` and passes `side` / `align` and other Base UI Positioner props through. `Menu.Popup` accepts `radius` as `"normal"` (4px) or `"large"` (16px), defaulting to `"normal"`, and forwards other Base UI Popup props.',
        '`Menu.Item` extends Base UI MenuItem with `icon` (optional leading icon node) and `danger` (default `false`, destructive styling). Base UI props such as `disabled` and `onClick` pass through.',
        '`Menu.Root` / `Menu.Trigger` use Base UI primitives directly: `Root` supports controlled props such as `open` / `defaultOpen` / `onOpenChange` / `disabled`, and `Trigger` composes custom trigger elements through `render`. `Menu.Portal` accepts a `container` override and defaults to the nearest provider portal container.',
        '`Menu.Separator` / `Menu.Group` / `Menu.GroupLabel` wrap Base UI Separator, Group, and GroupLabel for grouping and separating menu items.',
      ],
      examples: [
        {
          title: 'Basic Menu with Icon and Danger Item',
          code: `import { Button, Menu } from '@clencat/varlet-react'

export default function MenuBasicExample() {
  return (
    <Menu.Root>
      <Menu.Trigger render={<Button color="primary">Actions</Button>} />
      <Menu.Portal>
        <Menu.Positioner side="bottom" align="start" sideOffset={8}>
          <Menu.Popup radius="large">
            <Menu.Item icon={<span aria-hidden="true">★</span>}>Favorite</Menu.Item>
            <Menu.Item>Duplicate</Menu.Item>
            <Menu.Separator />
            <Menu.Item danger>Delete</Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}`,
        },
        {
          title: 'Grouped Menu with Controlled Open State',
          code: `import { useState } from 'react'
import { Button, Menu } from '@clencat/varlet-react'

export default function MenuGroupedExample() {
  const [open, setOpen] = useState(false)

  return (
    <Menu.Root open={open} onOpenChange={setOpen}>
      <Menu.Trigger render={<Button variant="tonal">Preferences</Button>} />
      <Menu.Portal>
        <Menu.Positioner align="end">
          <Menu.Popup>
            <Menu.Group>
              <Menu.GroupLabel>Account</Menu.GroupLabel>
              <Menu.Item onClick={() => setOpen(false)}>Profile</Menu.Item>
              <Menu.Item onClick={() => setOpen(false)}>Settings</Menu.Item>
            </Menu.Group>
            <Menu.Separator />
            <Menu.Item danger onClick={() => setOpen(false)}>
              Sign out
            </Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}`,
        },
      ],
    },
  },
  'menu-select': {
    title: 'MenuSelect',
    zh: {
      summary:
        '`MenuSelect` 是带触发器的下拉选择菜单，支持单选/多选、值映射、`options` 简写、`MenuOption` 子元素、级联子菜单、滚动长列表与受控开关状态。',
      notes: [
        '`trigger` 必填，作为切换菜单的触发元素；`options` 为 `MenuSelectOptionItem[]`：`label`（必填）、`value`（未传且 `label` 为字符串/数字时回退为 `label`）、`disabled`（默认 `false`）、`icon`、`children`（嵌套子菜单项）。提供 `children` 时优先渲染 `MenuOption`，忽略 `options`。',
        '`value` / `defaultValue` 在单选模式为 `MenuSelectValue`（`string | number`），多选模式为 `MenuSelectValue[]`；`onValueChange(value | value[])` 在值变化时触发，`onSelect(value)` 每次选中项时触发。`multiple` 默认 `false`；`closeOnSelect` 单选默认 `true`、多选默认 `false`。',
        '`placement` 可选 `"bottom"` / `"bottom-start"` / `"bottom-end"` / `"top"` / `"top-start"` / `"top-end"` / `"left"` / `"right"`，默认 `"bottom-start"`；`sideOffset` 默认 `6`；`scrollable` 默认 `false`；`size` 可选 `"mini"` / `"small"` / `"normal"` / `"large"`，默认 `"normal"`；`radius` 可选 `"normal"` / `"large"`，默认 `"normal"`；`elevation` 默认 `true` 并映射为等级 3；`disabled` 默认 `false`。',
        '`open` / `defaultOpen`（默认 `false`）/ `onOpenChange` 控制菜单开关。`className` 应用于弹出菜单容器，`classNames` 支持 `popup` / `option` 槽位。',
        '`MenuOption` 支持 `label`（必填）、`value`、`disabled`（默认 `false`）、`icon`、`className`、`children`（覆盖 `label` 的自定义内容）与 `ref`。',
      ],
      examples: [
        {
          title: 'options 简写与受控单选',
          code: `import { useState } from 'react'
import { Button, MenuSelect } from '@clencat/varlet-react'
import type { MenuSelectValue } from '@clencat/varlet-react'

const OPTIONS = [
  { label: '小号', value: 'sm' },
  { label: '中号', value: 'md' },
  { label: '大号', value: 'lg' },
]

export default function MenuSelectOptionsExample() {
  const [value, setValue] = useState<MenuSelectValue>('md')
  const [selected, setSelected] = useState('')

  return (
    <div className="flex flex-col items-start gap-3">
      <MenuSelect
        options={OPTIONS}
        value={value}
        onValueChange={(next) => {
          if (typeof next === 'string' || typeof next === 'number') {
            setValue(next)
          }
        }}
        onSelect={(next) => setSelected(String(next))}
        trigger={<Button color="primary">当前值：{String(value)}</Button>}
      />
      {selected ? <span className="text-sm text-on-surface-variant">最近选择：{selected}</span> : null}
    </div>
  )
}`,
        },
        {
          title: 'MenuOption 多选与禁用项',
          code: `import { useState } from 'react'
import { Button, MenuOption, MenuSelect } from '@clencat/varlet-react'
import type { MenuSelectValue } from '@clencat/varlet-react'

export default function MenuSelectMultipleExample() {
  const [values, setValues] = useState<MenuSelectValue[]>(['email'])

  return (
    <MenuSelect
      multiple
      closeOnSelect={false}
      scrollable
      value={values}
      onValueChange={(next) => {
        if (Array.isArray(next)) {
          setValues(next)
        }
      }}
      trigger={
        <Button variant="tonal">
          {values.length > 0 ? values.join(', ') : '选择通知方式'}
        </Button>
      }
    >
      <MenuOption label="邮件" value="email" />
      <MenuOption label="短信" value="sms" />
      <MenuOption label="推送" value="push" disabled />
      <MenuOption label="站内信" value="inbox" />
    </MenuSelect>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`MenuSelect` is a trigger-based selection menu supporting single and multiple selection, value mapping, the `options` shorthand, `MenuOption` children, cascading submenus, scrollable long lists, and controlled open state.',
      notes: [
        '`trigger` is required and toggles the menu. `options` is a list of `MenuSelectOptionItem`: `label` (required), `value` (falls back to `label` when `label` is a string or number), `disabled` (default `false`), `icon`, and `children` (nested submenu items). When `children` is provided it renders `MenuOption` items and ignores `options`.',
        'In single mode, `value` / `defaultValue` is a `MenuSelectValue` (`string | number`); in multiple mode it is `MenuSelectValue[]`. `onValueChange(value | value[])` fires when the value changes, and `onSelect(value)` fires whenever an option is selected. `multiple` defaults to `false`; `closeOnSelect` defaults to `true` in single mode and `false` in multiple mode.',
        '`placement` accepts `"bottom"` / `"bottom-start"` / `"bottom-end"` / `"top"` / `"top-start"` / `"top-end"` / `"left"` / `"right"` and defaults to `"bottom-start"`. `sideOffset` defaults to `6`, `scrollable` to `false`, `size` accepts `"mini"` / `"small"` / `"normal"` / `"large"` and defaults to `"normal"`, `radius` accepts `"normal"` / `"large"` and defaults to `"normal"`, `elevation` defaults to `true` and maps to level 3, and `disabled` defaults to `false`.',
        '`open` / `defaultOpen` (default `false`) / `onOpenChange` control the menu. `className` applies to the popup menu container, and `classNames` supports `popup` / `option` slots.',
        '`MenuOption` supports `label` (required), `value`, `disabled` (default `false`), `icon`, `className`, `children` (custom content overriding `label`), and `ref`.',
      ],
      examples: [
        {
          title: 'Options Shorthand and Controlled Single Selection',
          code: `import { useState } from 'react'
import { Button, MenuSelect } from '@clencat/varlet-react'
import type { MenuSelectValue } from '@clencat/varlet-react'

const OPTIONS = [
  { label: 'Small', value: 'sm' },
  { label: 'Medium', value: 'md' },
  { label: 'Large', value: 'lg' },
]

export default function MenuSelectOptionsExample() {
  const [value, setValue] = useState<MenuSelectValue>('md')
  const [selected, setSelected] = useState('')

  return (
    <div className="flex flex-col items-start gap-3">
      <MenuSelect
        options={OPTIONS}
        value={value}
        onValueChange={(next) => {
          if (typeof next === 'string' || typeof next === 'number') {
            setValue(next)
          }
        }}
        onSelect={(next) => setSelected(String(next))}
        trigger={<Button color="primary">Current: {String(value)}</Button>}
      />
      {selected ? (
        <span className="text-sm text-on-surface-variant">Last selected: {selected}</span>
      ) : null}
    </div>
  )
}`,
        },
        {
          title: 'MenuOption Multiple Selection and Disabled Item',
          code: `import { useState } from 'react'
import { Button, MenuOption, MenuSelect } from '@clencat/varlet-react'
import type { MenuSelectValue } from '@clencat/varlet-react'

export default function MenuSelectMultipleExample() {
  const [values, setValues] = useState<MenuSelectValue[]>(['email'])

  return (
    <MenuSelect
      multiple
      closeOnSelect={false}
      scrollable
      value={values}
      onValueChange={(next) => {
        if (Array.isArray(next)) {
          setValues(next)
        }
      }}
      trigger={
        <Button variant="tonal">
          {values.length > 0 ? values.join(', ') : 'Notification channels'}
        </Button>
      }
    >
      <MenuOption label="Email" value="email" />
      <MenuOption label="SMS" value="sms" />
      <MenuOption label="Push" value="push" disabled />
      <MenuOption label="Inbox" value="inbox" />
    </MenuSelect>
  )
}`,
        },
      ],
    },
  },
  tooltip: {
    title: 'Tooltip',
    zh: {
      summary:
        '`Tooltip` 既提供扁平快捷模式（`<Tooltip content="...">触发元素</Tooltip>`），也提供基于 Base UI 的复合模式（`Tooltip.Provider` / `Root` / `Trigger` / `Portal` / `Positioner` / `Popup` / `Arrow`）。',
      notes: [
        '扁平模式属性：`content` 为弹层内容（为空/`null`/`false` 时直接原样返回 `children` 而不渲染触发包裹）；`side` 可选 `"top"` / `"bottom"` / `"left"` / `"right"` 默认 `"top"`；`align` 可选 `"start"` / `"center"` / `"end"` 默认 `"center"`；`sideOffset` 默认 `10`；`delay` 默认 `200`；`disabled` 默认 `false`；`arrow` 默认 `false`。',
        '`color` 可选 `"default"` / `"primary"` / `"info"` / `"success"` / `"warning"` / `"danger"`，默认 `"default"`；`open` / `defaultOpen`（默认 `false`）/ `onOpenChange` 支持受控；`className` 作用于弹层表面，`classNames` 支持 `popup` / `arrow` 槽位。扁平模式内部把触发元素包裹在 `inline-flex` 的 `span` 中。',
        '复合模式：`Tooltip.Provider` 透传 Base UI Provider（如共享 `delay`）；`Tooltip.Root` 透传 Base UI Root；`Tooltip.Trigger` 使用 `render` 组合触发元素；`Tooltip.Portal` 默认挂载到最近 Provider 的 portal 容器并支持 `container` 覆盖。',
        '复合模式：`Tooltip.Positioner` 的 `sideOffset` 默认 `10`；`Tooltip.Popup` 的 `color` 默认 `"default"` 并把颜色上下文传递给内部箭头；`Tooltip.Arrow` 的 `color` 省略时继承最近 `Tooltip.Popup` 的颜色，也可单独覆盖。',
      ],
      examples: [
        {
          title: '扁平快捷模式',
          code: `import { Button, Tooltip } from '@clencat/varlet-react'

export default function TooltipFlatExample() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Tooltip content="保存当前更改" side="top" arrow>
        <Button color="primary">保存</Button>
      </Tooltip>
      <Tooltip content="删除后无法撤销" side="right" align="start" color="danger" delay={100} arrow>
        <Button color="danger" variant="tonal">
          删除
        </Button>
      </Tooltip>
    </div>
  )
}`,
        },
        {
          title: '复合模式 Provider 与子部件',
          code: `import { Button, Tooltip } from '@clencat/varlet-react'

export default function TooltipCompoundExample() {
  return (
    <Tooltip.Provider delay={150}>
      <div className="flex flex-wrap items-center gap-4">
        <Tooltip.Root>
          <Tooltip.Trigger render={<Button variant="tonal">共享延迟</Button>} />
          <Tooltip.Portal>
            <Tooltip.Positioner side="top" align="center" sideOffset={8}>
              <Tooltip.Popup color="primary">
                <Tooltip.Arrow />
                使用 Tooltip.Provider 统一设置延迟
              </Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        </Tooltip.Root>

        <Tooltip.Root>
          <Tooltip.Trigger render={<Button variant="outlined">信息提示</Button>} />
          <Tooltip.Portal>
            <Tooltip.Positioner side="bottom" align="start">
              <Tooltip.Popup color="info">
                <Tooltip.Arrow color="info" />
                箭头颜色可显式覆盖
              </Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        </Tooltip.Root>
      </div>
    </Tooltip.Provider>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Tooltip` offers both a flat shortcut mode (`<Tooltip content="...">trigger</Tooltip>`) and a Base UI compound mode (`Tooltip.Provider` / `Root` / `Trigger` / `Portal` / `Positioner` / `Popup` / `Arrow`).',
      notes: [
        'Flat mode props: `content` is the popup content (when empty, `null`, or `false`, `children` is returned unwrapped without a trigger wrapper). `side` accepts `"top"` / `"bottom"` / `"left"` / `"right"` and defaults to `"top"`; `align` accepts `"start"` / `"center"` / `"end"` and defaults to `"center"`; `sideOffset` defaults to `10`; `delay` defaults to `200`; `disabled` defaults to `false`; `arrow` defaults to `false`.',
        '`color` accepts `"default"` / `"primary"` / `"info"` / `"success"` / `"warning"` / `"danger"` and defaults to `"default"`. `open` / `defaultOpen` (default `false`) / `onOpenChange` support controlled usage. `className` applies to the popup surface, and `classNames` supports `popup` / `arrow` slots. Flat mode wraps the trigger in an `inline-flex` `span`.',
        'Compound mode: `Tooltip.Provider` forwards Base UI Provider props (such as a shared `delay`); `Tooltip.Root` forwards Base UI Root props; `Tooltip.Trigger` composes trigger elements through `render`; `Tooltip.Portal` mounts into the nearest provider portal container by default and accepts a `container` override.',
        'Compound mode: `Tooltip.Positioner` defaults `sideOffset` to `10`. `Tooltip.Popup` defaults `color` to `"default"` and provides the color context to its arrow. `Tooltip.Arrow` inherits the nearest `Tooltip.Popup` color when `color` is omitted and can also override it.',
      ],
      examples: [
        {
          title: 'Flat Shortcut Mode',
          code: `import { Button, Tooltip } from '@clencat/varlet-react'

export default function TooltipFlatExample() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Tooltip content="Save current changes" side="top" arrow>
        <Button color="primary">Save</Button>
      </Tooltip>
      <Tooltip content="This cannot be undone" side="right" align="start" color="danger" delay={100} arrow>
        <Button color="danger" variant="tonal">
          Delete
        </Button>
      </Tooltip>
    </div>
  )
}`,
        },
        {
          title: 'Compound Mode with Provider and Subparts',
          code: `import { Button, Tooltip } from '@clencat/varlet-react'

export default function TooltipCompoundExample() {
  return (
    <Tooltip.Provider delay={150}>
      <div className="flex flex-wrap items-center gap-4">
        <Tooltip.Root>
          <Tooltip.Trigger render={<Button variant="tonal">Shared delay</Button>} />
          <Tooltip.Portal>
            <Tooltip.Positioner side="top" align="center" sideOffset={8}>
              <Tooltip.Popup color="primary">
                <Tooltip.Arrow />
                Uses Tooltip.Provider for a shared delay
              </Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        </Tooltip.Root>

        <Tooltip.Root>
          <Tooltip.Trigger render={<Button variant="outlined">Info tip</Button>} />
          <Tooltip.Portal>
            <Tooltip.Positioner side="bottom" align="start">
              <Tooltip.Popup color="info">
                <Tooltip.Arrow color="info" />
                Arrow color can be overridden explicitly
              </Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        </Tooltip.Root>
      </div>
    </Tooltip.Provider>
  )
}`,
        },
      ],
    },
  },
  'back-top': {
    title: 'BackTop',
    zh: {
      summary:
        '`BackTop` 在滚动超过指定距离后显示悬浮按钮，并平滑滚动回顶部；支持默认圆形 MD3 按钮或自定义内容，也可用于局部滚动容器。',
      notes: [
        '`visibilityHeight` 默认 `200`（滚动距离达到该值后显示）；`duration` 默认 `300`（平滑滚动动画毫秒数，传 `0` 可立即跳转）；`right` / `bottom` 默认 `40`（由默认 `right-10` / `bottom-10` 类提供，传入数字或 CSS 长度时转为内联样式覆盖）。',
        '`fixed` 默认 `true` 使用 `fixed` 视口定位；本地滚动容器场景传 `fixed={false}` 使用 `sticky` 定位。`elevation` 默认 `true` 并映射为等级 3；`size` 设置默认圆形按钮宽高（数字转 px）。',
        '`target` 可传 CSS 选择器、`HTMLElement`、`window` 或返回 `HTMLElement | Window | null` 的函数；未传时查找最近的滚动祖先，找不到则使用 `window`。',
        '点击根容器会调用 `onClick`，若未 `preventDefault()` 则触发平滑滚动；`children` 可替换默认圆形按钮（但整个根容器仍可点击）。根元素在可见时带有 `data-active` 属性，`ref` 指向根 `div`。',
      ],
      examples: [
        {
          title: '页面滚动返回顶部',
          code: `import { BackTop } from '@clencat/varlet-react'

export default function BackTopBasicExample() {
  return (
    <div className="flex flex-col gap-2 text-sm text-on-surface-variant">
      <span>向下滚动页面超过 200px 后显示返回顶部按钮。</span>
      <BackTop visibilityHeight={200} right={24} bottom={24} duration={300} elevation={3} size={48} />
    </div>
  )
}`,
        },
        {
          title: '局部滚动容器与自定义目标',
          code: `import { useRef } from 'react'
import { BackTop } from '@clencat/varlet-react'

export default function BackTopLocalExample() {
  const scrollRef = useRef<HTMLDivElement | null>(null)

  return (
    <div
      ref={scrollRef}
      className="relative h-64 overflow-y-auto rounded-shape-md bg-surface-container-low"
    >
      <div className="flex flex-col gap-2 p-4">
        {Array.from({ length: 30 }, (_, index) => (
          <div
            key={index}
            className="rounded-shape-sm bg-surface-container-high px-3 py-2 text-sm text-on-surface"
          >
            列表项 {index + 1}
          </div>
        ))}
      </div>
      <BackTop
        fixed={false}
        target={() => scrollRef.current}
        visibilityHeight={120}
        right={16}
        bottom={16}
        size={40}
        duration={200}
      />
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`BackTop` reveals a floating button after scrolling past a threshold and smoothly scrolls back to the top. It supports the default circular MD3 button or custom content and works with local scroll containers.',
      notes: [
        '`visibilityHeight` defaults to `200` (the button appears once scroll distance reaches it). `duration` defaults to `300` (smooth scroll animation in milliseconds; pass `0` to jump immediately). `right` / `bottom` default to `40` (provided by the default `right-10` / `bottom-10` classes; passing a number or CSS length overrides via inline style).',
        '`fixed` defaults to `true` for fixed viewport positioning. For local scroll containers pass `fixed={false}` to use sticky positioning. `elevation` defaults to `true` and maps to level 3; `size` sets the default circular button width and height (numbers become px).',
        '`target` accepts a CSS selector, `HTMLElement`, `window`, or a function returning `HTMLElement | Window | null`. When omitted, the nearest scrollable ancestor is used, falling back to `window`.',
        'Clicking the root container calls `onClick` and, unless `preventDefault()` is called, smoothly scrolls to the top. `children` replaces the default circular button while the whole root remains clickable. The root has a `data-active` attribute when visible, and `ref` points to the root `div`.',
      ],
      examples: [
        {
          title: 'Page Scroll Back to Top',
          code: `import { BackTop } from '@clencat/varlet-react'

export default function BackTopBasicExample() {
  return (
    <div className="flex flex-col gap-2 text-sm text-on-surface-variant">
      <span>Scroll the page down more than 200px to reveal the back-to-top button.</span>
      <BackTop visibilityHeight={200} right={24} bottom={24} duration={300} elevation={3} size={48} />
    </div>
  )
}`,
        },
        {
          title: 'Local Scroll Container and Custom Target',
          code: `import { useRef } from 'react'
import { BackTop } from '@clencat/varlet-react'

export default function BackTopLocalExample() {
  const scrollRef = useRef<HTMLDivElement | null>(null)

  return (
    <div
      ref={scrollRef}
      className="relative h-64 overflow-y-auto rounded-shape-md bg-surface-container-low"
    >
      <div className="flex flex-col gap-2 p-4">
        {Array.from({ length: 30 }, (_, index) => (
          <div
            key={index}
            className="rounded-shape-sm bg-surface-container-high px-3 py-2 text-sm text-on-surface"
          >
            Item {index + 1}
          </div>
        ))}
      </div>
      <BackTop
        fixed={false}
        target={() => scrollRef.current}
        visibilityHeight={120}
        right={16}
        bottom={16}
        size={40}
        duration={200}
      />
    </div>
  )
}`,
        },
      ],
    },
  },
  'loading-bar': {
    title: 'LoadingBar',
    zh: {
      summary:
        '`LoadingBar` 是顶部进度条，既可声明式传入 `progress` / `status` / `visible`，也可通过 `loadingBar` 命令式 API 控制开始、完成、失败与配置。',
      notes: [
        '声明式属性：`progress` 默认 `0`（自动夹在 `0`–`100` 之间）；`status` 可选 `"idle"` / `"loading"` / `"success"` / `"error"`，默认 `"idle"`；`visible` 显式控制是否可见，未传时使用 `status !== "idle"`；`opacity` 在可见时默认 `1`、隐藏时为 `0`；`height` 默认 `3`；`top` 默认 `0`。',
        '`color` 是 `status !== "error"` 时的条颜色，`errorColor` 是 `status === "error"` 时的条颜色；`transitionDuration` 设置根元素过渡时长（毫秒）。`classNames` 无；`className` / `style` 合并到根元素，`ref` 指向根 `div`。根元素带 `role="progressbar"`、`aria-valuenow`、`data-status` 与 `data-visible`。',
        '命令式 API `loadingBar` 提供 `start()`（显示并以渐近方式推进到 95%）、`finish()`（到 100% 并淡出）、`error()`（使用 `errorColor` 到 100% 并淡出）、`clear()`（立即隐藏并重置进度为 0）、`setConfig(config)` / `resetConfig()`，以及别名 `setDefaultOptions` / `resetDefaultOptions`。',
        '命令式配置 `LoadingBarConfig` 支持 `color` / `errorColor` / `height`（默认 `3`）/ `top`（默认 `0`）/ `finishDelay`（默认 `0`，延迟 `finish()` 完成）/ `opacity` / `transitionDuration`。',
        '`<VarletProvider>` 通过 `host-registry` 按需挂载命令式宿主；在手动 CSS 按需引入模式下，必须同时引入 `styles/loading-bar.css` 与 `styles/provider.css`，且不要重复挂载 `LoadingBarHost` 组件。',
      ],
      examples: [
        {
          title: '声明式进度条',
          code: `import { LoadingBar } from '@clencat/varlet-react'

export default function LoadingBarDeclarativeExample() {
  return (
    <div className="flex flex-col gap-4">
      <LoadingBar progress={65} status="loading" height={4} top={0} />
      <LoadingBar progress={100} status="success" height={4} color="var(--color-success)" />
      <LoadingBar progress={100} status="error" height={4} errorColor="var(--color-danger)" />
    </div>
  )
}`,
        },
        {
          title: '命令式 API 与配置',
          code: `import { Button, VarletProvider, loadingBar } from '@clencat/varlet-react'

export default function LoadingBarImperativeExample() {
  function runSuccess(): void {
    loadingBar.setConfig({
      color: 'var(--color-primary)',
      errorColor: 'var(--color-danger)',
      height: 4,
      finishDelay: 200,
    })
    loadingBar.start()
    window.setTimeout(() => loadingBar.finish(), 1200)
  }

  return (
    <VarletProvider>
      <div className="flex flex-wrap gap-2">
        <Button color="primary" onClick={runSuccess}>
          开始并完成
        </Button>
        <Button onClick={() => loadingBar.start()}>开始</Button>
        <Button color="danger" onClick={() => loadingBar.error()}>
          失败
        </Button>
        <Button variant="tonal" onClick={() => loadingBar.clear()}>
          清除
        </Button>
      </div>
    </VarletProvider>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`LoadingBar` is a top progress bar available through declarative `progress` / `status` / `visible` props or the `loadingBar` imperative API for start, finish, error, clear, and configuration.',
      notes: [
        'Declarative props: `progress` defaults to `0` (clamped to `0`–`100`); `status` accepts `"idle"` / `"loading"` / `"success"` / `"error"` and defaults to `"idle"`; `visible` explicitly controls visibility and defaults to `status !== "idle"` when omitted; `opacity` defaults to `1` while visible and `0` while hidden; `height` defaults to `3`; `top` defaults to `0`.',
        '`color` sets the bar color when `status !== "error"`, and `errorColor` sets it when `status === "error"`. `transitionDuration` sets the root transition duration in milliseconds. `className` / `style` merge onto the root, and `ref` points to the root `div`. The root has `role="progressbar"`, `aria-valuenow`, `data-status`, and `data-visible`.',
        'The `loadingBar` imperative API exposes `start()` (shows the bar and asymptotically advances toward 95%), `finish()` (completes at 100% and fades out), `error()` (completes at 100% using `errorColor` and fades out), `clear()` (immediately hides and resets progress to 0), `setConfig(config)` / `resetConfig()`, and the aliases `setDefaultOptions` / `resetDefaultOptions`.',
        '`LoadingBarConfig` supports `color` / `errorColor` / `height` (default `3`) / `top` (default `0`) / `finishDelay` (default `0`, delays completion of `finish()`) / `opacity` / `transitionDuration`.',
        '`<VarletProvider>` mounts imperative hosts on demand via `host-registry`. In manual CSS tree-shaking mode you MUST import `styles/loading-bar.css` alongside `styles/provider.css`, and do NOT mount duplicate `LoadingBarHost` components.',
      ],
      examples: [
        {
          title: 'Declarative Progress Bars',
          code: `import { LoadingBar } from '@clencat/varlet-react'

export default function LoadingBarDeclarativeExample() {
  return (
    <div className="flex flex-col gap-4">
      <LoadingBar progress={65} status="loading" height={4} top={0} />
      <LoadingBar progress={100} status="success" height={4} color="var(--color-success)" />
      <LoadingBar progress={100} status="error" height={4} errorColor="var(--color-danger)" />
    </div>
  )
}`,
        },
        {
          title: 'Imperative API and Configuration',
          code: `import { Button, VarletProvider, loadingBar } from '@clencat/varlet-react'

export default function LoadingBarImperativeExample() {
  function runSuccess(): void {
    loadingBar.setConfig({
      color: 'var(--color-primary)',
      errorColor: 'var(--color-danger)',
      height: 4,
      finishDelay: 200,
    })
    loadingBar.start()
    window.setTimeout(() => loadingBar.finish(), 1200)
  }

  return (
    <VarletProvider>
      <div className="flex flex-wrap gap-2">
        <Button color="primary" onClick={runSuccess}>
          Start and finish
        </Button>
        <Button onClick={() => loadingBar.start()}>Start</Button>
        <Button color="danger" onClick={() => loadingBar.error()}>
          Error
        </Button>
        <Button variant="tonal" onClick={() => loadingBar.clear()}>
          Clear
        </Button>
      </div>
    </VarletProvider>
  )
}`,
        },
      ],
    },
  },
  'count-to': {
    title: 'CountTo',
    zh: {
      summary:
        '`CountTo` 用 requestAnimationFrame 在 `from` 与 `to` 之间平滑递增/递减数字，支持精度、千分位分隔符、自定义缓动与命令式 ref 控制。',
      notes: [
        '`to` 必填；`from` 默认 `0`；`duration` 默认 `1000`（毫秒）；`precision` 默认 `0`（小数位数）；`autoStart` 默认 `true`，会在挂载以及 `from` / `to` / `duration` / `autoStart` 变化时自动重启动画。',
        '`separator` 可选，如 `","`，仅作用于整数部分；`timingFunction` 接收归一化进度 `[0, 1]` 并返回缓动进度，默认线性插值；`onEnd` 在到达 `to` 时触发。',
        '`children` 可传渲染函数 `(value: number, formatted: string) => ReactNode`，自定义数值格式化或样式；未传时渲染格式化后的字符串。',
        '`ref` 暴露 `CountToHandle`：`start()` 开始或继续动画，`pause()` 在当前值暂停，`reset()` 重置回 `from` 并停止；`ref` 也可通过 `autoStart={false}` 配合手动控制。',
      ],
      examples: [
        {
          title: '精度、千分位与完成回调',
          code: `import { useState } from 'react'
import { CountTo } from '@clencat/varlet-react'

export default function CountToFormatExample() {
  const [done, setDone] = useState(false)

  return (
    <div className="flex flex-col items-start gap-2">
      <div className="text-2xl font-medium text-on-surface">
        <CountTo
          from={0}
          to={1234567}
          duration={1500}
          precision={2}
          separator=","
          onEnd={() => setDone(true)}
        />
      </div>
      <span className="text-sm text-on-surface-variant">{done ? '动画完成' : '动画进行中'}</span>
    </div>
  )
}`,
        },
        {
          title: 'ref 手动控制与自定义渲染',
          code: `import { useRef } from 'react'
import { Button, CountTo } from '@clencat/varlet-react'
import type { CountToHandle } from '@clencat/varlet-react'

export default function CountToManualExample() {
  const countRef = useRef<CountToHandle | null>(null)

  return (
    <div className="flex flex-col items-start gap-3">
      <div className="text-2xl font-medium text-on-surface">
        <CountTo ref={countRef} to={5000} duration={2000} autoStart={false}>
          {(value, formatted) => <span>{formatted}（原始值 {Math.round(value)}）</span>}
        </CountTo>
      </div>
      <div className="flex gap-2">
        <Button size="small" color="primary" onClick={() => countRef.current?.start()}>
          开始
        </Button>
        <Button size="small" onClick={() => countRef.current?.pause()}>
          暂停
        </Button>
        <Button size="small" variant="tonal" onClick={() => countRef.current?.reset()}>
          重置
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
        '`CountTo` animates a number between `from` and `to` with requestAnimationFrame, supporting precision, thousands separators, custom easing, and imperative ref control.',
      notes: [
        '`to` is required. `from` defaults to `0`, `duration` defaults to `1000` (milliseconds), and `precision` defaults to `0` (decimal places). `autoStart` defaults to `true` and restarts the animation on mount and whenever `from` / `to` / `duration` / `autoStart` changes.',
        '`separator` is optional (for example `","`) and applies to the integer portion only. `timingFunction` receives normalized progress `[0, 1]` and returns eased progress, defaulting to linear interpolation. `onEnd` fires when the value reaches `to`.',
        '`children` may be a render function `(value: number, formatted: string) => ReactNode` for custom formatting or styling. When omitted, the formatted string is rendered.',
        '`ref` exposes `CountToHandle`: `start()` starts or resumes, `pause()` pauses at the current value, and `reset()` resets to `from` and stops. Use `autoStart={false}` with the ref for manual control.',
      ],
      examples: [
        {
          title: 'Precision, Separator, and Completion Callback',
          code: `import { useState } from 'react'
import { CountTo } from '@clencat/varlet-react'

export default function CountToFormatExample() {
  const [done, setDone] = useState(false)

  return (
    <div className="flex flex-col items-start gap-2">
      <div className="text-2xl font-medium text-on-surface">
        <CountTo
          from={0}
          to={1234567}
          duration={1500}
          precision={2}
          separator=","
          onEnd={() => setDone(true)}
        />
      </div>
      <span className="text-sm text-on-surface-variant">{done ? 'Animation complete' : 'Animating'}</span>
    </div>
  )
}`,
        },
        {
          title: 'Manual Ref Controls and Custom Rendering',
          code: `import { useRef } from 'react'
import { Button, CountTo } from '@clencat/varlet-react'
import type { CountToHandle } from '@clencat/varlet-react'

export default function CountToManualExample() {
  const countRef = useRef<CountToHandle | null>(null)

  return (
    <div className="flex flex-col items-start gap-3">
      <div className="text-2xl font-medium text-on-surface">
        <CountTo ref={countRef} to={5000} duration={2000} autoStart={false}>
          {(value, formatted) => <span>{formatted} (raw {Math.round(value)})</span>}
        </CountTo>
      </div>
      <div className="flex gap-2">
        <Button size="small" color="primary" onClick={() => countRef.current?.start()}>
          Start
        </Button>
        <Button size="small" onClick={() => countRef.current?.pause()}>
          Pause
        </Button>
        <Button size="small" variant="tonal" onClick={() => countRef.current?.reset()}>
          Reset
        </Button>
      </div>
    </div>
  )
}`,
        },
      ],
    },
  },
  countdown: {
    title: 'Countdown',
    zh: {
      summary:
        '`Countdown` 基于 requestAnimationFrame 的毫秒级倒计时组件，支持自定义格式 token、渲染函数、每帧变更回调与命令式 ref 控制。',
      notes: [
        '`time` 必填，单位为毫秒，接受数字或数字字符串（无效或非正值按 `0` 处理）；`format` 默认 `"HH:mm:ss"`。',
        '格式 token 区分大小写：`DD`（天）、`HH`（小时）、`mm`（分钟）、`ss`（秒）、`SSS`（毫秒 3 位）、`SS`（厘秒 2 位）、`S`（十分之一秒 1 位）；其余字符原样保留。`CountdownTimeData` 包含 `days` / `hours` / `minutes` / `seconds` / `milliseconds` / `formatted`。',
        '`autoStart` 默认 `true`，挂载以及 `time` / `autoStart` 变化时自动开始；`onEnd` 在剩余时间到达 `0` 时触发；`onChange(timeData)` 在每帧更新时触发；`children` 可传渲染函数 `(timeData) => ReactNode`。',
        '`ref` 暴露 `CountdownHandle`：`start()` 开始或继续，`pause()` 暂停在当前剩余时间，`reset()` 重置回初始 `time` 并停止。`className` 合并到根 `span`。',
      ],
      examples: [
        {
          title: '自定义格式与结束回调',
          code: `import { useState } from 'react'
import { Countdown } from '@clencat/varlet-react'

export default function CountdownFormatExample() {
  const [finished, setFinished] = useState(false)

  return (
    <div className="flex flex-col items-start gap-2">
      <div className="text-lg font-medium tabular-nums text-on-surface">
        <Countdown
          time={3661000}
          format="HH:mm:ss.SSS"
          onEnd={() => setFinished(true)}
        />
      </div>
      <span className="text-sm text-on-surface-variant">
        {finished ? '倒计时结束' : '倒计时进行中'}
      </span>
    </div>
  )
}`,
        },
        {
          title: 'ref 手动控制与渲染函数',
          code: `import { useRef } from 'react'
import { Button, Countdown } from '@clencat/varlet-react'
import type { CountdownHandle } from '@clencat/varlet-react'

export default function CountdownManualExample() {
  const countdownRef = useRef<CountdownHandle | null>(null)

  return (
    <div className="flex flex-col items-start gap-3">
      <div className="text-lg font-medium tabular-nums text-on-surface">
        <Countdown ref={countdownRef} time={5000} format="ss : SSS" autoStart={false}>
          {({ formatted }) => <span>{formatted}</span>}
        </Countdown>
      </div>
      <div className="flex gap-2">
        <Button size="small" color="primary" onClick={() => countdownRef.current?.start()}>
          开始
        </Button>
        <Button size="small" onClick={() => countdownRef.current?.pause()}>
          暂停
        </Button>
        <Button size="small" variant="tonal" onClick={() => countdownRef.current?.reset()}>
          重置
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
        '`Countdown` is a requestAnimationFrame-based millisecond countdown component with custom format tokens, a render function, per-frame change callback, and imperative ref controls.',
      notes: [
        '`time` is required in milliseconds and accepts a number or numeric string (invalid or non-positive values are treated as `0`). `format` defaults to `"HH:mm:ss"`.',
        'Format tokens are case-sensitive: `DD` (days), `HH` (hours), `mm` (minutes), `ss` (seconds), `SSS` (milliseconds, 3 digits), `SS` (centiseconds, 2 digits), and `S` (tenths of a second, 1 digit). Other characters are preserved. `CountdownTimeData` contains `days` / `hours` / `minutes` / `seconds` / `milliseconds` / `formatted`.',
        '`autoStart` defaults to `true` and starts automatically on mount and when `time` / `autoStart` changes. `onEnd` fires when remaining time reaches `0`; `onChange(timeData)` fires on every frame update; `children` may be a render function `(timeData) => ReactNode`.',
        '`ref` exposes `CountdownHandle`: `start()` starts or resumes, `pause()` pauses at the current remaining time, and `reset()` resets to the initial `time` and stops. `className` merges onto the root `span`.',
      ],
      examples: [
        {
          title: 'Custom Format and End Callback',
          code: `import { useState } from 'react'
import { Countdown } from '@clencat/varlet-react'

export default function CountdownFormatExample() {
  const [finished, setFinished] = useState(false)

  return (
    <div className="flex flex-col items-start gap-2">
      <div className="text-lg font-medium tabular-nums text-on-surface">
        <Countdown
          time={3661000}
          format="HH:mm:ss.SSS"
          onEnd={() => setFinished(true)}
        />
      </div>
      <span className="text-sm text-on-surface-variant">
        {finished ? 'Countdown finished' : 'Counting down'}
      </span>
    </div>
  )
}`,
        },
        {
          title: 'Manual Ref Controls and Render Function',
          code: `import { useRef } from 'react'
import { Button, Countdown } from '@clencat/varlet-react'
import type { CountdownHandle } from '@clencat/varlet-react'

export default function CountdownManualExample() {
  const countdownRef = useRef<CountdownHandle | null>(null)

  return (
    <div className="flex flex-col items-start gap-3">
      <div className="text-lg font-medium tabular-nums text-on-surface">
        <Countdown ref={countdownRef} time={5000} format="ss : SSS" autoStart={false}>
          {({ formatted }) => <span>{formatted}</span>}
        </Countdown>
      </div>
      <div className="flex gap-2">
        <Button size="small" color="primary" onClick={() => countdownRef.current?.start()}>
          Start
        </Button>
        <Button size="small" onClick={() => countdownRef.current?.pause()}>
          Pause
        </Button>
        <Button size="small" variant="tonal" onClick={() => countdownRef.current?.reset()}>
          Reset
        </Button>
      </div>
    </div>
  )
}`,
        },
      ],
    },
  },
  picker: {
    title: 'Picker',
    zh: {
      summary:
        '`Picker` 是滚轮式选择器，可作为内联组件使用，也可通过 `picker.open()` 以底部弹层方式调用并返回 `{ state, values, indexes, options }`。',
      notes: [
        '数据结构：`PickerColumn = readonly PickerColumnOption[]`，`PickerColumnOption` 包含 `text`（必填，`ReactNode`）、`value`（`string | number`，未传时若是字符串/数字则回退为 `text`，否则回退为索引）、`children`（级联模式子项）、`disabled`（默认 `false`）。`PickerValue` 为 `string | number`。',
        '`columns` 默认为 `[]`：普通模式接收多列 `PickerColumn[]`（或单列 `PickerColumnOption[]`）；`cascade` 默认 `false`，为 `true` 时把 `columns` 当作带 `children` 的树形 `PickerColumnOption[]`，`columnsCount` 限制最大渲染列数。',
        '`value` / `defaultValue` 是每列选中值数组 `PickerValue[]`；`onValueChange(values, indexes, options)`、`onConfirm(values, indexes, options)`、`onCancel(values, indexes, options)` 均接收三元组。声明式 `Picker` 的确认/取消只触发回调，不会自行关闭。',
        '`toolbar` 默认 `true`；`title` / `confirmButtonText` / `cancelButtonText` 未传时使用当前语言包文案，`confirmButtonTextColor` / `cancelButtonTextColor` 自定义按钮文本颜色；`optionHeight` 默认 `44`；`visibleOptionCount` 默认 `5`；`elevation` 传 `true` 时映射为等级 2；`classNames` 支持 `root` / `toolbar` / `columns` / `option` 槽位；`ref` 指向根 `div`。',
        '命令式 API `picker` 提供 `open(input)`（返回 `Promise<PickerResult>`）、`close()`、`setDefaultOptions()`、`resetDefaultOptions()`。`input` 可为 `PickerOptions`、列数组或选项数组简写；`PickerResult.state` 为 `"confirm" | "cancel" | "close"`，并包含 `values` / `indexes` / `options`。`PickerOptions` 除 `PickerProps`（省略 `onConfirm` / `onCancel` 后重新声明）外，额外支持 `closeOnClickOverlay`（默认 `true`）与 `closeOnEscape`（默认 `true`）。',
        '`<VarletProvider>` 通过 `host-registry` 按需挂载命令式宿主；在手动 CSS 按需引入模式下，必须同时引入 `styles/picker.css` 与 `styles/provider.css`，且不要重复挂载 `PickerHost` 组件。',
      ],
      examples: [
        {
          title: '声明式多列选择器',
          code: `import { useState } from 'react'
import { Picker } from '@clencat/varlet-react'
import type { PickerColumn, PickerValue } from '@clencat/varlet-react'

const COLUMNS: readonly PickerColumn[] = [
  [{ text: 'A' }, { text: 'B' }, { text: 'C' }],
  [{ text: '1' }, { text: '2' }, { text: '3' }],
]

export default function PickerDeclarativeExample() {
  const [values, setValues] = useState<PickerValue[]>(['A', '1'])
  const [confirmed, setConfirmed] = useState('')

  return (
    <div className="flex flex-col items-start gap-3">
      <Picker
        columns={COLUMNS}
        value={values}
        onValueChange={(nextValues) => setValues(nextValues)}
        onConfirm={(nextValues) => setConfirmed(nextValues.join(' / '))}
        onCancel={() => setConfirmed('cancelled')}
      />
      {confirmed ? (
        <span className="text-sm text-on-surface-variant">确认结果：{confirmed}</span>
      ) : null}
    </div>
  )
}`,
        },
        {
          title: '级联选择器',
          code: `import { useState } from 'react'
import { Picker } from '@clencat/varlet-react'
import type { PickerColumnOption } from '@clencat/varlet-react'

const CASCADE: PickerColumnOption[] = [
  {
    text: '四川',
    children: [
      {
        text: '成都',
        children: [{ text: '温江' }, { text: '青羊' }],
      },
      { text: '绵阳' },
    ],
  },
  {
    text: '江苏',
    children: [{ text: '南京' }, { text: '无锡' }],
  },
]

export default function PickerCascadeExample() {
  const [result, setResult] = useState('')

  return (
    <div className="flex flex-col items-start gap-3">
      <Picker
        columns={CASCADE}
        cascade
        columnsCount={3}
        onConfirm={(values) => setResult(values.join(' / '))}
      />
      {result ? <span className="text-sm text-on-surface-variant">选择：{result}</span> : null}
    </div>
  )
}`,
        },
        {
          title: '命令式 picker.open()',
          code: `import { useState } from 'react'
import { Button, VarletProvider, picker } from '@clencat/varlet-react'

export default function PickerImperativeExample() {
  const [picked, setPicked] = useState('')

  async function handleOpen(): Promise<void> {
    const result = await picker.open({
      title: '选择城市',
      columns: [
        [
          { text: '成都', value: 'cd' },
          { text: '重庆', value: 'cq' },
        ],
      ],
    })
    if (result.state === 'confirm') {
      setPicked(result.values.join(', '))
    }
  }

  return (
    <VarletProvider>
      <div className="flex flex-col items-start gap-3">
        <Button color="primary" onClick={handleOpen}>
          打开命令式选择器
        </Button>
        {picked ? <span className="text-sm text-on-surface-variant">结果：{picked}</span> : null}
      </div>
    </VarletProvider>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Picker` is a wheel-style picker available inline or through `picker.open()` as a bottom sheet that resolves with `{ state, values, indexes, options }`.',
      notes: [
        'Data shape: `PickerColumn = readonly PickerColumnOption[]`, and `PickerColumnOption` has `text` (required, `ReactNode`), `value` (`string | number`; when omitted it falls back to `text` if string or number, otherwise to the option index), `children` (cascade child options), and `disabled` (default `false`). `PickerValue` is `string | number`.',
        '`columns` defaults to `[]`. In normal mode it accepts multiple `PickerColumn[]` (or a single `PickerColumnOption[]`). `cascade` defaults to `false`; when `true`, `columns` is treated as a tree of `PickerColumnOption[]` with `children`, and `columnsCount` limits the maximum rendered columns.',
        '`value` / `defaultValue` are arrays of selected values per column (`PickerValue[]`). `onValueChange(values, indexes, options)`, `onConfirm(values, indexes, options)`, and `onCancel(values, indexes, options)` all receive the same three arguments. A declarative `Picker` only fires confirm/cancel callbacks and does not close itself.',
        '`toolbar` defaults to `true`. `title` / `confirmButtonText` / `cancelButtonText` fall back to active locale strings, while `confirmButtonTextColor` / `cancelButtonTextColor` customize button text colors. `optionHeight` defaults to `44`, `visibleOptionCount` to `5`, and `elevation={true}` maps to level 2. `classNames` supports `root` / `toolbar` / `columns` / `option` slots, and `ref` points to the root `div`.',
        'The `picker` imperative API exposes `open(input)` (resolving `Promise<PickerResult>`), `close()`, `setDefaultOptions()`, and `resetDefaultOptions()`. `input` can be `PickerOptions`, a columns array, or an options array shorthand. `PickerResult.state` is `"confirm" | "cancel" | "close"` and the result also includes `values` / `indexes` / `options`. `PickerOptions` extends `PickerProps` (omitting and redeclaring `onConfirm` / `onCancel`) and adds `closeOnClickOverlay` (default `true`) and `closeOnEscape` (default `true`).',
        '`<VarletProvider>` mounts imperative hosts on demand via `host-registry`. In manual CSS tree-shaking mode you MUST import `styles/picker.css` alongside `styles/provider.css`, and do NOT mount duplicate `PickerHost` components.',
      ],
      examples: [
        {
          title: 'Declarative Multi-Column Picker',
          code: `import { useState } from 'react'
import { Picker } from '@clencat/varlet-react'
import type { PickerColumn, PickerValue } from '@clencat/varlet-react'

const COLUMNS: readonly PickerColumn[] = [
  [{ text: 'A' }, { text: 'B' }, { text: 'C' }],
  [{ text: '1' }, { text: '2' }, { text: '3' }],
]

export default function PickerDeclarativeExample() {
  const [values, setValues] = useState<PickerValue[]>(['A', '1'])
  const [confirmed, setConfirmed] = useState('')

  return (
    <div className="flex flex-col items-start gap-3">
      <Picker
        columns={COLUMNS}
        value={values}
        onValueChange={(nextValues) => setValues(nextValues)}
        onConfirm={(nextValues) => setConfirmed(nextValues.join(' / '))}
        onCancel={() => setConfirmed('cancelled')}
      />
      {confirmed ? (
        <span className="text-sm text-on-surface-variant">Confirmed: {confirmed}</span>
      ) : null}
    </div>
  )
}`,
        },
        {
          title: 'Cascade Picker',
          code: `import { useState } from 'react'
import { Picker } from '@clencat/varlet-react'
import type { PickerColumnOption } from '@clencat/varlet-react'

const CASCADE: PickerColumnOption[] = [
  {
    text: 'Sichuan',
    children: [
      {
        text: 'Chengdu',
        children: [{ text: 'Wenjiang' }, { text: 'Qingyang' }],
      },
      { text: 'Mianyang' },
    ],
  },
  {
    text: 'Jiangsu',
    children: [{ text: 'Nanjing' }, { text: 'Wuxi' }],
  },
]

export default function PickerCascadeExample() {
  const [result, setResult] = useState('')

  return (
    <div className="flex flex-col items-start gap-3">
      <Picker
        columns={CASCADE}
        cascade
        columnsCount={3}
        onConfirm={(values) => setResult(values.join(' / '))}
      />
      {result ? (
        <span className="text-sm text-on-surface-variant">Selected: {result}</span>
      ) : null}
    </div>
  )
}`,
        },
        {
          title: 'Imperative picker.open()',
          code: `import { useState } from 'react'
import { Button, VarletProvider, picker } from '@clencat/varlet-react'

export default function PickerImperativeExample() {
  const [picked, setPicked] = useState('')

  async function handleOpen(): Promise<void> {
    const result = await picker.open({
      title: 'Choose a city',
      columns: [
        [
          { text: 'Chengdu', value: 'cd' },
          { text: 'Chongqing', value: 'cq' },
        ],
      ],
    })
    if (result.state === 'confirm') {
      setPicked(result.values.join(', '))
    }
  }

  return (
    <VarletProvider>
      <div className="flex flex-col items-start gap-3">
        <Button color="primary" onClick={handleOpen}>
          Open imperative picker
        </Button>
        {picked ? (
          <span className="text-sm text-on-surface-variant">Result: {picked}</span>
        ) : null}
      </div>
    </VarletProvider>
  )
}`,
        },
      ],
    },
  },
  'date-picker': {
    title: 'DatePicker',
    zh: {
      summary:
        '`DatePicker` 是日历/月份/年份选择器，支持单选、多选、范围选择、最小最大日期、自定义可选日期、标题横幅、底部操作区与预览重置句柄。',
      notes: [
        '`type` 可选 `"date"` / `"month"` / `"year"`，默认 `"date"`。值格式严格为 ISO 字符串：`type="date"` 使用 `YYYY-MM-DD`，`type="month"` 使用 `YYYY-MM`，`type="year"` 使用 `YYYY`；`multiple` / `range` 为 `true` 时 `value` / `defaultValue` 是 `string[]`（每项格式同上），范围模式最终返回排序后的 `[start, end]`。',
        '`value` / `defaultValue` 支持 `string | string[]`（单值模式默认 `""`，数组模式默认 `[]`）；`onValueChange(value)` 在值变化时触发。`multiple` 与 `range` 均默认 `false`；同时开启时按内部顺序处理，通常只使用其中一种。',
        '`min` / `max` 为包含边界的最小/最大可选 ISO 字符串，格式应与 `type` 一致（如 `YYYY-MM-DD` / `YYYY-MM` / `YYYY`）；`allowedDates(iso)` 接收当前粒度（日期/月份/年份）的 ISO 字符串并返回是否可选。`firstDayOfWeek` 取 `0`（周日）到 `6`（周六），默认 `0`；`showTitle` 默认 `true`；`showCurrent` 默认 `true`；`hint` 为字符串提示，未传时使用语言包对应提示。',
        '`fallbackViewDate` 用于 `value` 为空时锚定初始预览年月，格式可为 `YYYY` / `YYYY-MM` / `YYYY-MM-DD`；`onPreview(year, month, dayOfMonth)` 在切换预览年月/日面板时触发，非单选日期模式或数组模式下 `dayOfMonth` 为 `undefined`。',
        '`readonly` 默认 `false`（禁止改选但保留日历导航）；`elevation` 默认 `false`，传 `true` 映射为等级 2；`actions` 渲染底部操作插槽；`classNames` 支持 `root` / `title` / `body` / `actions` 槽位；`ref` 指向根 `div`。',
        '`actionsRef` 暴露 `DatePickerHandle`：`resetPreview()` 把当前活动视图面板重置为 `type` 对应的初始面板，并把预览年月/日重置为当前 `value`、`fallbackViewDate` 或今天。',
      ],
      examples: [
        {
          title: '受控日期、限制范围与重置预览',
          code: `import { useRef, useState } from 'react'
import { Button, DatePicker } from '@clencat/varlet-react'
import type { DatePickerHandle } from '@clencat/varlet-react'

export default function DatePickerPreviewExample() {
  const [value, setValue] = useState('2026-03-17')
  const actionsRef = useRef<DatePickerHandle | null>(null)

  return (
    <div className="flex flex-col items-start gap-3">
      <DatePicker
        value={value}
        onValueChange={(next) => {
          if (typeof next === 'string') {
            setValue(next)
          }
        }}
        min="2026-01-01"
        max="2026-12-31"
        allowedDates={(iso) => Number(iso.slice(8, 10)) % 2 === 1}
        actionsRef={actionsRef}
        actions={
          <Button
            variant="tonal"
            size="small"
            onClick={() => actionsRef.current?.resetPreview()}
          >
            重置预览
          </Button>
        }
      />
      <span className="text-sm text-on-surface-variant">YYYY-MM-DD：{value}</span>
    </div>
  )
}`,
        },
        {
          title: '范围、多选与月份/年份格式',
          code: `import { useState } from 'react'
import { DatePicker } from '@clencat/varlet-react'

export default function DatePickerFormatsExample() {
  const [range, setRange] = useState<string[]>(['2026-01-05', '2026-01-20'])
  const [months, setMonths] = useState<string[]>(['2026-02', '2026-06'])
  const [year, setYear] = useState('2026')

  return (
    <div className="flex flex-wrap gap-4">
      <DatePicker
        type="date"
        range
        value={range}
        onValueChange={(next) => {
          if (Array.isArray(next)) {
            setRange(next)
          }
        }}
      />
      <DatePicker
        type="month"
        multiple
        value={months}
        onValueChange={(next) => {
          if (Array.isArray(next)) {
            setMonths(next)
          }
        }}
      />
      <DatePicker
        type="year"
        value={year}
        onValueChange={(next) => {
          if (typeof next === 'string') {
            setYear(next)
          }
        }}
      />
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`DatePicker` is a calendar, month, and year picker supporting single, multiple, and range selection, min/max limits, custom allowed dates, a header banner, footer actions, and a preview reset handle.',
      notes: [
        '`type` accepts `"date"` / `"month"` / `"year"` and defaults to `"date"`. Value formats are strict ISO strings: `type="date"` uses `YYYY-MM-DD`, `type="month"` uses `YYYY-MM`, and `type="year"` uses `YYYY`. With `multiple` or `range`, `value` / `defaultValue` is `string[]` using the same format per item; range mode resolves to a sorted `[start, end]` pair.',
        '`value` / `defaultValue` accept `string | string[]` (single mode defaults to `""`, array mode to `[]`), and `onValueChange(value)` fires when the value changes. `multiple` and `range` both default to `false`; if both are enabled, the internal order applies, so normally use only one.',
        '`min` / `max` are inclusive ISO bounds and their format should match `type` (`YYYY-MM-DD` / `YYYY-MM` / `YYYY`). `allowedDates(iso)` receives the ISO string at the current granularity (date, month, or year) and returns whether it is selectable. `firstDayOfWeek` ranges from `0` (Sunday) to `6` (Saturday) and defaults to `0`; `showTitle` and `showCurrent` default to `true`; `hint` is a string hint that falls back to the locale hint for the active view.',
        '`fallbackViewDate` anchors the initial preview year and month when `value` is empty and accepts `YYYY` / `YYYY-MM` / `YYYY-MM-DD`. `onPreview(year, month, dayOfMonth)` fires when the preview year, month, or day panel changes; `dayOfMonth` is `undefined` for non-date types or array modes.',
        '`readonly` defaults to `false` (selection changes are blocked while navigation stays usable). `elevation` defaults to `false`, and `true` maps to level 2. `actions` renders a footer action slot. `classNames` supports `root` / `title` / `body` / `actions` slots, and `ref` points to the root `div`.',
        '`actionsRef` exposes `DatePickerHandle`: `resetPreview()` resets the active view panel back to the panel for `type` and resets the preview year/month/day to the current `value`, `fallbackViewDate`, or today.',
      ],
      examples: [
        {
          title: 'Controlled Date, Limits, and Reset Preview',
          code: `import { useRef, useState } from 'react'
import { Button, DatePicker } from '@clencat/varlet-react'
import type { DatePickerHandle } from '@clencat/varlet-react'

export default function DatePickerPreviewExample() {
  const [value, setValue] = useState('2026-03-17')
  const actionsRef = useRef<DatePickerHandle | null>(null)

  return (
    <div className="flex flex-col items-start gap-3">
      <DatePicker
        value={value}
        onValueChange={(next) => {
          if (typeof next === 'string') {
            setValue(next)
          }
        }}
        min="2026-01-01"
        max="2026-12-31"
        allowedDates={(iso) => Number(iso.slice(8, 10)) % 2 === 1}
        actionsRef={actionsRef}
        actions={
          <Button
            variant="tonal"
            size="small"
            onClick={() => actionsRef.current?.resetPreview()}
          >
            Reset preview
          </Button>
        }
      />
      <span className="text-sm text-on-surface-variant">YYYY-MM-DD: {value}</span>
    </div>
  )
}`,
        },
        {
          title: 'Range, Multiple, Month, and Year Formats',
          code: `import { useState } from 'react'
import { DatePicker } from '@clencat/varlet-react'

export default function DatePickerFormatsExample() {
  const [range, setRange] = useState<string[]>(['2026-01-05', '2026-01-20'])
  const [months, setMonths] = useState<string[]>(['2026-02', '2026-06'])
  const [year, setYear] = useState('2026')

  return (
    <div className="flex flex-wrap gap-4">
      <DatePicker
        type="date"
        range
        value={range}
        onValueChange={(next) => {
          if (Array.isArray(next)) {
            setRange(next)
          }
        }}
      />
      <DatePicker
        type="month"
        multiple
        value={months}
        onValueChange={(next) => {
          if (Array.isArray(next)) {
            setMonths(next)
          }
        }}
      />
      <DatePicker
        type="year"
        value={year}
        onValueChange={(next) => {
          if (typeof next === 'string') {
            setYear(next)
          }
        }}
      />
    </div>
  )
}`,
        },
      ],
    },
  },
  'time-picker': {
    title: 'TimePicker',
    zh: {
      summary:
        '`TimePicker` 是表盘式时间选择器，支持 12 小时 AM/PM 与 24 小时格式、秒选择、最小/最大时间、按单位过滤可选值、标题横幅与底部操作区。',
      notes: [
        '值格式始终是 24 小时制、两位补零字符串：`useSeconds` 为 `false` 时是 `HH:mm`（例如 `"09:05"`、`"15:10"`），为 `true` 时是 `HH:mm:ss`（例如 `"17:36:22"`）。`format="ampm"` 只改变表盘与 AM/PM 按钮显示，不会把存储值改成 12 小时制。',
        '`format` 可选 `"ampm"` / `"24hr"`，默认 `"ampm"`；`useSeconds` 默认 `false`；`defaultValue` 未传时在 `useSeconds=false` 下为 `"00:00"`，在 `useSeconds=true` 下为 `"00:00:00"`；`value` / `defaultValue` 均使用上述 `HH:mm` 或 `HH:mm:ss` 字符串，`onValueChange(value)` 在每次时间变化时触发。',
        '`min` / `max` 使用与当前模式一致的 `HH:mm` 或 `HH:mm:ss` 字符串；`allowedTime` 接收 `{ hours?: (hour: number) => boolean, minutes?: (minute: number) => boolean, seconds?: (second: number) => boolean }`，小时范围 `0`–`23`，分钟/秒范围 `0`–`59`。',
        '`showTitle` 默认 `true`；`hint` 为字符串提示，未传时使用语言包 `timePickerHint`；`readonly` 默认 `false`，禁止改选但保留表盘预览；`elevation` 默认 `false`，传 `true` 映射为等级 2；`actions` 渲染底部操作插槽；`classNames` 支持 `root` / `title` / `clock` / `actions` 槽位；`ref` 指向根 `div`。',
        '交互细节：点击小时会切换到分钟模式，分钟模式在 `useSeconds=true` 时点击分钟会继续切换到秒模式；`format="ampm"` 时显示 AM/PM 切换按钮，`format="24hr"` 时显示内外两圈 24 小时刻度。',
      ],
      examples: [
        {
          title: '24 小时制与秒选择',
          code: `import { useState } from 'react'
import { TimePicker } from '@clencat/varlet-react'

export default function TimePickerSecondsExample() {
  const [time, setTime] = useState('14:30:00')

  return (
    <div className="flex flex-col items-start gap-3">
      <TimePicker
        format="24hr"
        useSeconds
        value={time}
        onValueChange={setTime}
        min="08:00:00"
        max="20:00:00"
      />
      <span className="text-sm text-on-surface-variant">HH:mm:ss：{time}</span>
    </div>
  )
}`,
        },
        {
          title: 'AM/PM、可选时间过滤与操作区',
          code: `import { useState } from 'react'
import { Button, TimePicker } from '@clencat/varlet-react'

export default function TimePickerFilterExample() {
  const [time, setTime] = useState('09:15')

  return (
    <div className="flex flex-col items-start gap-3">
      <TimePicker
        format="ampm"
        value={time}
        onValueChange={setTime}
        allowedTime={{
          hours: (hour) => hour >= 8 && hour <= 18,
          minutes: (minute) => minute % 5 === 0,
        }}
        actions={
          <Button size="small" variant="tonal" onClick={() => setTime('18:00')}>
            设为 18:00
          </Button>
        }
      />
      <span className="text-sm text-on-surface-variant">HH:mm：{time}</span>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`TimePicker` is a clock-face time picker supporting 12-hour AM/PM and 24-hour formats, optional seconds, min/max limits, per-unit filtering, a header banner, and footer actions.',
      notes: [
        'Values are always 24-hour, zero-padded strings: `HH:mm` when `useSeconds` is `false` (for example `"09:05"`, `"15:10"`), and `HH:mm:ss` when `useSeconds` is `true` (for example `"17:36:22"`). `format="ampm"` only changes the dial and AM/PM controls; it does not convert the stored value to 12-hour form.',
        '`format` accepts `"ampm"` / `"24hr"` and defaults to `"ampm"`. `useSeconds` defaults to `false`. When `defaultValue` is omitted it is `"00:00"` for `useSeconds={false}` and `"00:00:00"` for `useSeconds={true}`. `value` / `defaultValue` use the `HH:mm` or `HH:mm:ss` shape above, and `onValueChange(value)` fires on every time change.',
        '`min` / `max` use `HH:mm` or `HH:mm:ss` strings matching the active mode. `allowedTime` accepts `{ hours?: (hour: number) => boolean, minutes?: (minute: number) => boolean, seconds?: (second: number) => boolean }`, with hours from `0` to `23` and minutes/seconds from `0` to `59`.',
        '`showTitle` defaults to `true`. `hint` is a string hint that falls back to the locale `timePickerHint`. `readonly` defaults to `false`, blocking changes while keeping the clock preview visible. `elevation` defaults to `false`, and `true` maps to level 2. `actions` renders a footer action slot. `classNames` supports `root` / `title` / `clock` / `actions` slots, and `ref` points to the root `div`.',
        'Interaction details: selecting an hour automatically advances to minute mode, and selecting a minute advances to second mode when `useSeconds={true}`. `format="ampm"` shows AM/PM toggle buttons, while `format="24hr"` shows both outer and inner 24-hour hour rings.',
      ],
      examples: [
        {
          title: '24-Hour Format with Seconds',
          code: `import { useState } from 'react'
import { TimePicker } from '@clencat/varlet-react'

export default function TimePickerSecondsExample() {
  const [time, setTime] = useState('14:30:00')

  return (
    <div className="flex flex-col items-start gap-3">
      <TimePicker
        format="24hr"
        useSeconds
        value={time}
        onValueChange={setTime}
        min="08:00:00"
        max="20:00:00"
      />
      <span className="text-sm text-on-surface-variant">HH:mm:ss: {time}</span>
    </div>
  )
}`,
        },
        {
          title: 'AM/PM, Allowed Time Filtering, and Actions',
          code: `import { useState } from 'react'
import { Button, TimePicker } from '@clencat/varlet-react'

export default function TimePickerFilterExample() {
  const [time, setTime] = useState('09:15')

  return (
    <div className="flex flex-col items-start gap-3">
      <TimePicker
        format="ampm"
        value={time}
        onValueChange={setTime}
        allowedTime={{
          hours: (hour) => hour >= 8 && hour <= 18,
          minutes: (minute) => minute % 5 === 0,
        }}
        actions={
          <Button size="small" variant="tonal" onClick={() => setTime('18:00')}>
            Set 18:00
          </Button>
        }
      />
      <span className="text-sm text-on-surface-variant">HH:mm: {time}</span>
    </div>
  )
}`,
        },
      ],
    },
  },
  signature: {
    title: 'Signature',
    zh: {
      summary:
        '`Signature` 是基于 Canvas 与 Pointer Events 的手写签名板，支持自定义笔迹颜色/线宽/背景、导出 data URL、空状态查询以及通过 `SignatureRef` 确认和重置。',
      notes: [
        '外观属性：`strokeColor` 未传时使用 Canvas 计算后的 `currentColor`（支持 `var(...)` 解析）；`lineWidth` 默认 `2`；`backgroundColor` 用于填充画布与导出图片；`dataUrlType` 默认 `"image/png"`；`dataUrlQuality` 用于有损图片质量；`width` 默认 `"100%"`；`height` 默认 `180`（数字转 px）。',
        '`disabled` 默认 `false`，禁用绘制交互，同时会继承父级 `<Form disabled>`。回调：`onStart`、`onSigning`（绘制过程中持续触发）、`onEnd` 在笔画开始/移动/结束时触发；`onConfirm(dataUrl)` 在 `confirm()` 调用时触发；`onReset` 在 `reset()` 调用时触发。',
        '`aria-label` 默认 `"Signature pad"`，应用于内部 `<canvas role="img">`；`classNames` 支持 `root` / `canvas` 槽位；`style` 合并到根容器；`ref` 指向 `SignatureRef`。',
        '`SignatureRef` 方法：`confirm()` 按 `dataUrlType` / `dataUrlQuality` 导出 data URL，触发 `onConfirm` 并返回该字符串；`reset()` 清空画布、恢复 `backgroundColor` 并触发 `onReset`；`getDataURL(type?, quality?)` 返回当前画布 data URL（参数省略时使用组件属性默认值）；`isEmpty()` 返回自挂载或上次重置以来是否尚未绘制任何内容。',
        '画布会随容器尺寸变化通过 ResizeObserver 同步像素尺寸并在尺寸变化时保留已绘制内容。',
      ],
      examples: [
        {
          title: '签名、确认与重置',
          code: `import { useRef, useState } from 'react'
import { Button, Signature } from '@clencat/varlet-react'
import type { SignatureRef } from '@clencat/varlet-react'

export default function SignatureBasicExample() {
  const signatureRef = useRef<SignatureRef | null>(null)
  const [dataUrl, setDataUrl] = useState('')

  return (
    <div className="flex flex-col items-start gap-3">
      <Signature
        ref={signatureRef}
        width="100%"
        height={180}
        onConfirm={setDataUrl}
        onReset={() => setDataUrl('')}
      />
      <div className="flex gap-2">
        <Button color="primary" onClick={() => signatureRef.current?.confirm()}>
          确认签名
        </Button>
        <Button variant="tonal" onClick={() => signatureRef.current?.reset()}>
          重置
        </Button>
      </div>
      {dataUrl ? (
        <img src={dataUrl} alt="签名预览" className="max-w-full rounded-shape-sm" />
      ) : null}
    </div>
  )
}`,
        },
        {
          title: '自定义样式、getDataURL 与 isEmpty',
          code: `import { useRef, useState } from 'react'
import { Button, Signature } from '@clencat/varlet-react'
import type { SignatureRef } from '@clencat/varlet-react'

export default function SignatureCustomExample() {
  const signatureRef = useRef<SignatureRef | null>(null)
  const [status, setStatus] = useState('')

  function checkEmpty(): void {
    setStatus(signatureRef.current?.isEmpty() ? '画布为空' : '已有签名')
  }

  function exportJpeg(): void {
    const url = signatureRef.current?.getDataURL('image/jpeg', 0.85) ?? ''
    setStatus(url ? '已导出 JPEG data URL' : '导出失败')
  }

  return (
    <div className="flex flex-col items-start gap-3">
      <Signature
        ref={signatureRef}
        strokeColor="var(--color-primary)"
        lineWidth={4}
        backgroundColor="var(--color-surface)"
        dataUrlType="image/png"
        dataUrlQuality={0.9}
        width="100%"
        height={200}
        onStart={() => setStatus('开始绘制')}
        onEnd={() => setStatus('笔画结束')}
        onConfirm={() => setStatus('已确认')}
        onReset={() => setStatus('已重置')}
      />
      <div className="flex flex-wrap gap-2">
        <Button size="small" onClick={checkEmpty}>
          检查是否为空
        </Button>
        <Button size="small" variant="tonal" onClick={exportJpeg}>
          导出 JPEG
        </Button>
        <Button size="small" variant="tonal" onClick={() => signatureRef.current?.reset()}>
          重置
        </Button>
      </div>
      {status ? <span className="text-sm text-on-surface-variant">{status}</span> : null}
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Signature` is a Canvas and Pointer Events signature pad supporting custom stroke color, line width, background, data URL export, empty-state checks, and `SignatureRef` confirmation and reset.',
      notes: [
        'Appearance props: when `strokeColor` is omitted it uses the computed Canvas `currentColor` (resolving `var(...)` chains). `lineWidth` defaults to `2`; `backgroundColor` fills the canvas and exported image; `dataUrlType` defaults to `"image/png"`; `dataUrlQuality` sets lossy image quality; `width` defaults to `"100%"` and `height` to `180` (numbers become px).',
        '`disabled` defaults to `false`, disables drawing interactions, and is also inherited from a parent `<Form disabled>`. Callbacks: `onStart`, `onSigning` (continuous during stroke drawing), and `onEnd` fire at stroke start, move, and end; `onConfirm(dataUrl)` fires when `confirm()` is called; `onReset` fires when `reset()` is called.',
        '`aria-label` defaults to `"Signature pad"` and is applied to the internal `<canvas role="img">`. `classNames` supports `root` / `canvas` slots, `style` merges onto the root container, and `ref` points to `SignatureRef`.',
        '`SignatureRef` methods: `confirm()` exports a data URL using `dataUrlType` / `dataUrlQuality`, calls `onConfirm`, and returns the string; `reset()` clears the canvas, restores `backgroundColor`, and calls `onReset`; `getDataURL(type?, quality?)` returns the current canvas data URL (falling back to the component props when arguments are omitted); `isEmpty()` returns whether nothing has been drawn since mount or the last reset.',
        'The canvas syncs its pixel size to the container with ResizeObserver and preserves drawn content when the size changes.',
      ],
      examples: [
        {
          title: 'Sign, Confirm, and Reset',
          code: `import { useRef, useState } from 'react'
import { Button, Signature } from '@clencat/varlet-react'
import type { SignatureRef } from '@clencat/varlet-react'

export default function SignatureBasicExample() {
  const signatureRef = useRef<SignatureRef | null>(null)
  const [dataUrl, setDataUrl] = useState('')

  return (
    <div className="flex flex-col items-start gap-3">
      <Signature
        ref={signatureRef}
        width="100%"
        height={180}
        onConfirm={setDataUrl}
        onReset={() => setDataUrl('')}
      />
      <div className="flex gap-2">
        <Button color="primary" onClick={() => signatureRef.current?.confirm()}>
          Confirm signature
        </Button>
        <Button variant="tonal" onClick={() => signatureRef.current?.reset()}>
          Reset
        </Button>
      </div>
      {dataUrl ? (
        <img src={dataUrl} alt="Signature preview" className="max-w-full rounded-shape-sm" />
      ) : null}
    </div>
  )
}`,
        },
        {
          title: 'Custom Style, getDataURL, and isEmpty',
          code: `import { useRef, useState } from 'react'
import { Button, Signature } from '@clencat/varlet-react'
import type { SignatureRef } from '@clencat/varlet-react'

export default function SignatureCustomExample() {
  const signatureRef = useRef<SignatureRef | null>(null)
  const [status, setStatus] = useState('')

  function checkEmpty(): void {
    setStatus(signatureRef.current?.isEmpty() ? 'Canvas is empty' : 'Signature present')
  }

  function exportJpeg(): void {
    const url = signatureRef.current?.getDataURL('image/jpeg', 0.85) ?? ''
    setStatus(url ? 'Exported JPEG data URL' : 'Export failed')
  }

  return (
    <div className="flex flex-col items-start gap-3">
      <Signature
        ref={signatureRef}
        strokeColor="var(--color-primary)"
        lineWidth={4}
        backgroundColor="var(--color-surface)"
        dataUrlType="image/png"
        dataUrlQuality={0.9}
        width="100%"
        height={200}
        onStart={() => setStatus('Stroke started')}
        onEnd={() => setStatus('Stroke ended')}
        onConfirm={() => setStatus('Confirmed')}
        onReset={() => setStatus('Reset')}
      />
      <div className="flex flex-wrap gap-2">
        <Button size="small" onClick={checkEmpty}>
          Check if empty
        </Button>
        <Button size="small" variant="tonal" onClick={exportJpeg}>
          Export JPEG
        </Button>
        <Button size="small" variant="tonal" onClick={() => signatureRef.current?.reset()}>
          Reset
        </Button>
      </div>
      {status ? <span className="text-sm text-on-surface-variant">{status}</span> : null}
    </div>
  )
}`,
        },
      ],
    },
  },
}
