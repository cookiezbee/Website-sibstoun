import * as React from 'react'

import {
  listWebsiteOrdersWithPhotos,
  updateWebsiteOrder,
  updateWebsiteOrderPhoto,
  type ManagerGalleryOrder,
  type PublicGalleryOrder,
  type PublicGalleryPhoto,
} from '../../lib/api'
import { GALLERY_CATEGORIES, resolveGallerySectionCategory, type GalleryCategory } from '../../constants/galleryCategories'
import { tokenHasOrdersUpdateForOffice, tokenOfficeUuidsWithOrdersReadAll } from '../../lib/auth'
import { formControlDisabledSurfaceClassName } from '../../lib/formControlDisabledSurface'
import { isRichTextEmpty } from '../../lib/newsHtml'
import { galleryMosaicGridClassName } from '../../lib/galleryLayout'
import { cn } from '../../lib/utils'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { ChevronDownIcon } from '../ui/icons/ChevronDownIcon'
import { CheckIcon } from '../ui/icons/CheckIcon'
import { RichTextEditor } from '../ui/RichTextEditor'
import { GalleryOrderDetailModal } from '../ui/GalleryOrderDetailModal'
import { ImageLightbox } from '../ui/ImageLightbox'

export type GalleryManagerPanelProps = {
  companyUuid: string
  accessToken: string
  onSaved: () => void
  requestedOrderUuid?: string | null
  onRequestedOrderHandled?: () => void
  onExitEditing?: () => void
  reloadKey?: number
}

