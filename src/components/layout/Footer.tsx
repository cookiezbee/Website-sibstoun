import { Link } from '@tanstack/react-router'
import { Button } from '../ui/Button'
import { ClockIcon } from '../ui/icons/ClockIcon'
import { MailIcon } from '../ui/icons/MailIcon'
import { MapPinIcon } from '../ui/icons/MapPinIcon'
import { PhoneIcon } from '../ui/icons/PhoneIcon'

type FooterLink = {
  label: string
  to: string
}

const navLinks: FooterLink[] = [
  { label: 'Главная', to: '/' },
  { label: 'О компании', to: '/about' },
  { label: 'Новости', to: '/news' },
  { label: 'Галерея', to: '/gallery' },
  { label: 'Материалы', to: '/materials' },
  { label: 'Продукция', to: '/products' },
  { label: 'Контакты', to: '/contacts' },
]

const legalLinks: FooterLink[] = [
  { label: 'Политика конфиденциальности', to: '/privacy' },
  { label: 'Условия использования', to: '/terms' },
]

const footerBtnClasses =
  '!p-0 !h-auto justify-start bg-transparent hover:bg-transparent !text-caption font-semibold uppercase text-primary transition-all duration-200 active:scale-[0.98] hover:text-primary hover:underline hover:decoration-[1.5px] hover:underline-offset-4 focus-visible:underline focus-visible:decoration-[1.5px] focus-visible:underline-offset-4' as const

const contactBtnClasses =
  '!p-0 !h-auto justify-start bg-transparent hover:bg-transparent inline-flex items-start gap-s !text-body !font-normal !normal-case text-primary no-underline transition-all duration-200 active:scale-[0.98] hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg-section rounded-sm' as const

export function Footer() {
  return (
    <footer className="w-full bg-bg-section shadow-[0_-10px_32px_0_rgba(0,0,0,0.12)]">
      <div className="max-w-full mx-auto px-xxl py-xl">
        <div className="flex flex-wrap justify-between gap-xl">
          <div className="flex flex-col">
            <h2 className="text-h2 font-extrabold text-primary">СибСтоун</h2>
            <p className="text-body text-text-muted mt-m max-w-[280px]">
              Современное производство изделий из камня. Качество в каждом миллиметре с 2012 года.
            </p>
          </div>

          <div>
            <h3 className="text-body font-extrabold uppercase text-primary mb-m">НАВИГАЦИЯ</h3>
            <nav aria-label="Навигация в подвале" className="flex flex-col items-start gap-m">
              {navLinks.map((link) => (
                <Button
                  key={link.to}
                  variant="ghost"
                  asChild
                  className={footerBtnClasses}
                >
                  <Link to={link.to}>{link.label}</Link>
                </Button>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="text-body font-extrabold uppercase text-primary mb-m">ЮРИДИЧЕСКАЯ ИНФОРМАЦИЯ</h3>
            <nav aria-label="Юридическая информация" className="flex flex-col items-start gap-m">
              {legalLinks.map((link) => (
                <Button
                  key={link.to}
                  variant="ghost"
                  asChild
                  className={footerBtnClasses}
                >
                  <Link to={link.to}>{link.label}</Link>
                </Button>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="text-body font-extrabold uppercase text-primary mb-m">КОНТАКТЫ</h3>
            <ul className="flex flex-col gap-m text-body text-primary">
              <li>
                <Button variant="ghost" asChild className={contactBtnClasses}>
                  <a href="mailto:Zakaz@sibstone.ru">
                    <MailIcon className="mt-[2px] shrink-0 text-current" />
                    <span>Zakaz@sibstone.ru</span>
                  </a>
                </Button>
              </li>
              <li>
                <Button variant="ghost" asChild className={contactBtnClasses}>
                  <a href="tel:+79137684385">
                    <PhoneIcon className="mt-[2px] shrink-0 text-current" />
                    <span>+7 (913) 768-43-85</span>
                  </a>
                </Button>
              </li>
              <li className="flex items-center gap-s">
                <MapPinIcon className="mt-[2px] text-primary shrink-0" />
                <span>г. Новосибирск, ул. проспект <br /> Дзержинского, д. 1/3 офис 405</span>
              </li>
              <li className="flex items-center gap-s">
                <ClockIcon className="mt-[2px] text-primary shrink-0" />
                <span>пн-пт с 10:00 до 16:00, <br /> сб-вс выходной</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border-main mt-xl pt-l">
          <p className="text-text-body text-text-muted text-center">
            © 2026 SIBSTOUN. Фабрика изделий из искусственного камня. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  )
}