import { cn } from './utils'

export const modalDialogActionButtonClass = cn(
  'inline-flex items-center justify-center rounded-sm font-semibold',
  'px-m py-sm text-caption min-[400px]:px-l min-[400px]:py-m min-[400px]:text-body',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg-section',
)

export const modalDialogMenuItemClass = cn(
  'w-full text-left px-m py-sm text-caption text-text-main min-[400px]:text-body',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg-section',
)
