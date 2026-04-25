import type { ReactNode } from 'react'

import { ClockIcon } from '../ui/icons/ClockIcon'
import { GuaranteeIcon } from '../ui/icons/GuaranteeIcon'

interface AboutStatItem {
  id: string
  icon: ReactNode
  value: string
  label: string
  description: string
}

const ABOUT_STATS: AboutStatItem[] = [
  {
    id: 'lead-time',
    icon: <ClockIcon className="w-12 h-12 shrink-0 text-primary" />,
    value: '3-10',
    label: 'ДНЕЙ НА ИЗГОТОВЛЕНИЕ',
    description:
      'Оптимизированный цикл производства позволяет нам создавать столешницы и подоконники в рекордно короткие сроки без потери качества.',
  },
  {
    id: 'quality',
    icon: <GuaranteeIcon className="w-12 h-12 shrink-0 text-primary" />,
    value: '100%',
    label: 'ГАРАНТИЯ КАЧЕСТВА',
    description:
      'Каждое изделие проходит строгий контроль на всех этапах: от точного распила до финальной полировки и монтажа.',
  },
]

export function AboutStats() {
  return (
    <section className="w-full bg-bg-section py-xxl">
      <div className="max-w-full mx-auto px-xxl">
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-xl">
          <div
            className="pointer-events-none absolute left-1/2 top-xl bottom-xl hidden w-px -translate-x-1/2 bg-border-main md:block"
            aria-hidden="true"
          />
          {ABOUT_STATS.map((item) => (
            <div key={item.id} className="flex flex-col items-center text-center gap-xl">
              {item.icon}
              <div className="flex flex-col items-center gap-s">
                <p className="text-[96px] font-extrabold text-primary leading-none">{item.value}</p>
                <p className="text-[length:24px] font-extrabold uppercase text-primary">{item.label}</p>
              </div>
              <p className="text-body font-regular text-text-main max-w-md">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
