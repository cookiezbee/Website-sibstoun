import { cn } from './utils'

export const sectionNavArrowIconClassName =
  'h-3.5 w-3.5 shrink-0 min-[400px]:h-m min-[400px]:w-m' as const

export const sectionGhostNavLinkClassName =
  'inline-flex items-center gap-xs px-m min-[400px]:gap-s min-[400px]:px-l' as const

export const iconCardClassName = 'size-[length:var(--icon-card)] shrink-0' as const

export const iconControlClassName = 'size-[length:var(--icon-control)] shrink-0' as const

export const iconHitButtonClassName = cn(
  'inline-flex shrink-0 items-center justify-center rounded-sm text-primary transition-colors hover:text-primary-hover',
  'size-[length:var(--touch-target-icon)]',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg-section',
)
