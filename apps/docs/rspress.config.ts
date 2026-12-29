import path from 'node:path'
import { defineConfig } from '@rspress/core'
import { pluginPreview } from '@rspress/plugin-preview'

const previewWrapperPath = path.resolve(import.meta.dirname, 'theme/preview-wrapper.tsx')
const demoLocalePath = path.resolve(import.meta.dirname, 'demos/_shared/use-demo-locale.ts')

export default defineConfig({
  root: 'docs',
  lang: 'zh',
  title: 'Varlet React',
  description: '基于 React 19、Base UI 与 Tailwind CSS v4 的 MD3 组件库',
  icon: '/logo.svg',
  logo: '/logo.svg',
  logoText: 'Varlet React',
  llms: true,
  locales: [
    {
      lang: 'zh',
      label: '简体中文',
      title: 'Varlet React',
      description: '基于 React 19、Base UI 与 Tailwind CSS v4 的 MD3 组件库',
    },
    {
      lang: 'en',
      label: 'English',
      title: 'Varlet React',
      description:
        'A React 19 Material Design 3 component library built with Base UI and Tailwind CSS v4',
    },
  ],
  themeConfig: {
    socialLinks: [
      {
        icon: 'github',
        mode: 'link',
        content: 'https://github.com/varletjs/varlet',
      },
    ],
    locales: [
      {
        lang: 'zh',
        label: '简体中文',
        outlineTitle: '本页目录',
        prevPageText: '上一页',
        nextPageText: '下一页',
        searchPlaceholderText: '搜索文档...',
        nav: [
          {
            text: '指南',
            link: '/guide/quick-start',
            activeMatch: '^/guide/',
          },
          {
            text: '组件',
            link: '/components/button',
            activeMatch: '^/components/',
          },
        ],
        sidebar: {
          '/': [
            {
              text: '指南',
              items: [
                { text: '快速开始', link: '/guide/quick-start' },
                { text: '主题定制', link: '/guide/theme' },
              ],
            },
            {
              text: '基础组件',
              items: [
                { text: 'Button 按钮', link: '/components/button' },
                { text: 'Fab 悬浮动作按钮', link: '/components/fab' },
                { text: 'Icon 图标', link: '/components/icon' },
                { text: 'Link 链接', link: '/components/link' },
                { text: 'Loading 加载', link: '/components/loading' },
              ],
            },
            {
              text: '布局组件',
              items: [
                { text: 'Space 间隔', link: '/components/space' },
                { text: 'Divider 分割线', link: '/components/divider' },
                { text: 'Cell 单元格', link: '/components/cell' },
              ],
            },
            {
              text: '展示组件',
              items: [
                { text: 'Avatar 头像', link: '/components/avatar' },
                { text: 'Badge 徽标', link: '/components/badge' },
                { text: 'Card 卡片', link: '/components/card' },
                { text: 'Chip 纸片', link: '/components/chip' },
                { text: 'Collapse 折叠面板', link: '/components/collapse' },
                { text: 'Image 图片', link: '/components/image' },
                { text: 'Progress 进度条', link: '/components/progress' },
                { text: 'Skeleton 骨架屏', link: '/components/skeleton' },
              ],
            },
            {
              text: '表单组件',
              items: [
                { text: 'Input 输入框', link: '/components/input' },
                { text: 'Select 选择框', link: '/components/select' },
                { text: 'Radio 单选框', link: '/components/radio' },
                { text: 'Checkbox 复选框', link: '/components/checkbox' },
                { text: 'Switch 开关', link: '/components/switch' },
                { text: 'Slider 滑块', link: '/components/slider' },
                { text: 'Counter 计数器', link: '/components/counter' },
                { text: 'Form 表单', link: '/components/form' },
              ],
            },
            {
              text: '导航组件',
              items: [
                { text: 'AppBar 导航栏', link: '/components/app-bar' },
                { text: 'BottomNavigation 底部导航栏', link: '/components/bottom-navigation' },
                { text: 'Tabs 选项卡', link: '/components/tabs' },
              ],
            },
            {
              text: '反馈组件',
              items: [
                { text: 'ActionSheet 动作面板', link: '/components/action-sheet' },
                { text: 'Alert 警告提示', link: '/components/alert' },
                { text: 'Dialog 对话框', link: '/components/dialog' },
                { text: 'Menu 菜单', link: '/components/menu' },
                { text: 'Overlay 遮罩层', link: '/components/overlay' },
                { text: 'Popup 弹出层', link: '/components/popup' },
                { text: 'Snackbar 消息条', link: '/components/snackbar' },
                { text: 'Tooltip 文字提示', link: '/components/tooltip' },
              ],
            },
          ],
        },
      },
      {
        lang: 'en',
        label: 'English',
        outlineTitle: 'On this page',
        prevPageText: 'Previous page',
        nextPageText: 'Next page',
        searchPlaceholderText: 'Search docs...',
        nav: [
          {
            text: 'Guide',
            link: '/en/guide/quick-start',
            activeMatch: '^/en/guide/',
          },
          {
            text: 'Components',
            link: '/en/components/button',
            activeMatch: '^/en/components/',
          },
        ],
        sidebar: {
          '/en/': [
            {
              text: 'Guide',
              items: [
                { text: 'Quick Start', link: '/en/guide/quick-start' },
                { text: 'Theme', link: '/en/guide/theme' },
              ],
            },
            {
              text: 'Basic Components',
              items: [
                { text: 'Button', link: '/en/components/button' },
                { text: 'Fab', link: '/en/components/fab' },
                { text: 'Icon', link: '/en/components/icon' },
                { text: 'Link', link: '/en/components/link' },
                { text: 'Loading', link: '/en/components/loading' },
              ],
            },
            {
              text: 'Layout Components',
              items: [
                { text: 'Space', link: '/en/components/space' },
                { text: 'Divider', link: '/en/components/divider' },
                { text: 'Cell', link: '/en/components/cell' },
              ],
            },
            {
              text: 'Display Components',
              items: [
                { text: 'Avatar', link: '/en/components/avatar' },
                { text: 'Badge', link: '/en/components/badge' },
                { text: 'Card', link: '/en/components/card' },
                { text: 'Chip', link: '/en/components/chip' },
                { text: 'Collapse', link: '/en/components/collapse' },
                { text: 'Image', link: '/en/components/image' },
                { text: 'Progress', link: '/en/components/progress' },
                { text: 'Skeleton', link: '/en/components/skeleton' },
              ],
            },
            {
              text: 'Form Components',
              items: [
                { text: 'Input', link: '/en/components/input' },
                { text: 'Select', link: '/en/components/select' },
                { text: 'Radio', link: '/en/components/radio' },
                { text: 'Checkbox', link: '/en/components/checkbox' },
                { text: 'Switch', link: '/en/components/switch' },
                { text: 'Slider', link: '/en/components/slider' },
                { text: 'Counter', link: '/en/components/counter' },
                { text: 'Form', link: '/en/components/form' },
              ],
            },
            {
              text: 'Navigation Components',
              items: [
                { text: 'AppBar', link: '/en/components/app-bar' },
                { text: 'BottomNavigation', link: '/en/components/bottom-navigation' },
                { text: 'Tabs', link: '/en/components/tabs' },
              ],
            },
            {
              text: 'Feedback Components',
              items: [
                { text: 'ActionSheet', link: '/en/components/action-sheet' },
                { text: 'Alert', link: '/en/components/alert' },
                { text: 'Dialog', link: '/en/components/dialog' },
                { text: 'Menu', link: '/en/components/menu' },
                { text: 'Overlay', link: '/en/components/overlay' },
                { text: 'Popup', link: '/en/components/popup' },
                { text: 'Snackbar', link: '/en/components/snackbar' },
                { text: 'Tooltip', link: '/en/components/tooltip' },
              ],
            },
          ],
        },
      },
    ],
  },
  plugins: [
    pluginPreview({
      defaultRenderMode: 'preview',
      defaultPreviewMode: 'iframe-fixed',
      iframeOptions: {
        devPort: 7890,
        builderConfig: {
          resolve: {
            alias: {
              '../_shared/use-demo-locale': demoLocalePath,
            },
          },
        },
        customEntry: ({ demoPath }) => `
import { createRoot } from 'react-dom/client';
import { PreviewWrapper } from ${JSON.stringify(previewWrapperPath)};
import Demo from ${JSON.stringify(demoPath)};

const container = document.getElementById('root');
if (container) {
  createRoot(container).render(
    <PreviewWrapper>
      <Demo />
    </PreviewWrapper>
  );
}
`,
      },
    }),
  ],
})
