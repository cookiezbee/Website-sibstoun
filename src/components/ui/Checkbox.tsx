import * as React from 'react'

import { cn } from '../../lib/utils'
import { CheckIcon } from './icons/CheckIcon'

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: React.ReactNode
  error?: string
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, error, disabled, ...props }, ref) => {
    return (
      <label className="group grid w-full max-w-full cursor-pointer grid-cols-[auto_1fr] items-start gap-x-m gap-y-xs">
        <span className="relative flex shrink-0 items-start justify-center pt-px">
          <input
            ref={ref}
            type="checkbox"
            className={cn('peer sr-only', className)}
            disabled={disabled}
            {...props}
          />
          <span
            className={cn(
              'flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border bg-transparent p-xs transition-colors',
              'peer-checked:bg-primary peer-checked:border-primary',
              'peer-disabled:bg-disabled peer-disabled:border-disabled peer-disabled:cursor-not-allowed',
              '[&_svg]:opacity-0 peer-checked:[&_svg]:opacity-100',
              error
                ? 'border-error group-hover:border-error'
                : 'border-border-main group-hover:border-primary-hover',
            )}
            aria-hidden="true"
          >
            <CheckIcon className="h-4 w-4 text-bg-section transition-opacity" />
          </span>
        </span>

        <span
          className={cn(
            'min-w-0 text-left text-caption',
            error
              ? 'text-error [&_a]:!text-error [&_a:hover]:!text-error'
              : 'text-text-muted',
          )}
        >
          {label}
        </span>

        {error ? (
          <span className="col-start-2 text-caption text-error">{error}</span>
        ) : null}
      </label>
    )
  },
)

Checkbox.displayName = 'Checkbox'