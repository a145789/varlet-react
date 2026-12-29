import { useState } from 'react'
import type { ReactNode } from 'react'
import { Icon, Input, Snackbar } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ICON_LIST = [
  'home',
  'heart',
  'heart-outline',
  'star',
  'star-outline',
  'bell',
  'bell-outline',
  'magnify',
  'cog',
  'check',
  'checkbox-marked-circle',
  'information',
  'alert-circle-outline',
  'warning',
  'error',
  'window-close',
  'plus',
  'minus',
  'palette',
  'refresh',
  'download',
  'upload',
  'share-outline',
  'content-copy',
  'trash-can-outline',
  'account-circle',
  'account-circle-outline',
  'calendar',
  'email-outline',
  'chat-processing-outline',
  'bookmark',
  'bookmark-outline',
  'menu',
  'arrow-right',
  'arrow-left',
  'wifi',
  'lock',
  'view',
  'view-outline',
  'camera',
] as const

const ZH = {
  title: '图标列表（点击复制）',
  searchPlaceholder: '搜索图标',
  copySuccess: '复制成功：',
  empty: '未找到匹配图标',
}

const EN = {
  title: 'Icon List (click to copy)',
  searchPlaceholder: 'Search icon',
  copySuccess: 'Copied: ',
  empty: 'No matching icons',
}

export default function IconBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [query, setQuery] = useState('')
  const [toast, setToast] = useState('')
  const [open, setOpen] = useState(false)

  const keyword = query.trim().toLowerCase()
  const filtered = keyword ? ICON_LIST.filter((name) => name.includes(keyword)) : ICON_LIST

  async function handleCopy(name: string): Promise<void> {
    const snippet = `<Icon name="${name}" />`
    try {
      await navigator.clipboard?.writeText(snippet)
    } catch {
      // Clipboard API may be blocked in sandboxed iframes
    }
    setToast(`${t.copySuccess}${snippet}`)
    setOpen(true)
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Input
        value={query}
        onValueChange={setQuery}
        variant="outlined"
        size="small"
        clearable
        placeholder={t.searchPlaceholder}
        suffix={<Icon name="magnify" size={18} />}
      />
      {filtered.length === 0 ? (
        <p className="demo-status py-4 text-center">{t.empty}</p>
      ) : (
        <div className="grid grid-cols-3 gap-2.5">
          {filtered.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => void handleCopy(name)}
              className="flex cursor-pointer flex-col items-center gap-1.5 rounded-xl border border-outline/15 bg-surface-container-low px-2 py-3 text-on-surface transition-colors hover:bg-surface-container-high active:scale-[0.98]"
            >
              <Icon name={name} size={22} />
              <span className="w-full truncate text-center text-[11px] text-on-surface-variant">
                {name}
              </span>
            </button>
          ))}
        </div>
      )}
      <Snackbar open={open} onOpenChange={setOpen} type="success" content={toast} />
    </section>
  )
}
