import { iconCardClassName } from '../../lib/iconClasses'
import { cn } from '../../lib/utils'
import { InfoIcon } from '../ui/icons/InfoIcon'
import { FeatureCard } from '../ui/FeatureCard'

type WhyUsCard = {
  id: string
  title: string
  description: string
}

const WHY_US_CARDS: WhyUsCard[] = [
  {
    id: '1',
    title: 'Собственное производство',
    description:
      'Контролируем каждый этап создания изделия: от замера до финальной полировки.',
  },
  {
    id: '2',
    title: 'Пример',
    description:
      'Пример.',
  },
  {
    id: '3',
    title: 'Собственное производство',
    description:
      'Контролируем каждый этап создания изделия: от замера до финальной полировки.',
  },
  {
    id: '4',
    title: 'Собственное производство',
    description:
      'Контролируем каждый этап создания изделия: от замера до финальной полировки.',
  },
]

export function WhyUs() {
  return (
    <section className="w-full bg-bg-section py-xxl">
      <div className="max-w-full mx-auto px-xxl">
        <h2 className="text-h2 font-bold text-text-main mb-xl">
          Почему именно мы?
        </h2>

        <div className="grid grid-cols-2 gap-m pb-m min-[540px]:gap-xl lg:grid-cols-4">
          {WHY_US_CARDS.map((card) => (
            <FeatureCard
              key={card.id}
              icon={<InfoIcon className={cn('text-primary', iconCardClassName)} />}
              title={card.title}
              description={card.description}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
