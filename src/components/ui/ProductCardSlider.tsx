import { useState } from 'react'

import { Button } from './Button'
import { ProductSliderArrowLeftIcon } from './icons/ProductSliderArrowLeftIcon'
import { ProductSliderArrowRightIcon } from './icons/ProductSliderArrowRightIcon'

export type ProductCardSliderProps = {
  images: string[]
  category: string
}

const ALT_TEXT =
  'абстрактная текстура темно-зеленого или изумрудного камня с белыми прожилками'

export function ProductCardSlider({ images, category }: ProductCardSliderProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const imagesCount = images.length || 1

  const prevImage = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setCurrentImageIndex((prev) => (prev - 1 + imagesCount) % imagesCount)
  }

  const nextImage = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setCurrentImageIndex((prev) => (prev + 1) % imagesCount)
  }

  return (
    <div className="shadow-card bg-bg-section rounded-md p-m">
      <div className="relative overflow-hidden rounded-md w-full aspect-square">
        <div
          className="flex w-full h-full transition-transform duration-300 ease-in-out"
          style={{ transform: `translateX(-${currentImageIndex * 100}%)` }}
        >
          {images.map((src, idx) => (
            <img
              key={`${src}-${idx}`}
              src={src}
              alt={ALT_TEXT}
              className="shrink-0 w-full h-full object-cover"
            />
          ))}
        </div>

        {images.length > 1 ? (
          <>
            <Button
              variant="ghost"
              onClick={prevImage}
              className="absolute top-1/2 -translate-y-1/2 z-10 left-xs p-xs bg-bg-section/70 hover:bg-bg-section/90 rounded-sm"
              aria-label="Предыдущее изображение"
            >
              <ProductSliderArrowLeftIcon className="w-m h-m" />
            </Button>
            <Button
              variant="ghost"
              onClick={nextImage}
              className="absolute top-1/2 -translate-y-1/2 z-10 right-xs p-xs bg-bg-section/70 hover:bg-bg-section/90 rounded-sm"
              aria-label="Следующее изображение"
            >
              <ProductSliderArrowRightIcon className="w-m h-m" />
            </Button>
          </>
        ) : null}
      </div>

      <div className="mt-m text-caption text-text-main font-semibold uppercase">{category}</div>
    </div>
  )
}

