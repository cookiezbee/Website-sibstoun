import { useEffect, useMemo, useState } from 'react'
import { Link } from '@tanstack/react-router'

import { galleryCarouselControlClassName } from '../../lib/galleryCarouselButtonClass'
import { sectionNavArrowIconClassName } from '../../lib/iconClasses'
import { listWebsiteNews, type WebsiteNews } from '../../lib/api'
import { formatNewsDateRu, htmlToPlainTextPreview } from '../../lib/newsHtml'
import { getWebsiteCompanyUuid } from '../../lib/websiteConfig'
import { Button } from '../ui/Button'
import { NewsCard } from '../ui/NewsCard'
import { NewsDetailModal, type NewsDetailModalItem } from '../ui/NewsDetailModal'
import { ArrowRightIcon } from '../ui/icons/ArrowRightIcon'
import { ProductSliderArrowLeftIcon } from '../ui/icons/ProductSliderArrowLeftIcon'
import { ProductSliderArrowRightIcon } from '../ui/icons/ProductSliderArrowRightIcon'

const HOME_NEWS_LIMIT = 6

function toModalItem(item: WebsiteNews): NewsDetailModalItem {
  return {
    uuid: item.uuid,
    title: item.header,
    descriptionHtml: item.description,
    mediaUrl: item.url,
    createdAtIso: item.created_at,
  }
}

export function NewsSection() {
  const companyUuid = getWebsiteCompanyUuid()
  const [newsItems, setNewsItems] = useState<WebsiteNews[]>([])
  const [loadError, setLoadError] = useState<string | null>(null)
  const [modalNews, setModalNews] = useState<NewsDetailModalItem | null>(null)

  const [currentIndex, setCurrentIndex] = useState(0)
  const [visibleSlides, setVisibleSlides] = useState(2)

  useEffect(() => {
    let cancelled = false
    void (async () => {
      try {
        const res = await listWebsiteNews({ companyUuid, skip: 0, limit: HOME_NEWS_LIMIT })
        if (!cancelled) {
          setNewsItems(res.news)
          setLoadError(null)
        }
      } catch (err) {
        if (!cancelled) {
          setNewsItems([])
          setLoadError(err instanceof Error ? err.message : 'Ошибка загрузки')
        }
      }
    })()
    return () => {
      cancelled = true
    }
  }, [companyUuid])

  useEffect(() => {
    const updateVisibleSlides = () => {
      if (window.matchMedia('(min-width: 1024px)').matches) {
        setVisibleSlides(4)
        return
      }
      setVisibleSlides(2)
    }

    updateVisibleSlides()
    window.addEventListener('resize', updateVisibleSlides)
    return () => window.removeEventListener('resize', updateVisibleSlides)
  }, [])

  const displayItems = newsItems

  const maxIndex = useMemo(() => {
    const totalItems = displayItems.length + 1
    return Math.max(0, totalItems - visibleSlides)
  }, [displayItems.length, visibleSlides])

  useEffect(() => {
    setCurrentIndex((prev) => Math.min(prev, maxIndex))
  }, [maxIndex])

  const goPrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev))
  }

  const goNext = () => {
    setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : prev))
  }

  return (
    <section className="w-full bg-bg-section py-xxl">
      <div className="max-w-full mx-auto px-xxl">
        <div className="flex justify-between items-end gap-m">
          <h2 className="text-h2 font-bold">Новости</h2>

          <div className="flex items-center gap-s">
            <Button
              variant="ghost"
              onClick={goPrev}
              disabled={currentIndex === 0}
              className={galleryCarouselControlClassName}
              aria-label="Предыдущие новости"
            >
              <ProductSliderArrowLeftIcon className="w-m h-m" />
            </Button>
            <Button
              variant="ghost"
              onClick={goNext}
              disabled={currentIndex >= maxIndex}
              className={galleryCarouselControlClassName}
              aria-label="Следующие новости"
            >
              <ProductSliderArrowRightIcon className="w-m h-m" />
            </Button>
          </div>
        </div>

        {loadError ? (
          <p className="mt-m text-caption text-text-muted" role="status">
            {loadError}
          </p>
        ) : null}

        <div className="relative mt-xl">
          <div className="overflow-hidden px-m py-m -mx-m -my-m">
            <div
              className="flex gap-m transition-transform duration-500 ease-in-out sm:gap-xl [--news-carousel-gap:var(--spacing-m)] sm:[--news-carousel-gap:var(--spacing-xl)] [--news-slide-width:calc(50%-var(--news-carousel-gap)/2)] lg:[--news-slide-width:calc(25%-var(--news-carousel-gap)*3/4)]"
              style={{
                transform: `translateX(calc(-${currentIndex} * (var(--news-slide-width) + var(--news-carousel-gap))))`,
              }}
            >
              {displayItems.map((item) => (
                <div
                  key={item.uuid}
                  className="shrink-0 w-[var(--news-slide-width)]"
                >
                  <NewsCard
                    date={formatNewsDateRu(item.created_at)}
                    title={item.header}
                    descriptionPreview={htmlToPlainTextPreview(item.description, 220)}
                    imageUrl={item.url}
                    onDetailsClick={() => setModalNews(toModalItem(item))}
                  />
                </div>
              ))}

              <div className="shrink-0 w-[var(--news-slide-width)]">
                <div className="flex h-full min-h-[200px] items-center justify-center sm:min-h-[320px] lg:min-h-[400px]">
                  <Button
                    variant="primary"
                    className="inline-flex items-center gap-xs px-xl uppercase min-[400px]:gap-s"
                    asChild
                  >
                    <Link to="/news" search={{ edit: null } as never}>
                      ВСЕ НОВОСТИ
                      <ArrowRightIcon className={sectionNavArrowIconClassName} aria-hidden />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <NewsDetailModal
        open={Boolean(modalNews)}
        onClose={() => setModalNews(null)}
        news={modalNews}
      />
    </section>
  )
}
