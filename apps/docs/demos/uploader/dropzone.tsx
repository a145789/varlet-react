import { useState } from 'react'
import type { ReactNode } from 'react'
import { Uploader } from 'varlet-react'
import type { UploaderFile } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function UploaderDropzoneDemo(): ReactNode {
  const [files, setFiles] = useState<UploaderFile[]>([
    { id: 'err-1', name: 'report.pdf', type: 'application/pdf', state: 'error', message: 'Failed' },
  ])
  const [oversizeMsg, setOversizeMsg] = useState('')
  const t = useDemoLocale(
    {
      title: '拖拽上传与大小限制',
      dropText: '点击或拖拽文件到此区域（最大 500KB）',
      oversize: '文件超出大小限制：',
    },
    {
      title: 'Dropzone & Max Size',
      dropText: 'Click or drop files here (max 500KB)',
      oversize: 'File exceeds limit: ',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Uploader
        dropzone
        multiple
        maxSize={500 * 1024}
        files={files}
        onFilesChange={setFiles}
        uploadText={t.dropText}
        onOversize={(file) => setOversizeMsg(`${t.oversize}${file.name ?? ''}`)}
      />
      {oversizeMsg && <p className="demo-status text-danger">{oversizeMsg}</p>}
    </section>
  )
}
