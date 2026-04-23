import { useEffect, useMemo, useState } from 'react'
import { Link } from '@tanstack/react-router'

import { Button } from '../ui/Button'
import { NewsCard } from '../ui/NewsCard'
import { ArrowRightIcon } from '../ui/icons/ArrowRightIcon'
import { ProductSliderArrowLeftIcon } from '../ui/icons/ProductSliderArrowLeftIcon'
import { ProductSliderArrowRightIcon } from '../ui/icons/ProductSliderArrowRightIcon'

type NewsItem = {
  date: string
  title: string
  description: string
}

const NEWS_ITEMS: NewsItem[] = Array.from({ length: 6 }, () => ({
  date: '23 апреля 2026',
  title: 'Новость',
  description: 'Здесь будет текст новости. Скоро мы добавим текст.',
}))

export function NewsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [visibleSlides, setVisibleSlides] = useState(1)

  useEffect(() => {
    const updateVisibleSlides = () => {
      if (window.matchMedia('(min-width: 1024px)').matches) {
        setVisibleSlides(4)
        return
      }
      if (window.matchMedia('(min-width: 768px)').matches) {
        setVisibleSlides(2)
        return
      }
      setVisibleSlides(1)
    }

    updateVisibleSlides()
    window.addEventListener('resize', updateVisibleSlides)
    return () => window.removeEventListener('resize', updateVisibleSlides)
  }, [])

  const maxIndex = useMemo(() => {
    const totalItems = NEWS_ITEMS.length + 1
    return Math.max(0, totalItems - visibleSlides)
  }, [visibleSlides])

  const goPrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev))
  }

  const goNext = () => {
    setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : 0))
  }

  return (
    <section className="w-full bg-bg-section py-xxl">
      <div className="max-w-full mx-auto px-xxl">
        <div className="flex justify-between items-end">
          <h2 className="text-h2 font-semibold">Новости</h2>

          <div className="flex items-center gap-s">
            <Button
              variant="ghost"
              onClick={goPrev}
              disabled={currentIndex === 0}
              className="border border-border-main rounded-md !p-m disabled:border-disabled disabled:text-text-disabled"
              aria-label="Предыдущие новости"
            >
              <ProductSliderArrowLeftIcon className="w-m h-m" />
            </Button>
            <Button
              variant="ghost"
              onClick={goNext}
              className="border border-border-main rounded-md !p-m"
              aria-label="Следующие новости"
            >
              <ProductSliderArrowRightIcon className="w-m h-m" />
            </Button>
          </div>
        </div>

        <div className="relative mt-xl">
          <div className="overflow-hidden px-m py-m -mx-m -my-m">
            <div
              className="flex gap-xl transition-transform duration-500 ease-in-out [--news-slide-width:100%] md:[--news-slide-width:calc(50%-var(--spacing-xl)/2)] lg:[--news-slide-width:calc(25%-var(--spacing-xl)*3/4)]"
              style={{
                transform: `translateX(calc(-${currentIndex} * (var(--news-slide-width) + var(--spacing-xl))))`,
              }}
            >
              {NEWS_ITEMS.map((item, idx) => (
                <div
                  key={idx}
                  className="shrink-0 w-full md:w-[calc(50%-var(--spacing-xl)/2)] lg:w-[calc(25%-var(--spacing-xl)*3/4)]"
                >
                  <NewsCard
                    date={item.date}
                    title={item.title}
                    description={item.description}
                  />
                </div>
              ))}

              <div className="shrink-0 w-full md:w-[calc(50%-var(--spacing-xl)/2)] lg:w-[calc(25%-var(--spacing-xl)*3/4)]">
                <div className="flex items-center justify-center h-full min-h-[400px]">
                  <Button
                    variant="primary"
                    className="uppercase px-xl inline-flex items-center gap-s"
                    asChild
                  >
                    <Link to="/news">
                      ВСЕ НОВОСТИ
                      <ArrowRightIcon className="w-m h-m" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
