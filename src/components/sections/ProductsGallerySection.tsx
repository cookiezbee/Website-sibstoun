import { ProductCardSlider } from '../ui/ProductCardSlider'

type Item = { category: string; images: string[] }

const CATEGORIES = [
  'СТОЛЕШНИЦЫ КУХОННЫЕ',
  'БАРНЫЕ СТОЙКИ',
  'СТОЛЕШНИЦЫ В ВАННУЮ',
  'ПОДОКОННИКИ',
  'СТОЛЫ',
  'ДУШЕВЫЕ ПОДДОНЫ',
  'МОЙКИ И РАКОВИНЫ',
  'СТОЙКИ РЕСЕПШН',
  'СТОЛЕШНИЦЫ ДЛЯ БАРОВ И РЕСТОРАНОВ',
  'СТОЛЕШНИЦЫ ДЛЯ САНУЗЛОВ',
  'ПРОЧЕЕ',
]

export function ProductsGallerySection() {
  const items: Item[] = CATEGORIES.map((category) => ({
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