import aboutHeroImageUrl from '../../images/AboutHero.jpg'

type AboutHeroProps = Record<string, never>

export function AboutHero(_props: AboutHeroProps) {
  return (
    <section className="flex min-h-[600px] w-full min-w-0 bg-bg-section">
      <div className="flex w-full min-w-0 flex-col lg:grid lg:grid-cols-2">
        <div className="order-1 box-border flex w-full flex-col items-center justify-center px-m py-xxl text-center min-[400px]:px-xxl lg:order-none lg:min-w-0 lg:items-stretch lg:justify-center lg:px-xxl lg:py-xxl lg:text-left">
          <div className="mx-auto w-full max-w-[min(100%,40rem)] lg:mx-0 lg:max-w-[min(36rem,100%)]">
            <h1 className="text-h1 font-extrabold text-text-main">
              Работаем с камнем <br /> с 2012 года
            </h1>
            <p className="mt-l text-body font-normal text-text-main lg:mt-xl">
              Собственное производство без посредников. Сами пилим, полируем и устанавливаем, поэтому отвечаем за качество
              каждого миллиметра.
            </p>
          </div>
        </div>

        <div className="relative order-2 h-[400px] w-full overflow-hidden lg:order-none lg:h-auto">
          <img
            src={aboutHeroImageUrl}
            alt="Работа с камнем"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}
