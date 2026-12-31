import { useState } from 'react'
import type { ReactNode } from 'react'
import { Uploader, snackbar } from '@clencat/varlet-react'
import type { UploaderFile } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  maxsize: '文件大小限制',
  dropText: '点击或拖拽文件到此区域',
  fileSizeExceedsLimit: '文件大小超出限制',
}

const EN = {
  maxsize: 'File Size Limit',
  dropText: 'Click or drop files here',
  fileSizeExceedsLimit: 'File size exceeds limit',
}

export default function UploaderDropzoneDemo(): ReactNode {
  const [files, setFiles] = useState<UploaderFile[]>([])
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.maxsize}</h3>
      <Uploader
        dropzone
        multiple
        maxSize={500 * 1024}
        files={files}
        onFilesChange={setFiles}
        uploadText={t.dropText}
        onOversize={() => snackbar.warning(t.fileSizeExceedsLimit)}
      />
    </section>
  )
}
