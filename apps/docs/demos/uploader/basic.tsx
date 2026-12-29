import { useState } from 'react'
import type { ReactNode } from 'react'
import { Uploader } from 'varlet-react'
import type { UploaderFile } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function UploaderBasicDemo(): ReactNode {
  const [files, setFiles] = useState<UploaderFile[]>([
    {
      id: 'demo-1',
      name: 'cover.svg',
      type: 'image/svg+xml',
      url: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><rect width="160" height="160" fill="%233a7afe"/><text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" fill="white" font-size="20">Varlet</text></svg>',
      state: 'success',
      message: 'OK',
    },
  ])
  const t = useDemoLocale(
    {
      title: '基础上传与预览',
      upload: '上传',
      status: '文件数量',
    },
    {
      title: 'Basic Upload & Preview',
      upload: 'Upload',
      status: 'Files',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Uploader
        files={files}
        onFilesChange={setFiles}
        multiple
        maxLength={4}
        uploadText={t.upload}
      />
      <p className="demo-status">
        {t.status}: {files.length} / 4
      </p>
    </section>
  )
}
