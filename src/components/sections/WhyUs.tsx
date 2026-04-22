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
    title: 'Собственное производство',
    description:
      'Контролируем каждый этап создания изделия: от замера до финальной полировки.',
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-xl">
          {WHY_US_CARDS.map((card) => (
            <FeatureCard
              key={card.id}
              icon={<InfoIcon className="text-primary w-12 h-12 shrink-0" />}
              title={card.title}
              description={card.description}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
