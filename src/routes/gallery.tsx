import { createRoute, useNavigate, useSearch } from '@tanstack/react-router'
import * as React from 'react'
import { Route as RootRoute } from './__root'

import { GALLERY_CATEGORIES, resolveGallerySectionCategory } from '../constants/galleryCategories'
import { GalleryManagerPanel } from '../components/sections/GalleryManagerPanel'
import { GalleryCategoryCarousel, type GalleryCarouselCard } from '../components/ui/GalleryCategoryCarousel'
import { GalleryOrderDetailModal } from '../components/ui/GalleryOrderDetailModal'
import { ImageLightbox, type ImageLightboxSlide } from '../components/ui/ImageLightbox'
import { Button } from '../components/ui/Button'
import {
  listPublicGallery,
  listWebsiteOrdersWithPhotos,
  updateWebsiteOrderPhoto,
  type ManagerGalleryOrder,
  type PublicGalleryOrder,
  type PublicGalleryPhoto,
} from '../lib/api'
import { useRerenderOnAuthChange } from '../hooks/useRerenderOnAuthChange'
import {
  getValidAccessToken,
  tokenHasWebsiteManageScope,
  tokenOfficeUuidsWithOrdersReadAll,
} from '../lib/auth'
import { pickOrderPhotosForGallerySection } from '../lib/galleryOrderPhotos'
import { getWebsiteCompanyUuid } from '../lib/websiteConfig'

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: 'gallery',
  validateSearch: (search: Record<string, unknown>) => {
    const raw = search.editOrder
    const editOrder = typeof raw === 'string' && raw.trim() ? raw.trim() : null
    return { editOrder }
  },
  component: GalleryPage,
})

const FIRST_GALLERY_CATEGORY = GALLERY_CATEGORIES[0]
const REST_GALLERY_CATEGORIES = GALLERY_CATEGORIES.slice(1)

function categoryAnchorId(category: string): string {
  return `gallery-carousel-${encodeURIComponent(category)}`
}

function orderTitle(order: PublicGalleryOrder): string {
  const name = order.name?.trim()
  if (name) return name
  const num = order.number?.trim()
  if (num) return `Заказ ${num}`
  return 'Работа'
}

function buildCardsByCategory(orders: PublicGalleryOrder[]): Record<string, GalleryCarouselCard[]> {
  const byCat: Record<string, GalleryCarouselCard[]> = {}
  for (const c of GALLERY_CATEGORIES) byCat[c] = []

  for (const order of orders) {
    const sectionSet = new Set<string>()
    for (const p of order.photos) {
      sectionSet.add(resolveGallerySectionCategory(p.category ?? null))
    }
    for (const section of sectionSet) {
      const photosInSection = order.photos.filter(
        (p) => resolveGallerySectionCategory(p.category ?? null) === section,
      )
      const coverPhoto = photosInSection[0]
      if (!coverPhoto) continue
      const orderKey = order.uuid ?? coverPhoto.uuid
      byCat[section]?.push({
        reactKey: `${section}:${orderKey}`,
        sectionCategory: section,
        order,
        photosInSection,
        coverPhoto,
        title: orderTitle(order),
      })
    }
  }

  return byCat
}

