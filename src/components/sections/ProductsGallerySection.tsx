import { ProductCardSlider } from '../ui/ProductCardSlider'

import { GALLERY_CATEGORIES } from '../../constants/galleryCategories'

type Item = { category: string; images: string[] }

export function ProductsGallerySection() {
  const items: Item[] = GALLERY_CATEGORIES.map((category) => ({
    category,
    images: ['/src/images/gallery/Example.png', '/src/images/gallery/Example1.png'],
  }))

  return (
    <section className="w-full bg-bg-section py-xxl">
      <div className="max-w-full mx-auto px-xxl">
        <h2 className="text-h2 font-bold text-text-main">Галерея продукции</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-xl mt-xl">
          {items.map((item) => (
            <ProductCardSlider
              key={item.category}
              category={item.category}
              images={item.images}
            />
          ))}
        </div>
      </div>
    </section>
  )
}