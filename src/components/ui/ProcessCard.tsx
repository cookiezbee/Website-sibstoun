import { CARD_TITLE_CLASS } from '../../lib/cardTypography'
import { cn } from '../../lib/utils'

export interface ProcessStep {
  number: string
  title: string
  description: string
}

interface ProcessCardProps {
  step: ProcessStep
}

export function ProcessCard({ step }: ProcessCardProps) {
  return (
    <article className="flex h-full min-h-0 flex-col rounded-md border border-border-main bg-bg-section p-m shadow-[0_10px_0_0_#3B4A3F] sm:p-l">
      <div className="shrink-0 text-[clamp(1.75rem,calc(0.85rem+5vw),3.75rem)] font-extrabold leading-none text-primary min-[900px]:text-[96px]">
        {step.number}
      </div>
      <h3 className={cn(CARD_TITLE_CLASS, 'mt-s line-clamp-3 shrink-0 sm:mt-m')}>{step.title}</h3>
      <p className="mt-s min-w-0 shrink-0 break-words text-caption font-normal text-text-muted sm:mt-m sm:text-body">
        {step.description}
      </p>
      <div className="min-h-0 w-full flex-1" aria-hidden="true" />
    </article>
  )
}
