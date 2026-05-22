import { createRoute, useNavigate, useSearch } from '@tanstack/react-router'
import * as React from 'react'
import { Route as RootRoute } from './__root'

import { MaterialCategoryCarousel } from '../components/ui/MaterialCategoryCarousel'
import { MaterialDetailsModal, type MaterialDetailsModalMaterial } from '../components/ui/MaterialDetailsModal'
import {
  MATERIAL_PAGE_CATEGORIES,
  resolveMaterialPageCategory,
  type MaterialPageCategory,
} from '../constants/materialCategories'
import { getWebsiteMaterial, listWebsiteMaterials, type WebsiteMaterial } from '../lib/api'
import { getWebsiteCompanyUuid } from '../lib/websiteConfig'

const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Crect width='100%25' height='100%25' fill='%23EAEBEA'/%3E%3C/svg%3E"

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: 'materials',
  validateSearch: (search: Record<string, unknown>) => {
    const raw = search.material
    const material = typeof raw === 'string' && raw.trim() ? raw.trim() : null
    return { material }
  },
  component: MaterialsPage,
})

function toModalMaterial(m: WebsiteMaterial): MaterialDetailsModalMaterial {
  return {
    imageUrl: m.url ?? null,
    category: m.type?.trim() || 'Материал',
    title: m.name,
    description: m.description ?? null,
    producer: m.producer ?? null,
    color: m.color ?? null,
    collection: m.collection ?? null,
    thickness: m.thickness ?? null,
  }
}

function MaterialsPage() {
  const companyUuid = getWebsiteCompanyUuid()
  const { material: requestedMaterialUuid } = useSearch({ from: Route.id })
  const navigate = useNavigate({ from: Route.id })
  const [materials, setMaterials] = React.useState<WebsiteMaterial[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const [detail, setDetail] = React.useState<WebsiteMaterial | null>(null)
  const dismissedRequestedUuidRef = React.useRef<string | null>(null)

  const detailModalMaterial = React.useMemo<MaterialDetailsModalMaterial | null>(
    () => (detail ? toModalMaterial(detail) : null),
    [detail],
  )

  const materialsByCategory = React.useMemo(() => {
    const buckets: Record<MaterialPageCategory, WebsiteMaterial[]> = {
      'КВАРЦЕВЫЙ АГЛОМЕРАТ': [],
      'АКРИЛОВЫЙ КАМЕНЬ': [],
      'HPL-ПЛАСТИК': [],
    }
    for (const m of materials) {
      const cat = resolveMaterialPageCategory(m.type)
      if (cat) buckets[cat].push(m)
    }
    return buckets
  }, [materials])

  React.useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    void listWebsiteMaterials({ companyUuid, skip: 0, limit: 1000 })
      .then((res) => {
        if (cancelled) return
        setMaterials(res.materials)
      })
      .catch((e) => {
        if (cancelled) return
        setMaterials([])
        setError(e instanceof Error ? e.message : 'Не удалось загрузить материалы')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [companyUuid])

  React.useEffect(() => {
    if (!requestedMaterialUuid) return
    if (loading) return
    if (dismissedRequestedUuidRef.current === requestedMaterialUuid && !detail) return
    if (detail?.uuid === requestedMaterialUuid) return

    const inList = materials.find((m) => m.uuid === requestedMaterialUuid) ?? null
    if (inList) {
      setDetail(inList)
      return
    }

    let cancelled = false
    void getWebsiteMaterial({ companyUuid, materialUuid: requestedMaterialUuid })
      .then((m) => {
        if (cancelled) return
        setDetail(m)
      })
      .catch(() => {
      })
    return () => {
      cancelled = true
    }
  }, [requestedMaterialUuid, loading, materials, detail?.uuid, companyUuid])

  React.useEffect(() => {
    if (!requestedMaterialUuid) {
      dismissedRequestedUuidRef.current = null
      return
    }
    if (dismissedRequestedUuidRef.current && dismissedRequestedUuidRef.current !== requestedMaterialUuid) {
      dismissedRequestedUuidRef.current = null
    }
  }, [requestedMaterialUuid])

  return (
    <div className="mt-xxl mb-xxl flex-1 flex flex-col gap-xxl">
      <section className="w-full bg-bg-section py-xxl">
        <div className="max-w-full mx-auto px-xxl">
          <h1 className="text-h1 font-bold text-text-main">Материалы</h1>

          {error ? <p className="mt-xl text-body text-error">{error}</p> : null}
          {loading ? <p className="mt-xl text-body text-text-muted">Загрузка…</p> : null}

          {!loading && !error ? (
            <div className="mt-xl flex flex-col gap-xxl">
              {MATERIAL_PAGE_CATEGORIES.map((category) => (
                <MaterialCategoryCarousel
                  key={category}
                  category={category}
                  materials={materialsByCategory[category]}
                  fallbackImage={FALLBACK_IMAGE}
                  onLearnMore={setDetail}
                />
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <MaterialDetailsModal
        open={Boolean(detailModalMaterial)}
        onClose={() => {
          setDetail(null)
          if (requestedMaterialUuid) {
            dismissedRequestedUuidRef.current = requestedMaterialUuid
            void navigate({
              search: { material: null } as never,
              replace: true,
            })
          }
        }}
        material={detailModalMaterial ?? toModalMaterial({ uuid: 'stub', name: 'Материал', type: 'Материал' })}
      />
    </div>
  )
}

