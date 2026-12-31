import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Uploader } from '@clencat/varlet-react'
import type { UploaderFile } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const SAMPLE_IMG =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><rect width="160" height="160" fill="%236750A4"/><text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" fill="white" font-size="18">MD3</text></svg>'

const ZH = {
  variant: '外观变体',
  state: '上传状态',
  disabled: '禁用',
  readonly: '只读',
  style: '自定义上传样式',
  upload: '上传',
}

const EN = {
  variant: 'Variants',
  state: 'Upload State',
  disabled: 'Disabled',
  readonly: 'Readonly',
  style: 'Customize upload styles',
  upload: 'Upload',
}

export default function UploaderVariantsAndStatesDemo(): ReactNode {
  const [customFiles, setCustomFiles] = useState<UploaderFile[]>([])
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.variant}</h3>
      <div className="flex flex-wrap gap-3">
        <Uploader variant="standard" maxLength={1} />
        <Uploader variant="outlined" maxLength={1} />
        <Uploader variant="filled" maxLength={1} />
      </div>

      <h3 className="demo-title">{t.state}</h3>
      <Uploader
        defaultFiles={[
          { id: 's1', name: 'loading.png', url: SAMPLE_IMG, state: 'loading' },
          { id: 's2', name: 'done.png', url: SAMPLE_IMG, state: 'success' },
          { id: 's3', name: 'fail.png', url: SAMPLE_IMG, state: 'error' },
        ]}
      />

      <h3 className="demo-title">{t.disabled}</h3>
      <Uploader disabled maxLength={1} />

      <h3 className="demo-title">{t.readonly}</h3>
      <Uploader readOnly defaultFiles={[{ id: 'r1', name: 'readonly.svg', url: SAMPLE_IMG }]} />

      <h3 className="demo-title">{t.style}</h3>
      <Uploader files={customFiles} onFilesChange={setCustomFiles} multiple>
        <Button type="button" color="primary">
          {t.upload}
        </Button>
      </Uploader>
    </section>
  )
}