export function GalleryManagerPanel({
  companyUuid,
  accessToken,
  onSaved,
  requestedOrderUuid,
  onRequestedOrderHandled,
  onExitEditing,
  reloadKey = 0,
}: GalleryManagerPanelProps) {
  const formatCategoryLabel = React.useCallback((raw: string) => {
    const s = String(raw ?? '').trim()
    if (!s) return ''
    const lower = s.toLocaleLowerCase('ru-RU')
    return lower.charAt(0).toLocaleUpperCase('ru-RU') + lower.slice(1)
  }, [])

  const officeUuids = React.useMemo(
    () => tokenOfficeUuidsWithOrdersReadAll(accessToken, companyUuid),
    [accessToken, companyUuid],
  )

  const [officeUuid, setOfficeUuid] = React.useState<string>(() => officeUuids[0] ?? '')
  const [orders, setOrders] = React.useState<ManagerGalleryOrder[]>([])
  const [ordersLoading, setOrdersLoading] = React.useState(false)
  const [ordersError, setOrdersError] = React.useState<string | null>(null)

  const [orderPickerOpen, setOrderPickerOpen] = React.useState(false)
  const [selectedOrderUuid, setSelectedOrderUuid] = React.useState<string | null>(null)

  const [publishedIds, setPublishedIds] = React.useState<Set<string>>(() => new Set())
  const baselinePublishedRef = React.useRef<Set<string>>(new Set())

  const [orderName, setOrderName] = React.useState('')
  const [orderDescription, setOrderDescription] = React.useState('')
  const [editorResetKey, setEditorResetKey] = React.useState(0)
  const baselineOrderTextRef = React.useRef<{ name: string; description: string }>({ name: '', description: '' })

  const [photoCategories, setPhotoCategories] = React.useState<Map<string, GalleryCategory>>(() => new Map())
  const baselinePhotoCategoriesRef = React.useRef<Map<string, GalleryCategory>>(new Map())
  const [openPhotoCategoryUuid, setOpenPhotoCategoryUuid] = React.useState<string | null>(null)
  const [previewOpen, setPreviewOpen] = React.useState(false)
  const [previewLightbox, setPreviewLightbox] = React.useState<{ url: string; alt: string } | null>(null)

  const [isSaving, setIsSaving] = React.useState(false)
  const [feedback, setFeedback] = React.useState<{ text: string; variant: 'success' | 'error' } | null>(
    null,
  )

  const orderPickerRef = React.useRef<HTMLDivElement>(null)
  const orderListboxId = React.useId()

  React.useEffect(() => {
    if (officeUuids.length === 0) return
    setOfficeUuid((prev) => (prev && officeUuids.includes(prev) ? prev : officeUuids[0]))
  }, [officeUuids])

  React.useEffect(() => {
    if (!officeUuid) {
      setOrders([])
      return
    }
    let cancelled = false
    setOrdersLoading(true)
    setOrdersError(null)
    void listWebsiteOrdersWithPhotos({
      companyUuid,
      officeUuid,
      accessToken,
      skip: 0,
      limit: 200,
    })
      .then((res) => {
        if (cancelled) return
        setOrders(res.orders)
      })
      .catch((err) => {
        if (cancelled) return
        setOrders([])
        setOrdersError(err instanceof Error ? err.message : 'Не удалось загрузить заказы')
      })
      .finally(() => {
        if (!cancelled) setOrdersLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [companyUuid, officeUuid, accessToken, reloadKey])

  const selectedOrder = React.useMemo(
    () => orders.find((o) => o.order_uuid === selectedOrderUuid) ?? null,
    [orders, selectedOrderUuid],
  )

  const exitEditing = React.useCallback(() => {
    setSelectedOrderUuid(null)
    setOrderPickerOpen(false)
    setPublishedIds(new Set())
    baselinePublishedRef.current = new Set()
    setOrderName('')
    setOrderDescription('')
    setEditorResetKey((k) => k + 1)
    baselineOrderTextRef.current = { name: '', description: '' }
    setPhotoCategories(new Map())
    baselinePhotoCategoriesRef.current = new Map()
    setOpenPhotoCategoryUuid(null)
    setFeedback(null)
    onExitEditing?.()
  }, [onExitEditing])

  React.useEffect(() => {
    if (!requestedOrderUuid) return
    const exists = orders.some((o) => o.order_uuid === requestedOrderUuid)
    if (!exists) return
    setSelectedOrderUuid(requestedOrderUuid)
    setOrderPickerOpen(false)
    setFeedback(null)
    onRequestedOrderHandled?.()
  }, [requestedOrderUuid, orders, onRequestedOrderHandled])

  React.useEffect(() => {
    if (!selectedOrder) {
      setPublishedIds(new Set())
      baselinePublishedRef.current = new Set()
      setOrderName('')
      setOrderDescription('')
      setEditorResetKey((k) => k + 1)
      baselineOrderTextRef.current = { name: '', description: '' }
      setPhotoCategories(new Map())
      baselinePhotoCategoriesRef.current = new Map()
      setOpenPhotoCategoryUuid(null)
      return
    }
    const next = new Set(selectedOrder.photos.filter((p) => p.is_published).map((p) => p.uuid))
    setPublishedIds(next)
    baselinePublishedRef.current = new Set(next)
    const name = selectedOrder.order_name ?? ''
    const description = selectedOrder.order_description ?? ''
    setOrderName(name)
    setOrderDescription(description)
    setEditorResetKey((k) => k + 1)
    baselineOrderTextRef.current = { name, description }

    const nextCats = new Map<string, GalleryCategory>()
    for (const p of selectedOrder.photos) {
      nextCats.set(p.uuid, resolveGallerySectionCategory(p.category ?? null))
    }
    setPhotoCategories(new Map(nextCats))
    baselinePhotoCategoriesRef.current = new Map(nextCats)
    setOpenPhotoCategoryUuid(null)
  }, [selectedOrder])

  React.useEffect(() => {
    if (!orderPickerOpen) return
    const onPointerDown = (e: PointerEvent) => {
      if (orderPickerRef.current && !orderPickerRef.current.contains(e.target as Node)) {
        setOrderPickerOpen(false)
      }
    }
    document.addEventListener('pointerdown', onPointerDown, true)
    return () => document.removeEventListener('pointerdown', onPointerDown, true)
  }, [orderPickerOpen])

  React.useEffect(() => {
    if (!openPhotoCategoryUuid) return
    const onPointerDown = () => setOpenPhotoCategoryUuid(null)
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [openPhotoCategoryUuid])

  const canUpdate = officeUuid ? tokenHasOrdersUpdateForOffice(accessToken, companyUuid, officeUuid) : false

  const publishedCount = publishedIds.size

  const previewOrder = React.useMemo<PublicGalleryOrder | null>(() => {
    if (!selectedOrder) return null
    const photos: PublicGalleryPhoto[] = selectedOrder.photos
      .filter((p) => publishedIds.has(p.uuid))
      .map((p) => ({
        uuid: p.uuid,
        url: p.url,
        category: (photoCategories.get(p.uuid) ?? resolveGallerySectionCategory(p.category ?? null)) as unknown as string,
        name: p.name ?? null,
        description: p.description ?? null,
        created_at: p.created_at,
        updated_at: p.updated_at,
      }))

    return {
      uuid: selectedOrder.order_uuid,
      number: selectedOrder.order_number,
      name: orderName.trim() ? orderName.trim() : null,
      description: isRichTextEmpty(orderDescription) ? null : orderDescription.trim(),
      materials: selectedOrder.materials,
      photos,
    }
  }, [selectedOrder, publishedIds, photoCategories, orderName, orderDescription])

  const previewSectionCategory = React.useMemo(() => {
    if (!previewOrder || previewOrder.photos.length === 0) return GALLERY_CATEGORIES[0] ?? 'ПРОЧЕЕ'
    const first = previewOrder.photos[0]
    return resolveGallerySectionCategory(first.category ?? null)
  }, [previewOrder])

  const togglePublished = (photoUuid: string) => {
    setFeedback(null)
    setPublishedIds((prev) => {
      const next = new Set(prev)
      if (next.has(photoUuid)) {
        next.delete(photoUuid)
        return next
      }
      next.add(photoUuid)
      return next
    })
  }

  const hasChanges =
    selectedOrder != null &&
    (() => {
      const baseText = baselineOrderTextRef.current
      if (orderName !== baseText.name) return true
      if (orderDescription !== baseText.description) return true
      const base = baselinePublishedRef.current
      if (publishedIds.size !== base.size) return true
      for (const id of publishedIds) {
        if (!base.has(id)) return true
      }
      const baseCats = baselinePhotoCategoriesRef.current
      if (photoCategories.size !== baseCats.size) return true
      for (const [photoUuid, cat] of photoCategories.entries()) {
        if (baseCats.get(photoUuid) !== cat) return true
      }
      return false
    })()

  const onSave = async () => {
    if (!selectedOrder || !officeUuid || !canUpdate) return
    setIsSaving(true)
    setFeedback(null)
    try {
      const baseText = baselineOrderTextRef.current
      const orderPatch: { name?: string | null; description?: string | null } = {}
      if (orderName !== baseText.name) orderPatch.name = orderName.trim() ? orderName.trim() : null
      if (orderDescription !== baseText.description) {
        orderPatch.description = isRichTextEmpty(orderDescription) ? null : orderDescription.trim()
      }

      if (Object.keys(orderPatch).length > 0) {
        const updated = await updateWebsiteOrder({
          companyUuid,
          officeUuid,
          orderUuid: selectedOrder.order_uuid,
          accessToken,
          patch: orderPatch,
        })
        const nextName = updated.name ?? ''
        const nextDesc = updated.description ?? ''
        setOrderName(nextName)
        setOrderDescription(nextDesc)
        setEditorResetKey((k) => k + 1)
        baselineOrderTextRef.current = { name: nextName, description: nextDesc }
      }

      const base = baselinePublishedRef.current
      const tasks: Promise<unknown>[] = []
      for (const photo of selectedOrder.photos) {
        const nextPub = publishedIds.has(photo.uuid)
        const prevPub = base.has(photo.uuid)
        if (nextPub === prevPub) continue
        tasks.push(
          updateWebsiteOrderPhoto({
            companyUuid,
            officeUuid,
            orderUuid: selectedOrder.order_uuid,
            attachmentUuid: photo.uuid,
            accessToken,
            patch: { is_published: nextPub },
          }),
        )
      }

      const baseCats = baselinePhotoCategoriesRef.current
      for (const photo of selectedOrder.photos) {
        const nextCat = photoCategories.get(photo.uuid) ?? resolveGallerySectionCategory(photo.category ?? null)
        const prevCat = baseCats.get(photo.uuid) ?? resolveGallerySectionCategory(photo.category ?? null)
        if (nextCat === prevCat) continue
        tasks.push(
          updateWebsiteOrderPhoto({
            companyUuid,
            officeUuid,
            orderUuid: selectedOrder.order_uuid,
            attachmentUuid: photo.uuid,
            accessToken,
            patch: { category: nextCat },
          }),
        )
      }

      await Promise.all(tasks)
      baselinePublishedRef.current = new Set(publishedIds)
      baselinePhotoCategoriesRef.current = new Map(photoCategories)
      setFeedback({ text: 'Сохранено', variant: 'success' })
      onSaved()

      try {
        const refreshed = await listWebsiteOrdersWithPhotos({
          companyUuid,
          officeUuid,
          accessToken,
          skip: 0,
          limit: 200,
        })
        setOrders(refreshed.orders)
      } catch {
        // ignore refresh errors; saved state is already on server
      }

      setSelectedOrderUuid(null)
      setOrderPickerOpen(false)
      setPublishedIds(new Set())
      baselinePublishedRef.current = new Set()
      setOrderName('')
      setOrderDescription('')
      setEditorResetKey((k) => k + 1)
      baselineOrderTextRef.current = { name: '', description: '' }
      setPhotoCategories(new Map())
      baselinePhotoCategoriesRef.current = new Map()
      setOpenPhotoCategoryUuid(null)
    } catch (err) {
      setFeedback({
        text: err instanceof Error ? err.message : 'Ошибка сохранения',
        variant: 'error',
      })
    } finally {
      setIsSaving(false)
    }
  }

  if (officeUuids.length === 0) {
    return (
      <section className="mt-xl rounded-md border border-border-main bg-bg-section p-xl shadow-card">
        <h2 className="text-h3 font-semibold text-text-main">Управление публикацией</h2>
        <p className="mt-m text-body text-text-muted">
          Нужны права <span className="font-medium text-text-main">orders:read:all</span> хотя бы для одного
          офиса компании, чтобы подгружать заказы из калькулятора.
        </p>
      </section>
    )
  }

  const orderLabel = (o: ManagerGalleryOrder) =>
    o.order_number?.trim() ? `№ ${o.order_number.trim()}` : o.order_uuid.slice(0, 8)

  return (
    <section className="mt-xl rounded-md border border-border-main bg-bg-section p-xl shadow-card">
      <div className="flex flex-wrap items-start justify-between gap-l">
        <div>
          <h2 className="text-h3 font-semibold text-text-main">Публикация в галерее</h2>
        </div>
        {feedback ? (
          <div
            className={cn(
              'text-body font-medium',
              feedback.variant === 'error' ? 'text-error' : 'text-text-main',
            )}
          >
            {feedback.text}
          </div>
        ) : null}
      </div>

      {officeUuids.length > 1 ? (
        <div className="mt-l">
          <span className="text-caption font-semibold uppercase text-text-muted mb-s block">Офис</span>
          <select
            className="w-full min-w-0 max-w-md rounded-sm border border-border-main bg-bg-section px-m py-sm text-body text-text-main outline-none focus:border-border-focus min-[400px]:py-[12px]"
            value={officeUuid}
            disabled={isSaving || ordersLoading}
            onChange={(e) => {
              setOfficeUuid(e.target.value)
              setSelectedOrderUuid(null)
              setOrderPickerOpen(false)
              setFeedback(null)
            }}
          >
            {officeUuids.map((id) => (
              <option key={id} value={id}>
                Офис {id.slice(0, 8)}…
              </option>
            ))}
          </select>
        </div>
      ) : null}

      {ordersError ? (
        <p className="mt-m text-body text-error">{ordersError}</p>
      ) : ordersLoading ? (
        <p className="mt-m text-body text-text-muted">Загрузка заказов…</p>
      ) : orders.length === 0 ? (
        <p className="mt-m text-body text-text-muted">Нет заказов с фотографиями в этом офисе.</p>
      ) : (
        <div className="mt-l grid min-w-0 grid-cols-1 gap-m">
          <div ref={orderPickerRef} className="relative flex flex-col w-full max-w-[900px]">
            <span className="text-caption font-semibold uppercase text-text-muted mb-s">Заказ</span>
            <button
              type="button"
              onClick={() => setOrderPickerOpen((o) => !o)}
              disabled={isSaving}
              aria-expanded={orderPickerOpen}
              aria-haspopup="listbox"
              aria-controls={orderListboxId}
              className={cn(
                'flex min-h-[2.75rem] w-full items-center justify-between gap-m rounded-sm border border-border-main bg-bg-section px-m py-m text-left transition-opacity min-[400px]:min-h-0 min-[400px]:py-s',
                isSaving && formControlDisabledSurfaceClassName,
              )}
            >
              <span className="min-w-0 flex-1 text-body font-medium text-text-main">
                {selectedOrder ? orderLabel(selectedOrder) : 'Выберите заказ'}
              </span>
              <ChevronDownIcon
                className={cn(
                  'h-5 w-5 shrink-0 text-primary transition-transform duration-200 ease-out',
                  orderPickerOpen && '-rotate-180',
                )}
              />
            </button>

            {orderPickerOpen ? (
              <div
                id={orderListboxId}
                role="listbox"
                aria-label="Заказы"
                className="absolute left-0 right-0 top-full z-20 mt-s max-h-60 overflow-auto rounded-md border border-border-main bg-bg-section py-s shadow-modal"
              >
                {orders.map((o) => {
                  const alreadyInGallery = o.photos.some((p) => p.is_published)
                  const disabled = isSaving || alreadyInGallery
                  return (
                  <button
                    key={o.order_uuid}
                    type="button"
                    role="option"
                    disabled={disabled}
                    aria-selected={o.order_uuid === selectedOrderUuid}
                    className={cn(
                      'flex min-h-[2.75rem] w-full flex-col justify-center gap-xs px-m py-m text-left transition-colors hover:bg-disabled/45 disabled:pointer-events-none disabled:opacity-50 min-[400px]:min-h-0 min-[400px]:py-s',
                      o.order_uuid === selectedOrderUuid && 'bg-disabled/50 font-semibold',
                    )}
                    onClick={() => {
                      if (alreadyInGallery) return
                      setSelectedOrderUuid(o.order_uuid)
                      setOrderPickerOpen(false)
                      setFeedback(null)
                    }}
                  >
                    <div className="flex items-baseline justify-between gap-m">
                      <span className="shrink-0 text-body font-semibold text-text-main">
                        {orderLabel(o)}
                      </span>
                      <span className="min-w-0 flex-1 text-caption text-text-muted truncate">
                        {o.order_name?.trim() ?? ''}
                      </span>
                    </div>
                    {alreadyInGallery ? (
                      <span className="text-mini font-semibold uppercase text-text-main">
                        Уже в галерее
                      </span>
                    ) : null}
                  </button>
                  )
                })}
              </div>
            ) : null}
          </div>
        </div>
      )}

      {selectedOrder ? (
        <div className="mt-xl space-y-m">
          <Input
            label="Название"
            value={orderName}
            onChange={(e) => {
              setOrderName(e.target.value)
              setFeedback(null)
            }}
            disabled={!canUpdate || isSaving}
            placeholder="—"
          />
          <div>
            <RichTextEditor
              key={editorResetKey}
              label="Описание"
              value={orderDescription}
              onChange={(html) => {
                setOrderDescription(html)
                setFeedback(null)
              }}
              disabled={!canUpdate || isSaving}
              resetKey={editorResetKey}
              noShadow
            />
          </div>

            <div>
              <div className="flex flex-wrap items-end justify-between gap-m">
                <div>
                  <span className="text-caption uppercase font-semibold mb-s text-text-muted block">
                    Фото заказа
                  </span>
                  <p className="text-caption text-text-muted">Отмечено для сайта: {publishedCount}</p>
                </div>
              {!canUpdate ? (
                <p className="text-caption text-error">Нет права orders:update для этого офиса.</p>
              ) : null}
            </div>

            <div
              className={cn(
                'mt-m rounded-md border border-border-main bg-bg-main p-m',
                selectedOrder.photos.length <= 4
                  ? 'lg:max-h-none lg:overflow-visible'
                  : 'max-h-80 overflow-y-auto',
              )}
            >
              <div className={cn('min-w-0', galleryMosaicGridClassName)}>
                {selectedOrder.photos.map((photo) => {
                  const published = publishedIds.has(photo.uuid)
                  const disabled = !canUpdate || isSaving
                  const category =
                    photoCategories.get(photo.uuid) ?? resolveGallerySectionCategory(photo.category ?? null)
                  const open = openPhotoCategoryUuid === photo.uuid
                  return (
                    <div key={photo.uuid} className="flex min-w-0 flex-col gap-m">
                      <button
                        type="button"
                        disabled={disabled}
                        onClick={() => togglePublished(photo.uuid)}
                        className={cn(
                          'relative overflow-hidden rounded-md border bg-disabled text-left transition-all',
                          published
                            ? 'border-primary ring-2 ring-primary ring-offset-2 ring-offset-bg-main'
                            : 'border-border-main hover:opacity-100',
                          disabled && 'opacity-50',
                        )}
                        aria-pressed={published}
                        aria-label={published ? 'Снять с публикации' : 'Публиковать на сайте'}
                      >
                        <div className="aspect-square w-full">
                          <img
                            src={photo.url}
                            alt={photo.name ?? ''}
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                        </div>
                        {published ? (
                          <span className="absolute left-s top-s inline-flex h-6 w-6 items-center justify-center rounded-sm border border-primary bg-primary p-xs shadow-card">
                            <CheckIcon className="h-4 w-4 text-bg-section transition-opacity" />
                          </span>
                        ) : null}
                      </button>

                      {published ? (
                        <div
                          className="relative min-w-0"
                          onPointerDown={(e) => {
                            e.stopPropagation()
                          }}
                        >
                          <button
                            type="button"
                            disabled={disabled}
                            aria-expanded={open}
                            aria-haspopup="listbox"
                            className={cn(
                              'flex w-full items-center justify-between gap-m rounded-sm border border-border-main bg-bg-section px-m py-s text-left text-caption font-medium text-text-main transition-opacity',
                              'max-[480px]:min-h-[2.75rem] max-[480px]:py-m',
                              disabled && formControlDisabledSurfaceClassName,
                            )}
                            onClick={() => {
                              if (disabled) return
                              setFeedback(null)
                              setOpenPhotoCategoryUuid((prev) => (prev === photo.uuid ? null : photo.uuid))
                            }}
                          >
                            <span className="min-w-0 flex-1 truncate">{formatCategoryLabel(category)}</span>
                            <ChevronDownIcon
                              className={cn(
                                'h-4 w-4 shrink-0 text-primary transition-transform duration-200 ease-out',
                                open && '-rotate-180',
                              )}
                            />
                          </button>

                          {open ? (
                            <div
                              role="listbox"
                              aria-label="Категории"
                              className="news-scrollbar absolute left-0 right-0 top-full z-20 mt-s max-h-72 overflow-auto rounded-md border border-border-main bg-bg-section py-s shadow-modal"
                            >
                              {GALLERY_CATEGORIES.map((c) => {
                                const selected = c === category
                                return (
                                  <button
                                    key={c}
                                    type="button"
                                    role="option"
                                    aria-selected={selected}
                                    className={cn(
                                      'flex w-full items-center justify-between gap-m px-m py-s text-left text-caption text-text-main transition-colors hover:bg-disabled/45',
                                      'max-[480px]:min-h-[2.75rem] max-[480px]:py-m',
                                      selected && 'bg-disabled/50 font-semibold',
                                    )}
                                    onClick={() => {
                                      setFeedback(null)
                                      setPhotoCategories((prev) => {
                                        const next = new Map(prev)
                                        next.set(photo.uuid, c)
                                        return next
                                      })
                                    }}
                                  >
                                    <span className="min-w-0 flex-1">{formatCategoryLabel(c)}</span>
                                    <span
                                      className={cn(
                                        'inline-flex shrink-0 items-center justify-center rounded-full border transition-colors',
                                        'h-[clamp(0.8125rem,calc(0.68rem+0.55vw),1.0625rem)] w-[clamp(0.8125rem,calc(0.68rem+0.55vw),1.0625rem)]',
                                        selected ? 'border-primary bg-primary' : 'border-border-main bg-transparent',
                                      )}
                                      aria-hidden="true"
                                    >
                                      {selected ? (
                                        <span
                                          className="shrink-0 rounded-full bg-bg-section [height:clamp(0.1875rem,calc(0.12rem+0.35vw),0.375rem)] [width:clamp(0.1875rem,calc(0.12rem+0.35vw),0.375rem)]"
                                        />
                                      ) : null}
                                    </span>
                                  </button>
                                )
                              })}
                            </div>
                          ) : null}
                        </div>
                      ) : null}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-start gap-s gap-y-m pt-m">
            <Button
              type="button"
              variant="secondary"
              disabled={!previewOrder || previewOrder.photos.length === 0 || isSaving}
              onClick={() => {
                setPreviewOpen(true)
                setPreviewLightbox(null)
              }}
            >
              Предпросмотр
            </Button>
            <Button
              type="button"
              variant="secondary"
              disabled={isSaving}
              onClick={() => {
                exitEditing()
              }}
            >
              Отменить
            </Button>
            <Button
              type="button"
              variant="primary"
              disabled={!canUpdate || !hasChanges || isSaving}
              onClick={() => void onSave()}
            >
              {isSaving ? 'Сохранение…' : 'Сохранить'}
            </Button>
          </div>
        </div>
      ) : null}

      <GalleryOrderDetailModal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        sectionCategory={previewSectionCategory}
        order={previewOrder}
        canManage={true}
        onEdit={() => setPreviewOpen(false)}
        onPhotoClick={(photo) => {
          setPreviewLightbox({ url: photo.url, alt: photo.name?.trim() || 'Фото' })
        }}
      />

      <ImageLightbox
        open={Boolean(previewLightbox)}
        onClose={() => setPreviewLightbox(null)}
        slides={previewLightbox ? [{ url: previewLightbox.url, alt: previewLightbox.alt }] : []}
        initialIndex={0}
        allowNavigate={false}
        showCaption={false}
      />
    </section>
  )
}
