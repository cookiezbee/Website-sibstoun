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
      <label className="grid grid-cols-[24px_1fr] items-center gap-x-m cursor-pointer group">
        <input
          ref={ref}
          type="checkbox"
          className={cn('peer sr-only', className)}
          disabled={disabled}
          {...props}
        />

        <span
          className={cn(
            'w-6 h-6 p-xs shrink-0 rounded-sm border transition-colors flex items-center justify-center bg-transparent',
            'peer-checked:bg-primary peer-checked:border-primary',
            'peer-disabled:bg-disabled peer-disabled:border-disabled peer-disabled:cursor-not-allowed',
            '[&_svg]:opacity-0 peer-checked:[&_svg]:opacity-100',
            error
              ? 'border-error group-hover:border-error'
              : 'border-border-main group-hover:border-primary-hover'
          )}
          aria-hidden="true"
        >
          <CheckIcon className="w-4 h-4 text-bg-section transition-opacity" />
        </span>

        <span
          className={cn(
            'text-caption',
            error
              ? 'text-error [&_a]:!text-error [&_a:hover]:!text-error'
              : 'text-text-muted',
          )}
        >
          {label}
        </span>

        {error ? (
          <span className="col-start-2 mt-xs text-caption text-error">
            {error}
          </span>
        ) : null}
      </label>
    )
  },
)

Checkbox.displayName = 'Checkbox'