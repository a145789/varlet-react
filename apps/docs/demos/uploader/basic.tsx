import { useState } from 'react'
import type { ReactNode } from 'react'
import { Uploader } from '@clencat/varlet-react'
import type { UploaderFile } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const SAMPLE_COVER =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><rect width="160" height="160" fill="%233a7afe"/><text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" fill="white" font-size="20">Varlet</text></svg>'

const ZH = {
  basicUsage: '基本使用',
  preview: '文件预览',
  maxlength: '文件数量限制',
}

const EN = {
  basicUsage: 'Basic Usage',
  preview: 'File Preview',
  maxlength: 'File Maxlength',
}

export default function UploaderBasicDemo(): ReactNode {
  const [files, setFiles] = useState<UploaderFile[]>([])
  const [previewFiles, setPreviewFiles] = useState<UploaderFile[]>([
    {
      id: 'demo-1',
      name: 'cover.svg',
      type: 'image/svg+xml',
      url: SAMPLE_COVER,
      state: 'success',
    },
  ])
  const [limitedFiles, setLimitedFiles] = useState<UploaderFile[]>([])
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.basicUsage}</h3>
      <Uploader files={files} onFilesChange={setFiles} />

      <h3 className="demo-title">{t.preview}</h3>
      <Uploader files={previewFiles} onFilesChange={setPreviewFiles} multiple />

      <h3 className="demo-title">{t.maxlength}</h3>
      <Uploader files={limitedFiles} onFilesChange={setLimitedFiles} maxLength={1} />
    </section>
  )
}
