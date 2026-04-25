import aboutHeroImageUrl from '../../images/AboutHero.jpg'

type AboutHeroProps = Record<string, never>

export function AboutHero(_props: AboutHeroProps) {
  return (
    <section className="w-full bg-bg-section min-h-[600px] flex">
      <div className="grid grid-cols-1 md:grid-cols-2 w-full">
        <div className="relative w-full h-[420px] md:h-auto overflow-hidden">
          <img
            src={aboutHeroImageUrl}
            alt="Работа с камнем"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        <div className="px-xxl py-xxl flex flex-col items-start justify-center gap-l text-left">
          <h1 className="text-h1 font-extrabold text-text-main">Работаем с камнем <br/> с 2012 года</h1>
          <p className="text-body font-normal text-text-main">
            Собственное производство без посредников. Сами пилим, полируем и устанавливаем, поэтому отвечаем за качество
            каждого миллиметра.
          </p>
        </div>
      </div>
    </section>
  )
}

