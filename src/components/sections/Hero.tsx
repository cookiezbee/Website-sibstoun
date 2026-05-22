import { Link } from '@tanstack/react-router'

import { Button } from '../ui/Button'

import heroImageUrl from '../../images/Hero.png'
import { sectionGhostNavLinkClassName, sectionNavArrowIconClassName } from '../../lib/iconClasses'
import { ArrowRightIcon } from '../ui/icons/ArrowRightIcon'

export function Hero() {
  return (
    <section className="flex min-h-[600px] w-full bg-bg-section">
      <div className="flex w-full flex-col lg:grid lg:grid-cols-2">
        <div className="order-1 flex flex-col items-center justify-center px-xxl py-xxl text-center lg:order-none lg:items-stretch lg:text-left">
          <div className="mx-auto w-full max-w-[600px] lg:mx-0">
            <h1 className="text-h1 font-extrabold text-text-main mb-m">
              Производство изделий из акрила и кварцевого агломерата
            </h1>
            <p className="text-body text-text-main mb-xl">
              Воплощаем смелые дизайнерские решения. Собственное производство
              кухонных столешниц, подоконников и барных стоек в Новосибирске.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-l lg:justify-start">
              <Button variant="primary" asChild>
                <Link to="/about">О КОМПАНИИ</Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link
                  to="/gallery"
                  search={{ editOrder: null } as never}
                  className={sectionGhostNavLinkClassName}
                >
                  ГАЛЕРЕЯ ИЗДЕЛИЙ <ArrowRightIcon className={sectionNavArrowIconClassName} aria-hidden />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="relative order-2 h-[400px] w-full overflow-hidden lg:order-none lg:h-auto">
          <img
            src={heroImageUrl}
            alt="Кухонный интерьер"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}
