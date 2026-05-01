import { createRoute } from '@tanstack/react-router'
import * as React from 'react'
import { Route as RootRoute } from './__root'

import { GalleryManagerPanel } from '../components/sections/GalleryManagerPanel'
import { GalleryCategoryCarousel } from '../components/ui/GalleryCategoryCarousel'
import { ImageLightbox } from '../components/ui/ImageLightbox'
import { Button } from '../components/ui/Button'
import { GALLERY_CATEGORIES } from '../constants/galleryCategories'
import { type GalleryImage, listGalleryImages } from '../lib/api'
import { useRerenderOnAuthChange } from '../hooks/useRerenderOnAuthChange'
import { getValidAccessToken, tokenHasWebsiteManageScope } from '../lib/auth'
import { getWebsiteCompanyUuid } from '../lib/websiteConfig'

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: 'gallery',
  component: GalleryPage,
})

const FIRST_GALLERY_CATEGORY = GALLERY_CATEGORIES[0]
const REST_GALLERY_CATEGORIES = GALLERY_CATEGORIES.slice(1)

function GalleryPage() {
  useRerenderOnAuthChange()
  const companyUuid = getWebsiteCompanyUuid()
  const accessToken = getValidAccessToken()
  const isManager = accessToken ? tokenHasWebsiteManageScope(accessToken, companyUuid) : false
  const showManagerPanel = Boolean(isManager && accessToken)

  const [byCategory, setByCategory] = React.useState<Record<string, GalleryImage[]>>({})
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const [lightbox, setLightbox] = React.useState<{ url: string; alt: string } | null>(null)

  const loadAll = React.useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const next: Record<string, GalleryImage[]> = {}
      // One request (faster) then group by category.
      const res = await listGalleryImages({ companyUuid, skip: 0, limit: 500 })
      for (const category of GALLERY_CATEGORIES) next[category] = []
      for (const img of res.images) {
        if (!next[img.category]) next[img.category] = []
        next[img.category].push(img)
      }
      setByCategory(next)
    } catch (err) {
      setByCategory({})
      setError(err instanceof Error ? err.message : 'Не удалось загрузить галерею')
    } finally {
      setLoading(false)
    }
  }, [companyUuid])

  const reloadCategory = React.useCallback(
    async (category: string) => {
      const res = await listGalleryImages({ companyUuid, category, skip: 0, limit: 40 })
      setByCategory((prev) => ({ ...prev, [category]: res.images }))
    },
    [companyUuid],
  )

  React.useEffect(() => {
    void loadAll()
  }, [loadAll])

  const showGalleries = !loading && !error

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
          <div className="max-w-full mx-auto px-xxl">
            <h1 className="text-h1 font-bold text-text-main">Галерея</h1>
            <GalleryManagerPanel
              companyUuid={companyUuid}
              accessToken={accessToken}
              onUploaded={(category) => {
                void reloadCategory(category)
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
                  images={byCategory[FIRST_GALLERY_CATEGORY] ?? []}
                  onImageClick={(img) =>
                    setLightbox({ url: img.url, alt: img.name || FIRST_GALLERY_CATEGORY })
                  }
                />
              </div>
            ) : null}
          </div>
        </section>
      )}

      {showGalleries && showManagerPanel
        ? GALLERY_CATEGORIES.map((category) => (
            <section key={category} className="w-full bg-bg-section py-xxl">
              <div className="max-w-full mx-auto px-xxl">
                <GalleryCategoryCarousel
                  category={category}
                  images={byCategory[category] ?? []}
                  onImageClick={(img) =>
                    setLightbox({ url: img.url, alt: img.name || category })
                  }
                />
              </div>
            </section>
          ))
        : null}

      {showGalleries && !showManagerPanel
        ? REST_GALLERY_CATEGORIES.map((category) => (
            <section key={category} className="w-full bg-bg-section py-xxl">
              <div className="max-w-full mx-auto px-xxl">
                <GalleryCategoryCarousel
                  category={category}
                  images={byCategory[category] ?? []}
                  onImageClick={(img) =>
                    setLightbox({ url: img.url, alt: img.name || category })
                  }
                />
              </div>
            </section>
          ))
        : null}

      <ImageLightbox
        open={Boolean(lightbox)}
        onClose={() => setLightbox(null)}
        imageUrl={lightbox?.url ?? ''}
        imageAlt={lightbox?.alt ?? ''}
      />
    </div>
  )
}
