export default {
  ripple: {
    title: 'Ripple (useRipple)',
    zh: {
      summary:
        '`useRipple` 返回 React 19 ref 清理回调，通过 Pointer Events、WAAPI 与键盘 `Enter`/`Space` 为任意 `HTMLElement` 添加 MD3 水波纹效果，并遵循 `<VarletProvider ripple>` 全局开关。',
      notes: [
        '返回值类型为 `(el: HTMLElement | null) => () => void`，可直接作为 `ref` 传入；React 19 会在元素卸载或替换时调用返回的清理函数，自动移除事件监听与波纹节点。合并多个 ref 时在回调 ref 中依次调用并返回合并后的清理函数。',
        '选项：`disabled` 默认 `false`，禁用该元素的水波纹；`color` 自定义波纹颜色（写入 `--var-ripple-color`），默认使用 `currentColor`。',
        '`<VarletProvider ripple>` 默认为 `true`；传入 `ripple={false}` 时所有 `useRipple` 都失效，组件内部使用的 `useRipple` 也会同步响应。',
        '`var-ripple` CSS 来自 `theme.css` / `animations.css`（实际工具类为 `var-ripple-wave`，没有独立的 `styles/ripple.css`）；手动按需引入 CSS 时需确保加载了 `theme.css` 或 `animations.css`。',
        '交互细节：仅响应主鼠标键/触控/触控笔的 `pointerdown`；键盘 `Enter`/`Space`（非重复按键）生成居中波纹，`keyup`/`blur` 时退场；触控移动超过 10px 会取消波纹；首次触发时若元素为 `position: static` 会自动补 `position: relative`，`overflow: visible` 会补 `overflow: hidden`；入波纹 250ms、最短可见 250ms、退场 180ms。',
      ],
      examples: [
        {
          title: '基础用法',
          code: `import { useRipple } from '@clencat/varlet-react'

export default function RippleBasicExample() {
  const rippleRef = useRipple()

  return (
    <div
      ref={rippleRef}
      role="button"
      tabIndex={0}
      className="flex h-24 w-56 cursor-pointer select-none items-center justify-center rounded-shape-md bg-surface-container-high text-sm text-on-surface shadow-elevation-2"
    >
      点击或按 Enter / Space
    </div>
  )
}`,
        },
        {
          title: '自定义颜色与禁用状态',
          code: `import { useRipple } from '@clencat/varlet-react'

export default function RippleOptionsExample() {
  const warningRef = useRipple({ color: 'var(--color-warning)' })
  const disabledRef = useRipple({ disabled: true })

  return (
    <div className="flex flex-wrap gap-4">
      <div
        ref={warningRef}
        role="button"
        tabIndex={0}
        className="flex h-24 w-44 cursor-pointer select-none items-center justify-center rounded-shape-md bg-warning-container text-sm text-on-warning-container shadow-elevation-2"
      >
        警告色波纹
      </div>
      <div
        ref={disabledRef}
        role="button"
        tabIndex={0}
        className="flex h-24 w-44 cursor-not-allowed select-none items-center justify-center rounded-shape-md bg-surface-container-high text-sm text-text-disabled"
      >
        已禁用波纹
      </div>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`useRipple` returns a React 19 ref cleanup callback that attaches GPU-accelerated MD3 ripple waves to any `HTMLElement` using Pointer Events, WAAPI, and keyboard `Enter`/`Space`, while honoring the global `<VarletProvider ripple>` switch.',
      notes: [
        'The return value is `(el: HTMLElement | null) => () => void`, which can be passed directly as `ref`. React 19 invokes the returned cleanup function when the element unmounts or changes, removing listeners and ripple nodes automatically. To merge multiple refs, call each ref callback and return a combined cleanup function.',
        'Options: `disabled` defaults to `false` and disables ripples for that element. `color` sets a custom ripple color through `--var-ripple-color` and defaults to `currentColor`.',
        '`<VarletProvider ripple>` defaults to `true`. Passing `ripple={false}` disables every `useRipple` instance, including those used internally by components.',
        '`var-ripple` CSS comes from `theme.css` / `animations.css` (the actual utility class is `var-ripple-wave`; there is no separate `styles/ripple.css`). When importing CSS manually, make sure `theme.css` or `animations.css` is loaded.',
        'Interaction details: only primary-button pointer, touch, and pen `pointerdown` events trigger a wave. Keyboard `Enter`/`Space` (non-repeat) spawns a centered wave dismissed on `keyup`/`blur`. Touch movement beyond 10px cancels the wave. On first trigger, `position: static` elements receive `position: relative` and `overflow: visible` elements receive `overflow: hidden`. Enter lasts 250ms, minimum visible time is 250ms, and exit lasts 180ms.',
      ],
      examples: [
        {
          title: 'Basic Usage',
          code: `import { useRipple } from '@clencat/varlet-react'

export default function RippleBasicExample() {
  const rippleRef = useRipple()

  return (
    <div
      ref={rippleRef}
      role="button"
      tabIndex={0}
      className="flex h-24 w-56 cursor-pointer select-none items-center justify-center rounded-shape-md bg-surface-container-high text-sm text-on-surface shadow-elevation-2"
    >
      Click or press Enter / Space
    </div>
  )
}`,
        },
        {
          title: 'Custom Color & Disabled State',
          code: `import { useRipple } from '@clencat/varlet-react'

export default function RippleOptionsExample() {
  const warningRef = useRipple({ color: 'var(--color-warning)' })
  const disabledRef = useRipple({ disabled: true })

  return (
    <div className="flex flex-wrap gap-4">
      <div
        ref={warningRef}
        role="button"
        tabIndex={0}
        className="flex h-24 w-44 cursor-pointer select-none items-center justify-center rounded-shape-md bg-warning-container text-sm text-on-warning-container shadow-elevation-2"
      >
        Warning color ripple
      </div>
      <div
        ref={disabledRef}
        role="button"
        tabIndex={0}
        className="flex h-24 w-44 cursor-not-allowed select-none items-center justify-center rounded-shape-md bg-surface-container-high text-sm text-text-disabled"
      >
        Ripple disabled
      </div>
    </div>
  )
}`,
        },
      ],
    },
  },
  lazy: {
    title: 'Lazy (useInView)',
    zh: {
      summary:
        '`useInView` 使用 `IntersectionObserver` 与 React 19 ref 清理回调追踪元素是否进入视口，默认只触发一次，适合图片懒加载、按需渲染与骨架占位。',
      notes: [
        '返回 `{ ref, isInView }`；将 `ref` 直接绑定到目标元素，元素卸载或替换时清理函数会自动 `disconnect` 观察器。',
        '选项：`rootMargin`（传给 `IntersectionObserver` 的根边距）、`threshold`（数字或数组，未设置时使用浏览器默认 `0`）、`once` 默认 `true`。`once={true}` 首次进入视口后停止观察并保持 `isInView === true`；`once={false}` 在元素离开视口时会把 `isInView` 重置为 `false`。',
        'SSR 或不支持 `IntersectionObserver` 时，会在微任务中回退将 `isInView` 设为 `true`，避免懒加载内容永远卡在占位态。',
        'ref 清理回调符合 React 19 约定：重新渲染传入新的回调 ref 时，会先执行旧清理再重新观察；多次渲染不会叠加多个观察器。',
        '无需额外 CSS（纯 JS Hook）。',
      ],
      examples: [
        {
          title: '图片懒加载与骨架占位',
          code: `import { Skeleton, useInView } from '@clencat/varlet-react'

const PHOTO =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"><rect width="640" height="360" fill="#3a7afe"/><text x="320" y="195" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="28">Lazy Image</text></svg>',
  )

function LazyPhoto() {
  const { ref, isInView } = useInView({ rootMargin: '80px', once: true })

  return (
    <div
      ref={ref}
      className="h-44 w-full overflow-hidden rounded-shape-md bg-surface-container-high"
    >
      {isInView ? (
        <img src={PHOTO} alt="Lazy loaded" className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full items-center justify-center p-4">
          <Skeleton rows={2} />
        </div>
      )}
    </div>
  )
}

export default function LazyImageExample() {
  return (
    <div className="flex flex-col gap-3">
      <div className="h-56 rounded-shape-md bg-surface-container-low p-4 text-sm text-on-surface">
        向下滚动，让图片进入视口后加载
      </div>
      <LazyPhoto />
    </div>
  )
}`,
        },
        {
          title: 'once 为 false 时随视口进出切换',
          code: `import { useInView } from '@clencat/varlet-react'

export default function LazyVisibilityExample() {
  const { ref, isInView } = useInView({ once: false, threshold: 0.25, rootMargin: '0px' })

  return (
    <div className="flex flex-col gap-3">
      <div className="h-40 rounded-shape-md bg-surface-container-low p-4 text-xs text-on-surface-variant">
        向下滚动，让状态卡片进入视口
      </div>
      <div
        ref={ref}
        className={
          isInView
            ? 'rounded-shape-md bg-primary-container p-4 text-sm text-on-primary-container'
            : 'rounded-shape-md bg-surface-container-high p-4 text-sm text-on-surface-variant'
        }
      >
        {isInView ? '元素在视口内' : '元素不在视口内'}
      </div>
      <div className="h-64 rounded-shape-md bg-surface-container-low p-4 text-xs text-on-surface-variant">
        继续向下滚动，让上方状态卡片离开视口
      </div>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`useInView` tracks whether an element enters the viewport with `IntersectionObserver` and a React 19 ref cleanup callback. It triggers once by default, making it suitable for lazy images, deferred rendering, and skeleton placeholders.',
      notes: [
        'Returns `{ ref, isInView }`. Attach `ref` directly to the target element; the cleanup function disconnects the observer when the element unmounts or changes.',
        'Options: `rootMargin` (root margin passed to `IntersectionObserver`), `threshold` (a number or array; browser default `0` when omitted), and `once` (default `true`). With `once={true}`, observation stops after the first intersection and `isInView` stays `true`. With `once={false}`, `isInView` resets to `false` when the element leaves the viewport.',
        'In SSR or when `IntersectionObserver` is unavailable, a microtask fallback sets `isInView` to `true` so lazy content never stays stuck in its placeholder state.',
        'The ref cleanup callback follows React 19 conventions: when a new callback ref is passed on re-render, the previous cleanup runs before re-observing, so observers are never duplicated.',
        'No extra CSS is required (pure JS hook).',
      ],
      examples: [
        {
          title: 'Lazy Image with Skeleton Placeholder',
          code: `import { Skeleton, useInView } from '@clencat/varlet-react'

const PHOTO =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"><rect width="640" height="360" fill="#3a7afe"/><text x="320" y="195" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="28">Lazy Image</text></svg>',
  )

function LazyPhoto() {
  const { ref, isInView } = useInView({ rootMargin: '80px', once: true })

  return (
    <div
      ref={ref}
      className="h-44 w-full overflow-hidden rounded-shape-md bg-surface-container-high"
    >
      {isInView ? (
        <img src={PHOTO} alt="Lazy loaded" className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full items-center justify-center p-4">
          <Skeleton rows={2} />
        </div>
      )}
    </div>
  )
}

export default function LazyImageExample() {
  return (
    <div className="flex flex-col gap-3">
      <div className="h-56 rounded-shape-md bg-surface-container-low p-4 text-sm text-on-surface">
        Scroll down until the image enters the viewport
      </div>
      <LazyPhoto />
    </div>
  )
}`,
        },
        {
          title: 'Toggle with once set to false',
          code: `import { useInView } from '@clencat/varlet-react'

export default function LazyVisibilityExample() {
  const { ref, isInView } = useInView({ once: false, threshold: 0.25, rootMargin: '0px' })

  return (
    <div className="flex flex-col gap-3">
      <div className="h-40 rounded-shape-md bg-surface-container-low p-4 text-xs text-on-surface-variant">
        Scroll down so the status card enters the viewport
      </div>
      <div
        ref={ref}
        className={
          isInView
            ? 'rounded-shape-md bg-primary-container p-4 text-sm text-on-primary-container'
            : 'rounded-shape-md bg-surface-container-high p-4 text-sm text-on-surface-variant'
        }
      >
        {isInView ? 'Element is in view' : 'Element is out of view'}
      </div>
      <div className="h-64 rounded-shape-md bg-surface-container-low p-4 text-xs text-on-surface-variant">
        Keep scrolling to move the status card out of view
      </div>
    </div>
  )
}`,
        },
      ],
    },
  },
  hover: {
    title: 'Hover (useHover)',
    zh: {
      summary:
        '`useHover` 通过 React 19 ref 清理回调在元素上监听 `mouseenter`/`mouseleave`，返回响应式 `isHovered` 状态与 `ref`，支持禁用与状态变化回调。',
      notes: [
        '返回 `{ ref, isHovered }`；`ref` 直接绑定到目标 `HTMLElement`，清理回调会移除 `mouseenter`/`mouseleave` 监听。',
        '选项：`disabled` 默认 `false`，设为 `true` 时不绑定监听并强制 `isHovered` 为 `false`；`onHoverChange(isHovered)` 在悬停状态变化时触发。',
        '只监听鼠标进入/离开，不处理触控按下；需要合并其他 ref（如 `useRipple`）时，在回调 ref 中依次调用并返回合并清理函数，符合 React 19 ref cleanup 约定。',
        '无需额外 CSS（纯 JS Hook）。',
      ],
      examples: [
        {
          title: '样式绑定',
          code: `import { cn, useHover } from '@clencat/varlet-react'

export default function HoverStyleExample() {
  const { ref, isHovered } = useHover()

  return (
    <div
      ref={ref}
      className={cn(
        'flex h-28 w-56 cursor-pointer select-none items-center justify-center rounded-shape-md text-sm transition-colors duration-250',
        isHovered ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface',
      )}
    >
      {isHovered ? '悬停中' : '移入查看效果'}
    </div>
  )
}`,
        },
        {
          title: '与 useRipple 合并 ref 并动态禁用',
          code: `import { useState } from 'react'
import { Button, cn, useHover, useRipple } from '@clencat/varlet-react'

export default function HoverRippleMergeExample() {
  const [disabled, setDisabled] = useState(false)
  const { ref: hoverRef, isHovered } = useHover({ disabled })
  const rippleRef = useRipple({ disabled })

  return (
    <div className="flex flex-col items-start gap-3">
      <div
        ref={(element) => {
          const cleanupHover = hoverRef(element)
          const cleanupRipple = rippleRef(element)
          return () => {
            cleanupHover()
            cleanupRipple()
          }
        }}
        role="button"
        tabIndex={0}
        aria-disabled={disabled}
        className={cn(
          'flex h-24 w-56 cursor-pointer select-none items-center justify-center rounded-shape-md text-sm transition-colors duration-250',
          isHovered ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface',
        )}
      >
        {disabled ? '已禁用交互' : '悬停并点击'}
      </div>
      <Button size="small" variant="tonal" onClick={() => setDisabled((value) => !value)}>
        {disabled ? '启用' : '禁用'}
      </Button>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`useHover` listens for `mouseenter`/`mouseleave` through a React 19 ref cleanup callback and returns reactive `isHovered` state plus a `ref`, with optional disabled state and a change callback.',
      notes: [
        'Returns `{ ref, isHovered }`. Attach `ref` directly to the target `HTMLElement`; the cleanup function removes the `mouseenter`/`mouseleave` listeners.',
        'Options: `disabled` defaults to `false`; when `true`, no listeners are attached and `isHovered` is forced to `false`. `onHoverChange(isHovered)` fires when the hover state changes.',
        'Only mouse enter/leave is tracked, not touch presses. To merge other refs (such as `useRipple`), call each ref callback and return a combined cleanup function, following the React 19 ref cleanup convention.',
        'No extra CSS is required (pure JS hook).',
      ],
      examples: [
        {
          title: 'Style Binding',
          code: `import { cn, useHover } from '@clencat/varlet-react'

export default function HoverStyleExample() {
  const { ref, isHovered } = useHover()

  return (
    <div
      ref={ref}
      className={cn(
        'flex h-28 w-56 cursor-pointer select-none items-center justify-center rounded-shape-md text-sm transition-colors duration-250',
        isHovered ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface',
      )}
    >
      {isHovered ? 'Hovered' : 'Hover me'}
    </div>
  )
}`,
        },
        {
          title: 'Merge Refs with useRipple & Toggle Disabled',
          code: `import { useState } from 'react'
import { Button, cn, useHover, useRipple } from '@clencat/varlet-react'

export default function HoverRippleMergeExample() {
  const [disabled, setDisabled] = useState(false)
  const { ref: hoverRef, isHovered } = useHover({ disabled })
  const rippleRef = useRipple({ disabled })

  return (
    <div className="flex flex-col items-start gap-3">
      <div
        ref={(element) => {
          const cleanupHover = hoverRef(element)
          const cleanupRipple = rippleRef(element)
          return () => {
            cleanupHover()
            cleanupRipple()
          }
        }}
        role="button"
        tabIndex={0}
        aria-disabled={disabled}
        className={cn(
          'flex h-24 w-56 cursor-pointer select-none items-center justify-center rounded-shape-md text-sm transition-colors duration-250',
          isHovered ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface',
        )}
      >
        {disabled ? 'Interaction disabled' : 'Hover and click'}
      </div>
      <Button size="small" variant="tonal" onClick={() => setDisabled((value) => !value)}>
        {disabled ? 'Enable' : 'Disable'}
      </Button>
    </div>
  )
}`,
        },
      ],
    },
  },
}
