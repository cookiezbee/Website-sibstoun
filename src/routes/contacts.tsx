import { createRoute } from '@tanstack/react-router'
import { Route as RootRoute } from './__root'
import { Button } from '../components/ui/Button'

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: 'contacts',
  component: ContactsPage,
})

function ContactsPage() {
  const email = 'Zakaz@sibstoun.ru'
  const phone = '+7 (913) 768-43-85'
  const phoneHref = '+79137684385'
  const address = 'г. Новосибирск, проспект Дзержинского, д. 1/3, офис 405'
  const hours = 'пн-пт с 10:00 до 16:00, сб-вс выходной'

  const mapLat = 55.04742
  const mapLon = 82.957261
  const mapUrl =
    `https://yandex.ru/map-widget/v1/?ll=${mapLon}%2C${mapLat}&z=16&mode=whatshere` +
    `&whatshere%5Bpoint%5D=${mapLon}%2C${mapLat}&whatshere%5Bzoom%5D=16`
  const mapOpenUrl =
    `https://yandex.ru/maps/?ll=${mapLon}%2C${mapLat}&z=16&mode=whatshere` +
    `&whatshere%5Bpoint%5D=${mapLon}%2C${mapLat}&whatshere%5Bzoom%5D=16`

  const contactBtnClasses =
    '!p-0 !h-auto justify-center lg:justify-start bg-transparent hover:bg-transparent inline-flex items-start gap-s !text-body !font-normal !normal-case text-text-main no-underline transition-all duration-200 active:scale-[0.98] hover:text-text-muted w-fit'

  return (
    <div className="mt-xxl mb-xxl flex-1 flex flex-col gap-xxl">
      <section className="w-full bg-bg-section py-xxl">
        <div className="mx-auto max-w-full px-xxl">
          <h1 className="text-center text-h1 font-bold text-text-main lg:text-left">
            Контакты
          </h1>

          <div className="mt-xl grid grid-cols-1 gap-xl lg:grid-cols-2 lg:gap-xxl items-center">
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-m">
              <div>
                <h2 className="text-caption font-semibold uppercase text-text-muted">Электронная почта</h2>
                <Button variant="ghost" asChild className={`${contactBtnClasses} mt-s`}>
                  <a href={`mailto:${email}`}>
                    <span>{email}</span>
                  </a>
                </Button>
              </div>

              <div>
                <h2 className="text-caption font-semibold uppercase text-text-muted">Телефон</h2>
                <Button variant="ghost" asChild className={`${contactBtnClasses} mt-s`}>
                  <a href={`tel:${phoneHref}`}>
                    <span>{phone}</span>
                  </a>
                </Button>
              </div>

              <div>
                <h2 className="text-caption font-semibold uppercase text-text-muted">Адрес</h2>
                <p className="mt-s text-body text-text-main leading-tight">{address}</p>
              </div>

              <div>
                <h2 className="text-caption font-semibold uppercase text-text-muted">Режим работы</h2>
                <p className="mt-s text-body text-text-main leading-tight">{hours}</p>
              </div>
            </div>

            <div className="min-h-[340px]">
              <div className="rounded-md border border-border-main overflow-hidden shadow-card bg-bg-main">
                <iframe
                  title="Карта (Яндекс)"
                  src={mapUrl}
                  className="h-[420px] w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                className="mt-m inline-flex text-caption font-semibold uppercase text-primary hover:text-primary-hover"
                href={mapOpenUrl}
                target="_blank"
                rel="noreferrer"
              >
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

