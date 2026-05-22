import { Link } from '@tanstack/react-router'
import * as React from 'react'

import { MaterialCard } from '../ui/MaterialCard'
import { MaterialDetailsModal, type MaterialDetailsModalMaterial } from '../ui/MaterialDetailsModal'
import { Button } from '../ui/Button'
import { ArrowRightIcon } from '../ui/icons/ArrowRightIcon'
import { listWebsiteMaterials, type WebsiteMaterial } from '../../lib/api'
import { sectionGhostNavLinkClassName, sectionNavArrowIconClassName } from '../../lib/iconClasses'
import { getWebsiteCompanyUuid } from '../../lib/websiteConfig'

import CorianMontBlancImage from '../../images/materials/CorianMontBlanc.png'

const MATERIAL_PLACEHOLDER_IMAGE = CorianMontBlancImage

const MODAL_MATERIAL: MaterialDetailsModalMaterial = {
  imageUrl: MATERIAL_PLACEHOLDER_IMAGE,
  category: 'АКРИЛОВЫЙ КАМЕНЬ',
  title: 'Corian Mont Blanc',
  description: 'Бесшовное соединение элементов, исключительная гигиеничность поверхности.',
  producer: '—',
  color: '—',
  collection: '—',
  thickness: '—',
}

const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Crect width='100%25' height='100%25' fill='%23EAEBEA'/%3E%3C/svg%3E"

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

export function MaterialsSection() {
  const companyUuid = getWebsiteCompanyUuid()
  const [materials, setMaterials] = React.useState<WebsiteMaterial[]>([])
  const [selectedMaterial, setSelectedMaterial] = React.useState<MaterialDetailsModalMaterial | null>(null)
  const isModalOpen = !!selectedMaterial

  React.useEffect(() => {
    let cancelled = false
    void listWebsiteMaterials({ companyUuid, skip: 0, limit: 1000 })
      .then((res) => {
        if (cancelled) return
        const all = res.materials
        setMaterials(all.slice(Math.max(0, all.length - 4)))
      })
      .catch(() => {
        if (!cancelled) setMaterials([])
      })
    return () => {
      cancelled = true
    }
  }, [companyUuid])

  return (
    <section className="w-full bg-bg-section py-xxl">
      <div className="max-w-full mx-auto px-xxl">
        <div className="mb-xl flex flex-wrap items-center justify-between gap-m min-[540px]:gap-xl">
          <h2 className="text-h2 font-bold text-text-main">Материалы</h2>

          <Button variant="ghost" asChild>
            <Link
              to="/materials"
              search={{ material: null } as never}
              className={sectionGhostNavLinkClassName}
            >
              ВСЕ МАТЕРИАЛЫ
              <ArrowRightIcon className={sectionNavArrowIconClassName} aria-hidden />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-m min-[540px]:gap-xl lg:grid-cols-4">
          {materials.map((m) => (
            <MaterialCard
              key={m.uuid}
              image={m.url ?? FALLBACK_IMAGE}
              category={m.type?.trim() || 'Материал'}
              title={m.name}
              onLearnMore={() => setSelectedMaterial(toModalMaterial(m))}
            />
          ))}
        </div>
      </div>

      <MaterialDetailsModal
        open={isModalOpen}
        onClose={() => setSelectedMaterial(null)}
        material={selectedMaterial ?? MODAL_MATERIAL}
      />
    </section>
  )
}

