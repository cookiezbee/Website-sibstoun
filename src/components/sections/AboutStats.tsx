import type { ReactNode } from 'react'

import { iconCardClassName } from '../../lib/iconClasses'
import { cn } from '../../lib/utils'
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
    icon: <ClockIcon className={cn(iconCardClassName, 'text-primary')} />,
    value: '3-10',
    label: 'ДНЕЙ НА ИЗГОТОВЛЕНИЕ',
    description:
      'Оптимизированный цикл производства позволяет нам создавать столешницы и подоконники в рекордно короткие сроки без потери качества.',
  },
  {
    id: 'quality',
    icon: <GuaranteeIcon className={cn(iconCardClassName, 'text-primary')} />,
    value: '100%',
    label: 'ГАРАНТИЯ КАЧЕСТВА',
    description:
      'Каждое изделие проходит строгий контроль на всех этапах: от точного распила до финальной полировки и монтажа.',
  },
]

const STAT_PART_INDICES = [0, 1, 2, 3] as const

const MOBILE_GRID_ROW_CLASS: readonly [string, string, string, string][] = [
  [
    'max-[539px]:row-start-1',
    'max-[539px]:row-start-2',
    'max-[539px]:row-start-3',
    'max-[539px]:row-start-4',
  ],
  [
    'max-[539px]:row-start-6',
    'max-[539px]:row-start-7',
    'max-[539px]:row-start-8',
    'max-[539px]:row-start-9',
  ],
]

const DESKTOP_GRID_COL_CLASS = ['min-[540px]:col-start-1', 'min-[540px]:col-start-2'] as const

const DESKTOP_GRID_ROW_CLASS = [
  'min-[540px]:row-start-1',
  'min-[540px]:row-start-2',
  'min-[540px]:row-start-3',
  'min-[540px]:row-start-4',
] as const

function StatPart({ item, partIndex }: { item: AboutStatItem; partIndex: number }) {
  switch (partIndex) {
    case 0:
      return (
        <div className="flex min-w-0 justify-center max-[399px]:scale-90">
          {item.icon}
        </div>
      )
    case 1:
      return (
        <p className="min-w-0 max-w-full break-words text-center text-[clamp(1.125rem,calc(0.55rem+3.6vw),3.75rem)] font-extrabold leading-none text-primary min-[900px]:text-[96px]">
          {item.value}
        </p>
      )
    case 2:
      return (
        <p className="mx-auto max-w-full min-w-0 break-words text-body font-extrabold uppercase leading-snug text-primary min-[400px]:text-h3 min-[540px]:max-w-none min-[900px]:text-[length:1.75rem]">
          {item.label}
        </p>
      )
    case 3:
      return (
        <p className="mx-auto max-w-full min-w-0 break-words text-caption font-normal leading-snug text-text-main min-[400px]:text-body min-[540px]:max-w-md">
          {item.description}
        </p>
      )
    default:
      return null
  }
}

export function AboutStats() {
  return (
    <section className="w-full bg-bg-section py-xxl">
      <div className="mx-auto max-w-full px-m min-[400px]:px-xxl">
        <div
          className={cn(
            'relative grid grid-cols-1 items-start text-center',
            'gap-x-m gap-y-m min-[400px]:gap-x-m',
            'min-[540px]:grid-cols-2 min-[540px]:grid-rows-[repeat(4,auto)] min-[540px]:gap-x-xl min-[540px]:gap-y-l',
          )}
        >
          <div
            className="pointer-events-none absolute left-1/2 top-m bottom-m hidden w-px -translate-x-1/2 bg-border-main min-[540px]:top-l min-[540px]:bottom-l min-[540px]:block"
            aria-hidden="true"
          />
          {ABOUT_STATS.flatMap((item, colIndex) => {
            const cells = STAT_PART_INDICES.map((partIndex) => (
              <div
                key={`${item.id}-${partIndex}`}
                className={cn(
                  'col-start-1 flex min-h-0 w-full min-w-0 flex-col items-center justify-start',
                  MOBILE_GRID_ROW_CLASS[colIndex][partIndex],
                  DESKTOP_GRID_COL_CLASS[colIndex],
                  DESKTOP_GRID_ROW_CLASS[partIndex],
                )}
              >
                <StatPart item={item} partIndex={partIndex} />
              </div>
            ))

            if (colIndex === 0) {
              return [
                ...cells,
                <div
                  key="about-stats-mobile-divider"
                  role="presentation"
                  aria-hidden="true"
                  className={cn(
                    'col-start-1 hidden max-[539px]:block max-[539px]:row-start-5',
                    'h-px w-full shrink-0 bg-border-main',
                  )}
                />,
              ]
            }

            return cells
          })}
        </div>
      </div>
    </section>
  )
}
