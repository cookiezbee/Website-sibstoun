import * as React from 'react'

import edge065Url from '../../images/catalog/edges/chad_0655853707d6492eb456db795be8f1c6.png'
import edge195Url from '../../images/catalog/edges/chad_1954cb937bdf4ee89f9de29fe91d2ed3.png'
import edge551Url from '../../images/catalog/edges/chad_551f1b231ea34d64ac6180f028ee7c1b.png'
import edgeD58Url from '../../images/catalog/edges/chad_d58a5683ad764d29981c352df0252160.png'
import edgeE1bUrl from '../../images/catalog/edges/chad_e1b29443f95b4ea4af35ea925f3d23a9.png'
import edges1Url from '../../images/catalog/edges/edges1.png'
import edges2Url from '../../images/catalog/edges/edges2.png'
import edges3Url from '../../images/catalog/edges/edges3.png'
import sink1658854Url from '../../images/catalog/sinks/1651815158854.jpg'
import sink1658912Url from '../../images/catalog/sinks/1651815158912.jpg'
import sink1658969Url from '../../images/catalog/sinks/1651815158969.jpg'
import sinkMoyki16Url from '../../images/catalog/sinks/moyki_iz_iskusstvennogo_kamnya_16.jpg'
import sinkMk400Url from '../../images/catalog/sinks/МК400(2).jpg'
import sinkMo400Url from '../../images/catalog/sinks/МО400 (2).jpg'
import sinkMr400Url from '../../images/catalog/sinks/МР400 (2).jpg'
import { ImageLightbox, type ImageLightboxSlide } from '../ui/ImageLightbox'
import { PhotoStripCarousel } from '../ui/PhotoStripCarousel'

const SINKS_SLIDES: ImageLightboxSlide[] = [
  sink1658854Url,
  sink1658912Url,
  sink1658969Url,
  sinkMoyki16Url,
  sinkMk400Url,
  sinkMo400Url,
  sinkMr400Url,
].map((url, i) => ({
  url,
  alt: `Мойки, фото ${i + 1}`,
}))

const TRIMS_SLIDES: ImageLightboxSlide[] = [
  edge065Url,
  edge195Url,
  edge551Url,
  edgeD58Url,
  edgeE1bUrl,
  edges1Url,
  edges2Url,
  edges3Url,
].map((url, i) => ({
  url,
  alt: `Кромки, фото ${i + 1}`,
}))

export function SinksTrimsStaticGallery() {
  const [lightbox, setLightbox] = React.useState<{ slides: ImageLightboxSlide[]; initialIndex: number } | null>(null)

  return (
    <>
      <div className="flex flex-col gap-xxl">
        <section className="w-full bg-bg-section py-xxl">
          <div className="mx-auto max-w-full px-xxl">
            <h1 className="text-center text-h1 font-bold text-text-main lg:text-left">Мойки и кромки</h1>
            <div className="mt-xl">
              <PhotoStripCarousel
                idPrefix="sinks"
                slides={SINKS_SLIDES}
                heading={
                  <>
                    <h2 className="text-h3 font-semibold text-text-main">Мойки</h2>
                    <p className="mt-s text-body text-text-muted">
                      Мойки из камня в цвет столешницы, с крылом под смеситель и удобной формой чаши. Подходит для кухни
                      и ванной: меньше швов, проще мыть, долговечнее типовых врезных решений.
                    </p>
                  </>
                }
                onSlideClick={(index) =>
                  setLightbox({ slides: [...SINKS_SLIDES], initialIndex: index })
                }
              />
            </div>
          </div>
        </section>

        <section className="w-full bg-bg-section py-xxl">
          <div className="mx-auto max-w-full px-xxl">
            <PhotoStripCarousel
              idPrefix="trims"
              slides={TRIMS_SLIDES}
              heading={
                <>
                  <h2 className="text-h3 font-semibold text-text-main">Кромки</h2>
                  <p className="mt-s text-body text-text-muted">
                    Прямые и фигурные кромки, отбортовка к стене и технологические сгибы под ваш замер. Кромка
                    завершает столешницу и защищает торец от влаги.
                  </p>
                </>
              }
              onSlideClick={(index) =>
                setLightbox({ slides: [...TRIMS_SLIDES], initialIndex: index })
              }
            />
          </div>
        </section>
      </div>

      <ImageLightbox
        open={Boolean(lightbox)}
        onClose={() => setLightbox(null)}
        slides={lightbox?.slides ?? []}
        initialIndex={lightbox?.initialIndex ?? 0}
        allowNavigate={(lightbox?.slides.length ?? 0) > 1}
        showCaption={false}
      />
    </>
  )
}
