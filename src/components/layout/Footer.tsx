import { Link } from '@tanstack/react-router'
import { Button } from '../ui/Button'
import { ClockIcon } from '../ui/icons/ClockIcon'
import { MailIcon } from '../ui/icons/MailIcon'
import { MapPinIcon } from '../ui/icons/MapPinIcon'
import { PhoneIcon } from '../ui/icons/PhoneIcon'
import { PRODUCT_NAV_ITEMS } from '../../constants/productsNav'

type FooterLink = {
  label: string
  to: string
  search?: { editOrder: null } | { edit: null } | { material: null }
}

const navLinks: FooterLink[] = [
  { label: 'Главная', to: '/' },
  { label: 'О компании', to: '/about' },
  { label: 'Новости', to: '/news', search: { edit: null } },
  { label: 'Галерея', to: '/gallery', search: { editOrder: null } },
  { label: 'Материалы', to: '/materials', search: { material: null } },
  ...PRODUCT_NAV_ITEMS.map((item) => ({ label: item.label, to: item.path })),
  { label: 'Контакты', to: '/contacts' },
]

const legalLinks: FooterLink[] = [
  { label: 'Политика конфиденциальности', to: '/privacy' },
  { label: 'Условия использования', to: '/terms' },
]

const footerBtnClasses =
  '!p-0 !h-auto justify-start bg-transparent hover:bg-transparent !text-caption font-semibold uppercase text-primary transition-all duration-200 active:scale-[0.98] hover:text-primary hover:underline hover:decoration-[1.5px] hover:underline-offset-4 w-fit'

const contactBtnClasses =
  '!p-0 !h-auto justify-center md:justify-start bg-transparent hover:bg-transparent inline-flex items-start gap-s !text-body !font-normal !normal-case text-primary no-underline transition-all duration-200 active:scale-[0.98] hover:text-primary-hover w-fit'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full bg-bg-section shadow-[0_-10px_32px_0_rgba(0,0,0,0.12)]">
      <div className="max-w-full mx-auto px-xxl py-xl">
        <div className="flex flex-col md:flex-row md:flex-wrap lg:flex-nowrap justify-between items-center md:items-start gap-l lg:gap-xl w-full">
          
          <div className="w-full lg:w-auto text-center lg:text-left flex flex-col items-center lg:items-start mb-l md:mb-xl lg:mb-0">
            <h2 className="text-h2 font-extrabold text-primary">СибСтоун</h2>
            <p className="text-body text-text-muted mt-s lg:mt-m lg:max-w-[400px]">
              Современное производство изделий из камня. Качество в каждом миллиметре с 2012 года.
            </p>
          </div>

          <div className="w-fit flex flex-col items-center md:items-start text-center md:text-left lg:flex-none">
            <h3 className="text-body font-extrabold uppercase text-primary mb-s lg:mb-m whitespace-nowrap">НАВИГАЦИЯ</h3>
            <nav aria-label="Навигация в подвале" className="flex flex-col items-center md:items-start gap-s lg:gap-m">
              {navLinks.map((link) => (
                <Button key={link.to} variant="ghost" asChild className={footerBtnClasses}>
                  <Link to={link.to} {...(link.search ? { search: link.search as never } : {})}>
                    {link.label}
                  </Link>
                </Button>
              ))}
            </nav>
          </div>

          <div className="w-fit flex flex-col items-center md:items-start text-center md:text-left lg:flex-none">
            <h3 className="text-body font-extrabold uppercase text-primary mb-s lg:mb-m whitespace-nowrap">ЮРИДИЧЕСКАЯ ИНФОРМАЦИЯ</h3>
            <nav aria-label="Юридическая информация" className="flex flex-col items-center md:items-start gap-s lg:gap-m">
              {legalLinks.map((link) => (
                <Button key={link.to} variant="ghost" asChild className={footerBtnClasses}>
                  <Link to={link.to}>{link.label}</Link>
                </Button>
              ))}
            </nav>
          </div>

          <div className="w-fit flex flex-col items-center md:items-start text-center md:text-left lg:flex-none">
            <h3 className="text-body font-extrabold uppercase text-primary mb-s lg:mb-m whitespace-nowrap">КОНТАКТЫ</h3>
            <ul className="flex flex-col items-center md:items-start gap-s lg:gap-m text-body text-primary">
              <li>
                <Button variant="ghost" asChild className={contactBtnClasses}>
                  <a href="mailto:Zakaz@sibstone.ru">
                    <MailIcon className="mt-xs shrink-0 text-current" />
                    <span>Zakaz@sibstoun.ru</span>
                  </a>
                </Button>
              </li>
              <li>
                <Button variant="ghost" asChild className={contactBtnClasses}>
                  <a href="tel:+79137684385">
                    <PhoneIcon className="mt-xs shrink-0 text-current" />
                    <span>+7 (913) 768-43-85</span>
                  </a>
                </Button>
              </li>
              <li className="flex items-start gap-s text-left w-fit">
                <MapPinIcon className="mt-xs shrink-0" />
                <span className="leading-tight">г. Новосибирск, ул. проспект<br />Дзержинского, д. 1/3 офис 405</span>
              </li>
              <li className="flex items-start gap-s text-left w-fit">
                <ClockIcon className="mt-xs shrink-0" />
                <span className="leading-tight">пн-пт с 10:00 до 16:00,<br />сб-вс выходной</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-border-main mt-l lg:mt-xl pt-l">
          <p className="text-caption lg:text-body text-text-muted text-center">
            © {currentYear} SIBSTOUN. Фабрика изделий из искусственного камня. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  )
}