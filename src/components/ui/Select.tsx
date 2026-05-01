import * as React from 'react'

import { cn } from '../../lib/utils'

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  hint?: string
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, hint, id, children, ...props }, ref) => {
    const autoId = React.useId()
    const selectId = id ?? autoId

    return (
      <div className="flex flex-col">
        {label ? (
          <label
            htmlFor={selectId}
            className={cn(
              'text-caption uppercase font-semibold mb-s',
              error ? 'text-error' : 'text-text-muted',
            )}
          >
            {label}
          </label>
        ) : null}

        <select
          ref={ref}
          id={selectId}
          className={cn(
            'w-full py-[12px] px-m bg-transparent border rounded-sm outline-none transition-colors text-body text-text-main',
            'border-border-main',
            'focus:border-border-focus',
            error && 'border-error focus:border-error',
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

