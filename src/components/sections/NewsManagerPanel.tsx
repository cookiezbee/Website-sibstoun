import * as React from 'react'

import { createWebsiteNews, updateWebsiteNews, type WebsiteNews } from '../../lib/api'
import { formControlDisabledSurfaceClassName } from '../../lib/formControlDisabledSurface'
import { isRichTextEmpty, isVideoMediaUrl } from '../../lib/newsHtml'
import { cn } from '../../lib/utils'
import { Button } from '../ui/Button'
import { FileInput } from '../ui/FileInput'
import { Input } from '../ui/Input'
import { RichTextEditor } from '../ui/RichTextEditor'
import { NewsDetailModal, type NewsDetailModalItem } from '../ui/NewsDetailModal'

export type NewsManagerPanelProps = {
  companyUuid: string
  accessToken: string
  editing?: WebsiteNews | null
  onChanged: () => void
  onCancelEdit?: () => void
  onScrollToTop?: () => void
}

export function NewsManagerPanel({
  companyUuid,
  accessToken,
  editing,
  onChanged,
  onCancelEdit,
  onScrollToTop,
}: NewsManagerPanelProps) {
  const [header, setHeader] = React.useState('')
  const [descriptionHtml, setDescriptionHtml] = React.useState('')
  const [editorResetKey, setEditorResetKey] = React.useState(0)
  const [file, setFile] = React.useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = React.useState<string | null>(null)
  const [previewOpen, setPreviewOpen] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [feedback, setFeedback] = React.useState<{ text: string; variant: 'success' | 'error' } | null>(
    null,
  )

  React.useEffect(() => {
    if (!file) {
      setPreviewUrl(editing?.url ?? null)
      return
    }
    const url = URL.createObjectURL(file)
    setPreviewUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [file, editing?.url])

  React.useEffect(() => {
    if (!editing) return
    setHeader(editing.header ?? '')
    setDescriptionHtml(editing.description ?? '')
    setEditorResetKey((k) => k + 1)
    setFile(null)
    setFeedback(null)
  }, [editing?.uuid])

  const canSubmit = Boolean(
    header.trim() &&
      accessToken &&
      !isSubmitting &&
      !isRichTextEmpty(descriptionHtml) &&
      (editing ? true : Boolean(file)),
  )

  const clearForm = () => {
    setHeader('')
    setDescriptionHtml('')
    setEditorResetKey((k) => k + 1)
    setFile(null)
  }

  const clear = () => {
    clearForm()
    setFeedback(null)
    onScrollToTop?.()
    onCancelEdit?.()
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isRichTextEmpty(descriptionHtml)) {
      setFeedback({ text: 'Заполните описание новости', variant: 'error' })
      return
    }
    if (!editing && !file) return

    setIsSubmitting(true)
    setFeedback(null)
    try {
      if (editing) {
        await updateWebsiteNews({
          companyUuid,
          newsUuid: editing.uuid,
          accessToken,
          header: header.trim(),
          description: descriptionHtml.trim(),
          file,
        })
        clearForm()
        setFeedback({ text: 'Новость сохранена', variant: 'success' })
        onChanged()
        onScrollToTop?.()
        onCancelEdit?.()
      } else if (file) {
        await createWebsiteNews({
          companyUuid,
          accessToken,
          header: header.trim(),
          description: descriptionHtml.trim(),
          file,
        })
        clearForm()
        setFeedback({ text: 'Новость опубликована', variant: 'success' })
        onChanged()
        onScrollToTop?.()
      }
    } catch (err) {
      setFeedback({
        text: err instanceof Error ? err.message : editing ? 'Ошибка сохранения' : 'Ошибка публикации',
        variant: 'error',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const previewIsVideo = file ? file.type.startsWith('video/') : previewUrl ? isVideoMediaUrl(previewUrl) : false
  const fileStatusText = file?.name
    ? file.name
    : editing && previewUrl
      ? 'Текущий файл'
      : 'Файл не выбран'

  const previewItem = React.useMemo<NewsDetailModalItem | null>(() => {
    if (!previewUrl) return null
    if (!header.trim()) return null
    if (isRichTextEmpty(descriptionHtml)) return null
    return {
      uuid: editing?.uuid ?? 'preview',
      title: header.trim(),
      descriptionHtml: descriptionHtml.trim(),
      mediaUrl: previewUrl,
      createdAtIso: editing?.created_at ?? new Date().toISOString(),
    }
  }, [previewUrl, header, descriptionHtml, editing?.uuid, editing?.created_at])

  return (
    <section className="mt-xl rounded-md border border-border-main bg-bg-section p-xl shadow-card">
      <div className="flex flex-wrap items-start justify-between gap-l">
        <div>
          <h2 className="text-h3 font-semibold text-text-main">
            {editing ? 'Редактировать новость' : 'Добавить новость'}
          </h2>
        </div>
        {feedback ? (
          <div
            className={cn(
              'text-body font-medium shrink-0 text-right max-w-[min(280px,45vw)]',
              feedback.variant === 'error' ? 'text-error' : 'text-text-main',
            )}
          >
            {feedback.text}
          </div>
        ) : null}
      </div>

      <form className="mt-l" onSubmit={onSubmit}>
        <fieldset
          disabled={isSubmitting}
          className="grid min-w-0 grid-cols-1 gap-m border-0 p-0 m-0 md:grid-cols-4"
          aria-busy={isSubmitting}
        >
          <div className="md:col-span-2">
            <Input
              label="Заголовок"
              value={header}
              disabled={isSubmitting}
              onChange={(e) => {
                setHeader(e.target.value)
                setFeedback(null)
              }}
              placeholder="Например: Новая коллекция фасадов"
              required
            />
          </div>

          <div className="md:col-span-2">
            <div className="flex flex-col gap-m lg:flex-row lg:items-end">
              <div className="min-w-0 flex-1">
                <FileInput
                  label="Медиа"
                  accept="image/jpeg,image/png,image/webp,video/mp4,video/webm"
                  value={file}
                  onChange={(next) => {
                    setFile(next)
                    setFeedback(null)
                  }}
                  required={!editing}
                  disabled={isSubmitting}
                  helperText="Фото: JPG, PNG, WebP. Видео: MP4, WebM. Максимальный размер файла — 20 МБ."
                  buttonText={editing ? 'Изменить файл' : 'Выбрать файл'}
                  statusText={fileStatusText}
                />
              </div>

              <div
                className={cn(
                  'shrink-0 flex items-center gap-m transition-opacity',
                  isSubmitting && formControlDisabledSurfaceClassName,
                )}
              >
                {previewUrl ? (
                  previewIsVideo ? (
                    <video
                      src={previewUrl}
                      className="h-24 w-36 rounded-md border border-border-main object-cover"
                      muted
                      playsInline
                    />
                  ) : (
                    <img
                      src={previewUrl}
                      alt="preview"
                      className="h-24 w-36 rounded-md object-cover border border-border-main"
                    />
                  )
                ) : (
                  <div className="h-24 w-36 rounded-md border border-border-main bg-disabled" />
                )}
              </div>
            </div>
          </div>

          <div className="md:col-span-4">
            <RichTextEditor
              label="Описание"
              value={descriptionHtml}
              onChange={(html) => {
                setDescriptionHtml(html)
                setFeedback(null)
              }}
              disabled={isSubmitting}
              resetKey={editorResetKey}
              noShadow
            />
          </div>

          <div className="md:col-span-4 flex flex-wrap items-center justify-between gap-l gap-y-m">
            <div className="flex flex-wrap items-center gap-s">
              <Button
                type="button"
                variant="secondary"
                disabled={!previewItem || isSubmitting}
                onClick={() => setPreviewOpen(true)}
              >
                Предпросмотр
              </Button>
              <Button type="button" variant="secondary" onClick={clear} disabled={isSubmitting}>
                {editing ? 'Отменить' : 'Очистить'}
              </Button>
              <Button type="submit" variant="primary" disabled={!canSubmit}>
                {isSubmitting ? (editing ? 'Сохранение…' : 'Публикация…') : editing ? 'Сохранить' : 'Опубликовать'}
              </Button>
            </div>
          </div>
        </fieldset>
      </form>

      <NewsDetailModal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        news={previewItem}
        canManageOverride={false}
      />
    </section>
  )
}
