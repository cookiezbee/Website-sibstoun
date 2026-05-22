import * as React from 'react'

import { CARD_TITLE_CLASS } from '../../lib/cardTypography'
import { cn } from '../../lib/utils'

type FeatureCardProps = {
  icon: React.ReactNode
  title: string
  description: string
}

export function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <article className="flex h-full min-h-0 flex-col items-start rounded-md border border-border-main bg-bg-section p-m shadow-card sm:p-l">
      <div className="mb-s shrink-0 sm:mb-m">{icon}</div>
      <h3 className={cn(CARD_TITLE_CLASS, 'line-clamp-3 shrink-0')}>{title}</h3>
      <p className="mt-s shrink-0 text-caption text-text-muted sm:mt-m sm:text-body">{description}</p>
      <div className="min-h-0 w-full flex-1" aria-hidden="true" />
    </article>
  )
}
