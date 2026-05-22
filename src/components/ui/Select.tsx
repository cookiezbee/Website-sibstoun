import * as React from 'react'

import { formControlDisabledSurfaceClassName } from '../../lib/formControlDisabledSurface'
import { cn } from '../../lib/utils'

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  hint?: string
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, hint, id, children, disabled, ...props }, ref) => {
    const autoId = React.useId()
    const selectId = id ?? autoId

    return (
      <div className={cn('flex min-w-0 w-full flex-col', disabled && 'pointer-events-none')}>
        {label ? (
          <label
            htmlFor={selectId}
            className={cn(
              'mb-s text-caption font-semibold uppercase',
              error ? 'text-error' : 'text-text-muted',
            )}
          >
            {label}
          </label>
        ) : null}

        <select
          ref={ref}
          id={selectId}
          disabled={disabled}
          className={cn(
            'w-full min-w-0 rounded-sm border border-border-main bg-transparent px-m py-sm text-body text-text-main outline-none transition-colors',
            'min-[400px]:py-[12px]',
            'focus:border-border-focus',
            error && 'border-error focus:border-error',
            disabled && formControlDisabledSurfaceClassName,
            className,
          )}
          {...props}
        >
          {children}
        </select>

        {error ? (
          <span className="mt-xs text-caption text-error">{error}</span>
        ) : hint ? (
          <span className="mt-xs text-caption text-text-muted">{hint}</span>
        ) : null}
      </div>
    )
  },
)

Select.displayName = 'Select'

