import { useState } from 'react'
import type { ReactNode } from 'react'
import { actionSheet, Button, Icon, Space } from 'varlet-react'

export default function ActionSheetImperativeDemo(): ReactNode {
  const [result, setResult] = useState<string>('Waiting for action')

  async function openWithOptions(): Promise<void> {
    const selected = await actionSheet.open({
      title: 'Export Format',
      actions: [
        { name: 'PDF Document', key: 'pdf', icon: <Icon name="file-document-outline" size={20} /> },
        { name: 'Image (PNG)', key: 'png', icon: <Icon name="image-outline" size={20} /> },
        { name: 'Copy Link', key: 'link', icon: <Icon name="share" size={20} /> },
      ],
    })
    setResult(selected === 'close' ? 'Dismissed' : `Selected: ${String(selected.key)}`)
  }

  async function openMinimal(): Promise<void> {
    const selected = await actionSheet.open({
      title: null,
      cancelButton: false,
      actions: [
        { name: 'Light Theme', key: 'light' },
        { name: 'Dark Theme', key: 'dark' },
        { name: 'Follow System', key: 'system' },
      ],
    })
    setResult(selected === 'close' ? 'Dismissed' : `Theme: ${String(selected.key)}`)
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">Imperative API</h3>
      <Space wrap size="small">
        <Button color="primary" onClick={openWithOptions}>
          actionSheet.open()
        </Button>
        <Button variant="outlined" color="primary" onClick={openMinimal}>
          No Title / Cancel
        </Button>
      </Space>
      <p className="demo-status">{result}</p>
    </section>
  )
}
