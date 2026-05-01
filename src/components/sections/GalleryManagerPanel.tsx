import * as React from 'react'

import { GALLERY_CATEGORIES, type GalleryCategory } from '../../constants/galleryCategories'
import { uploadGalleryImage } from '../../lib/api'
import { Button } from '../ui/Button'
import { FileInput } from '../ui/FileInput'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'

export type GalleryManagerPanelProps = {
  companyUuid: string
  accessToken: string
  onUploaded: (category: string) => void
}

export function GalleryManagerPanel({ companyUuid, accessToken, onUploaded }: GalleryManagerPanelProps) {
  const [category, setCategory] = React.useState<GalleryCategory>(GALLERY_CATEGORIES[0])
  const [name, setName] = React.useState('')
  const [file, setFile] = React.useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = React.useState<string | null>(null)
  const [isUploading, setIsUploading] = React.useState(false)
  const [message, setMessage] = React.useState<string | null>(null)

  React.useEffect(() => {
    if (!file) {
      setPreviewUrl(null)
      return
    }
    const url = URL.createObjectURL(file)
    setPreviewUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  const canUpload = Boolean(category && name.trim() && file && accessToken)

  const clear = () => {
    setName('')
    setFile(null)
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file) return

    setIsUploading(true)
    setMessage(null)
    try {
      await uploadGalleryImage({
        companyUuid,
        category,
        name: name.trim(),
        file,
        accessToken,
      })
      setMessage('Загружено')
      onUploaded(category)
      setName('')
      setFile(null)
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Ошибка загрузки')
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <section className="mt-xl rounded-md border border-border-main bg-bg-section p-xl shadow-card">
      <div className="flex items-start justify-between gap-l">
        <div>
          <h2 className="text-h3 font-semibold text-text-main">Загрузка новых фото</h2>
        </div>
        {message ? (
          <div className="text-body font-medium text-text-main">{message}</div>
        ) : null}
      </div>

      <form className="mt-l grid grid-cols-1 gap-m md:grid-cols-4" onSubmit={onSubmit}>
        <Select
          label="Категория"
          value={category}
          onChange={(e) => setCategory(e.target.value as GalleryCategory)}
        >
          {GALLERY_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </Select>

        <div className="md:col-span-2">
          <Input
            label="Название"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Например: Столешница (кварц), объект N"
            required
          />
        </div>

        <FileInput
          label="Файл"
          accept="image/jpeg,image/png,image/webp"
          value={file}
          onChange={setFile}
          required
          disabled={isUploading}
        />

        <div className="md:col-span-4 flex items-center justify-between gap-l">
          <div className="flex items-center gap-m">
            {previewUrl ? (
              <img
                src={previewUrl}
                alt="preview"
                className="h-24 w-36 rounded-md object-cover border border-border-main"
              />
            ) : (
              <div className="h-24 w-36 rounded-md border border-border-main bg-disabled" />
            )}
          </div>

          <div className="flex items-center gap-s">
            <Button
              type="button"
              variant="secondary"
              onClick={clear}
              disabled={isUploading}
            >
              Очистить
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={!canUpload || isUploading}
            >
              {isUploading ? 'Загрузка…' : 'Загрузить'}
            </Button>
          </div>
        </div>
      </form>
    </section>
  )
}

