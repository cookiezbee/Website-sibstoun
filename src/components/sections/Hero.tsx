import { Link } from '@tanstack/react-router'

import { Button } from '../ui/Button'

import heroImageUrl from '../../images/Hero.png'
import { ArrowRightIcon } from '../ui/icons/ArrowRightIcon'

export function Hero() {
  return (
    <section className="w-full bg-bg-section min-h-[600px] flex">
      <div className="grid grid-cols-1 lg:grid-cols-2 w-full">
        <div className="pl-xxl pr-xxl py-xxl flex flex-col justify-center">
          <div className="max-w-[600px]">
            <h1 className="text-h1 font-extrabold text-text-main mb-m">
              Производство изделий из акрила и кварцевого агломерата
            </h1>
            <p className="text-body text-text-main mb-xl">
              Воплощаем смелые дизайнерские решения. Собственное производство
              кухонных столешниц, подоконников и барных стоек в Новосибирске.
            </p>
            <div className="flex flex-wrap items-center gap-l">
              <Button variant="primary" asChild>
                <Link to="/about">О КОМПАНИИ</Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link to="/gallery" className="gap-s">
                  ГАЛЕРЕЯ ИЗДЕЛИЙ <ArrowRightIcon className="w-m h-m" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="relative w-full h-[400px] lg:h-auto overflow-hidden">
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
