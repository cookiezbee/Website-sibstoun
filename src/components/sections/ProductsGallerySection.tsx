import * as React from 'react'
import { useNavigate } from '@tanstack/react-router'

import { GALLERY_CATEGORIES, resolveGallerySectionCategory } from '../../constants/galleryCategories'
import { useRerenderOnAuthChange } from '../../hooks/useRerenderOnAuthChange'
import {
  listPublicGallery,
  listWebsiteOrdersWithPhotos,
  updateWebsiteOrderPhoto,
  type PublicGalleryOrder,
} from '../../lib/api'
import { getValidAccessToken, tokenHasWebsiteManageScope, tokenOfficeUuidsWithOrdersReadAll } from '../../lib/auth'
import { getWebsiteCompanyUuid } from '../../lib/websiteConfig'
import { GalleryOrderDetailModal } from '../ui/GalleryOrderDetailModal'
import { pickOrderPhotosForGallerySection } from '../../lib/galleryOrderPhotos'
import { ImageLightbox, type ImageLightboxSlide } from '../ui/ImageLightbox'
import { ProductCardSlider } from '../ui/ProductCardSlider'

function orderTitle(order: PublicGalleryOrder): string {
  const name = order.name?.trim()
  if (name) return name
  const num = order.number?.trim()
  if (num) return `Заказ ${num}`
  return 'Работа'
}

export function ProductsGallerySection() {
  useRerenderOnAuthChange()
  const navigate = useNavigate()
  const companyUuid = getWebsiteCompanyUuid()
  const accessToken = getValidAccessToken()
  const canManageGallery = Boolean(
    accessToken && tokenHasWebsiteManageScope(accessToken, companyUuid),
  )

  const [orders, setOrders] = React.useState<PublicGalleryOrder[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const [detail, setDetail] = React.useState<{ sectionCategory: string; order: PublicGalleryOrder } | null>(null)
  const [lightbox, setLightbox] = React.useState<{ slides: ImageLightboxSlide[]; initialIndex: number } | null>(null)

  React.useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    void listPublicGallery({ companyUuid, skip: 0, limit: 500 })
      .then((res) => {
        if (cancelled) return
        setOrders(res.orders)
      })
      .catch((e) => {
        if (cancelled) return
        setOrders([])
        setError(e instanceof Error ? e.message : 'Не удалось загрузить галерею')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [companyUuid])

  const byCategory = React.useMemo(() => {
    const map: Record<string, PublicGalleryOrder[]> = {}
    for (const c of GALLERY_CATEGORIES) map[c] = []
    for (const order of orders) {
      const seen = new Set<string>()
      for (const p of order.photos) {
        const cat = resolveGallerySectionCategory(p.category ?? null)
        if (seen.has(cat)) continue
        seen.add(cat)
        map[cat]?.push(order)
      }
    }
    return map
  }, [orders])

  const emptyText = 'Пока нет работ'

  const reloadGallery = React.useCallback(() => {
    void listPublicGallery({ companyUuid, skip: 0, limit: 500 })
      .then((res) => setOrders(res.orders))
      .catch(() => setOrders([]))
  }, [companyUuid])

  const unpublishOrderFromWebsite = React.useCallback(async () => {
    if (!accessToken || !detail?.order.uuid) return
    const orderUuid = detail.order.uuid
    const officeUuids = tokenOfficeUuidsWithOrdersReadAll(accessToken, companyUuid)
    for (const officeUuid of officeUuids) {
      const res = await listWebsiteOrdersWithPhotos({
        companyUuid,
        officeUuid,
        accessToken,
        skip: 0,
        limit: 300,
      })
      const m = res.orders.find((o) => o.order_uuid === orderUuid)
      if (!m) continue
      await Promise.all(
        m.photos.map((p) =>
          updateWebsiteOrderPhoto({
            companyUuid,
            officeUuid,
            orderUuid,
            attachmentUuid: p.uuid,
            accessToken,
            patch: { is_published: false },
          }),
        ),
      )
      setDetail(null)
      reloadGallery()
      return
    }
  }, [accessToken, companyUuid, detail?.order.uuid, reloadGallery])

  return (
    <section className="w-full bg-bg-section py-xxl">
      <div className="max-w-full mx-auto px-xxl">
        <h2 className="text-h2 font-bold text-text-main">Галерея продукции</h2>

        <div className="mt-xl grid grid-cols-2 gap-m min-[540px]:gap-xl lg:grid-cols-4">
          {error ? <p className="text-body text-text-muted">{error}</p> : null}
          {loading ? <p className="text-body text-text-muted">Загрузка…</p> : null}

          {!loading && !error
            ? GALLERY_CATEGORIES.map((category) => {
                const ordersIn = byCategory[category] ?? []
                const covers = ordersIn
                  .map((o) => {
                    const cover = o.photos.find(
                      (p) => resolveGallerySectionCategory(p.category ?? null) === category,
                    )
                    return cover ? { order: o, url: cover.url, name: cover.name } : null
                  })
                  .filter(Boolean) as Array<{ order: PublicGalleryOrder; url: string; name: string | null | undefined }>

                return (
                  <ProductCardSlider
                    key={category}
                    category={category}
                    images={covers.map((c) => c.url)}
                    emptyText={emptyText}
                    onImageClick={(idx) => {
                      const picked = covers[idx]
                      if (!picked) return
                      setDetail({ sectionCategory: category, order: picked.order })
                    }}
                  />
                )
              })
            : null}
        </div>
      </div>

      <GalleryOrderDetailModal
        open={Boolean(detail)}
        onClose={() => setDetail(null)}
        sectionCategory={detail?.sectionCategory ?? ''}
        order={detail?.order ?? null}
        canManage={canManageGallery}
        onEdit={() => {
          const uuid = detail?.order.uuid
          if (!uuid) return
          setDetail(null)
          void navigate({ to: '/gallery', search: { editOrder: uuid } as never })
        }}
        onDelete={canManageGallery && accessToken ? unpublishOrderFromWebsite : undefined}
        onPhotoClick={(photo) => {
          if (!detail) return
          const photos = pickOrderPhotosForGallerySection(detail.order, detail.sectionCategory)
          const initialIndex = Math.max(0, photos.findIndex((p) => p.uuid === photo.uuid))
          const title = orderTitle(detail.order)
          const slides: ImageLightboxSlide[] = photos.map((p) => ({
            url: p.url,
            alt: p.name?.trim() || title,
          }))
          setLightbox({ slides, initialIndex })
        }}
      />

      <ImageLightbox
        open={Boolean(lightbox)}
        onClose={() => setLightbox(null)}
        slides={lightbox?.slides ?? []}
        initialIndex={lightbox?.initialIndex ?? 0}
        allowNavigate={(lightbox?.slides.length ?? 0) > 1}
        showCaption={false}
      />
    </section>
  )
}