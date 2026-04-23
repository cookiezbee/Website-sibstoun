import { Link } from '@tanstack/react-router'
import * as React from 'react'

import { MaterialCard } from '../ui/MaterialCard'
import { MaterialDetailsModal } from '../ui/MaterialDetailsModal'
import { ArrowRightIcon } from '../ui/icons/ArrowRightIcon'

import CorianMontBlancImage from '../../images/materials/CorianMontBlanc.png'

type Material = {
  imagePlaceholderUrl: string
  category: string
  title: string
  characteristics: string
  application: string
  advantages: string
}

const MATERIAL_PLACEHOLDER_IMAGE = CorianMontBlancImage

const MODAL_MATERIAL: Material = {
  imagePlaceholderUrl: MATERIAL_PLACEHOLDER_IMAGE,
  category: 'АКРИЛОВЫЙ КАМЕНЬ',
  title: 'Corian Mont Blanc',
  characteristics:
    'Бесшовное соединение элементов, исключительная гигиеничность поверхности.',
  application:
    'Кухонные столешницы высшего класса, отделка ванных комнат, бесшовные подоконники.',
  advantages:
    'Возможность полной реставрации, абсолютная устойчивость к влаге и пятнам.',
}

const MATERIALS = Array.from({ length: 4 }, (_, index) => ({
  id: String(index),
  category: 'АКРИЛОВЫЙ КАМЕНЬ',
  title: 'Corian Mont Blanc',
  image: MATERIAL_PLACEHOLDER_IMAGE,
}))

export function MaterialsSection() {
  const [selectedMaterial, setSelectedMaterial] = React.useState<Material | null>(
    null,
  )
  const isModalOpen = !!selectedMaterial

  return (
    <section className="w-full bg-bg-section py-xxl">
      <div className="max-w-full mx-auto px-xxl">
        <div className="flex items-center justify-between gap-xl mb-xl">
          <h2 className="text-h2 font-bold text-text-main">Материалы</h2>

          <Link
            to="/materials"
            className="inline-flex items-center gap-s text-body font-semibold uppercase text-primary hover:text-primary-hover"
          >
            ВСЕ МАТЕРИАЛЫ <ArrowRightIcon className="w-m h-m" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-xl">
          {MATERIALS.map((material) => (
            <MaterialCard
              key={material.id}
              image={material.image}
              category={material.category}
              title={material.title}
              onLearnMore={() => setSelectedMaterial(MODAL_MATERIAL)}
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