function GalleryPage() {
  useRerenderOnAuthChange()
  const companyUuid = getWebsiteCompanyUuid()
  const accessToken = getValidAccessToken()
  const isManager = accessToken ? tokenHasWebsiteManageScope(accessToken, companyUuid) : false
  const showManagerPanel = Boolean(isManager && accessToken)
  const { editOrder } = useSearch({ from: Route.id })
  const navigate = useNavigate({ from: Route.id })

  const [orders, setOrders] = React.useState<PublicGalleryOrder[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const [detailCard, setDetailCard] = React.useState<GalleryCarouselCard | null>(null)
  const [lightbox, setLightbox] = React.useState<{ slides: ImageLightboxSlide[]; initialIndex: number } | null>(null)
  const [managerIndex, setManagerIndex] = React.useState<Map<string, ManagerGalleryOrder>>(() => new Map())
  const [panelRequestOrderUuid, setPanelRequestOrderUuid] = React.useState<string | null>(null)
  const managerPanelRef = React.useRef<HTMLDivElement | null>(null)
  const [managerPanelReloadKey, setManagerPanelReloadKey] = React.useState(0)

  const cardsByCategory = React.useMemo(() => buildCardsByCategory(orders), [orders])

  const loadAll = React.useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await listPublicGallery({ companyUuid, skip: 0, limit: 500 })
      setOrders(res.orders)
    } catch (err) {
      setOrders([])
      setError(err instanceof Error ? err.message : 'Не удалось загрузить галерею')
    } finally {
      setLoading(false)
    }
  }, [companyUuid])

  React.useEffect(() => {
    void loadAll()
  }, [loadAll])

  const loadManagerIndex = React.useCallback(async () => {
    if (!showManagerPanel || !accessToken) {
      setManagerIndex(new Map())
      return
    }
    const officeUuids = tokenOfficeUuidsWithOrdersReadAll(accessToken, companyUuid)
    if (officeUuids.length === 0) {
      setManagerIndex(new Map())
      return
    }
    const results = await Promise.all(
      officeUuids.map((officeUuid) =>
        listWebsiteOrdersWithPhotos({ companyUuid, officeUuid, accessToken, skip: 0, limit: 300 }),
      ),
    )
    const next = new Map<string, ManagerGalleryOrder>()
    for (const res of results) for (const o of res.orders) next.set(o.order_uuid, o)
    setManagerIndex(next)
  }, [showManagerPanel, accessToken, companyUuid])

  React.useEffect(() => {
    void loadManagerIndex()
  }, [loadManagerIndex])

  React.useEffect(() => {
    if (!editOrder) return
    setPanelRequestOrderUuid(editOrder)
    void navigate({
      search: { editOrder: null } as never,
      replace: true,
    })
    requestAnimationFrame(() => {
      managerPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }, [editOrder, navigate])

  const showGalleries = !loading && !error

  const openOrderPhotosLightbox = React.useCallback(
    (photo: PublicGalleryPhoto, card: GalleryCarouselCard) => {
      const photos = pickOrderPhotosForGallerySection(card.order, card.sectionCategory)
      const initialIndex = Math.max(0, photos.findIndex((p) => p.uuid === photo.uuid))
      const title = orderTitle(card.order)
      const slides: ImageLightboxSlide[] = photos.map((p) => ({
        url: p.url,
        alt: p.name?.trim() || title,
      }))
      setLightbox({ slides, initialIndex })
    },
    [],
  )

  const errorBlock = error ? (
    <div className="mt-xl rounded-md border border-border-main bg-bg-section p-xl shadow-card">
      <p className="text-body font-medium text-text-main">Ошибка: {error}</p>
      <Button variant="primary" className="mt-m" onClick={() => void loadAll()}>
        Повторить
      </Button>
    </div>
  ) : null

  const loadingBlock = loading ? (
    <div className="mt-xl text-body text-text-muted">Загрузка…</div>
  ) : null

  return (
    <div className="mt-xxl mb-xxl flex-1 flex flex-col gap-xxl">
      {showManagerPanel && accessToken ? (
        <section className="w-full bg-bg-section py-xxl">
          <div ref={managerPanelRef} className="max-w-full mx-auto px-xxl">
            <h1 className="text-h1 font-bold text-text-main">Галерея</h1>
            <GalleryManagerPanel
              companyUuid={companyUuid}
              accessToken={accessToken}
              requestedOrderUuid={panelRequestOrderUuid}
              onRequestedOrderHandled={() => setPanelRequestOrderUuid(null)}
              reloadKey={managerPanelReloadKey}
              onExitEditing={() => {
                managerPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}
              onSaved={() => {
                managerPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                void loadAll()
                setManagerPanelReloadKey((k) => k + 1)
              }}
            />
            {errorBlock}
            {loadingBlock}
          </div>
        </section>
      ) : (
        <section className="w-full bg-bg-section py-xxl">
          <div className="max-w-full mx-auto px-xxl">
            <h1 className="text-h1 font-bold text-text-main">Галерея</h1>
            {errorBlock}
            {loadingBlock}
            {showGalleries && FIRST_GALLERY_CATEGORY ? (
              <div className="mt-xl">
                <GalleryCategoryCarousel
                  category={FIRST_GALLERY_CATEGORY}
                  cards={cardsByCategory[FIRST_GALLERY_CATEGORY] ?? []}
                  onCardClick={setDetailCard}
                />
              </div>
            ) : null}
          </div>
        </section>
      )}

      {showGalleries && showManagerPanel
        ? GALLERY_CATEGORIES.map((category) => (
            <section
              key={category}
              id={categoryAnchorId(category)}
              className="w-full bg-bg-section py-xxl"
            >
              <div className="max-w-full mx-auto px-xxl">
                <GalleryCategoryCarousel
                  category={category}
                  cards={cardsByCategory[category] ?? []}
                  onCardClick={setDetailCard}
                />
              </div>
            </section>
          ))
        : null}

      {showGalleries && !showManagerPanel
        ? REST_GALLERY_CATEGORIES.map((category) => (
            <section
              key={category}
              id={categoryAnchorId(category)}
              className="w-full bg-bg-section py-xxl"
            >
              <div className="max-w-full mx-auto px-xxl">
                <GalleryCategoryCarousel
                  category={category}
                  cards={cardsByCategory[category] ?? []}
                  onCardClick={setDetailCard}
                />
              </div>
            </section>
          ))
        : null}

      <GalleryOrderDetailModal
        open={Boolean(detailCard)}
        onClose={() => setDetailCard(null)}
        sectionCategory={detailCard?.sectionCategory ?? ''}
        order={detailCard?.order ?? null}
        canManage={Boolean(isManager && accessToken)}
        onEdit={() => {
          const orderUuid = detailCard?.order.uuid
          if (orderUuid) setPanelRequestOrderUuid(orderUuid)
          setDetailCard(null)
          requestAnimationFrame(() => {
            managerPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          })
        }}
        onDelete={
          showManagerPanel && accessToken
            ? async () => {
                const orderUuid = detailCard?.order.uuid
                if (!orderUuid) return
                const m = managerIndex.get(orderUuid)
                if (!m) return
                const tasks = m.photos
                  .map((p) =>
                    updateWebsiteOrderPhoto({
                      companyUuid,
                      officeUuid: m.officeUuid,
                      orderUuid,
                      attachmentUuid: p.uuid,
                      accessToken,
                      patch: { is_published: false },
                    }),
                  )
                await Promise.all(tasks)
                await loadAll()
                await loadManagerIndex()
                setManagerPanelReloadKey((k) => k + 1)
                setDetailCard(null)
              }
            : undefined
        }
        onPhotoClick={(photo) => {
          if (!detailCard) return
          openOrderPhotosLightbox(photo, detailCard)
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
    </div>
  )
}
