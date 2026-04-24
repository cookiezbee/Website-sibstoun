import * as React from 'react'

import { cn } from '../../lib/utils'

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  /** Подсказка под полем (обычный цвет); не показывается, если передан `error`. */
  hint?: string
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, hint, id, ...props }, ref) => {
    const autoId = React.useId()
    const inputId = id ?? autoId

    return (
      <div className="flex flex-col">
        {label ? (
          <label
            htmlFor={inputId}
            className={cn(
              'text-caption uppercase font-semibold mb-s',
              error ? 'text-error' : 'text-text-muted',
            )}
          >
            {label}
          </label>
        ) : null}

        <input
          ref={ref}
          id={inputId}
          className={cn(
            'w-full py-[12px] px-m bg-transparent border rounded-sm outline-none transition-colors text-body text-text-main',
            'border-border-main placeholder:text-text-disabled',
            'focus:border-border-focus',
            error && 'border-error focus:border-error',
            className,
          )}
          {...props}
        />

        {error ? (
          <span className="mt-xs text-caption text-error">{error}</span>
        ) : hint ? (
          <span className="mt-xs text-caption text-text-muted">{hint}</span>
        ) : null}
      </div>
    )
  },
)

Input.displayName = 'Input'

