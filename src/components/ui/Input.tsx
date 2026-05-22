import * as React from 'react'

import { formControlDisabledSurfaceClassName } from '../../lib/formControlDisabledSurface'
import { cn } from '../../lib/utils'

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
  suffix?: React.ReactNode
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, hint, id, suffix, disabled, ...props }, ref) => {
    const autoId = React.useId()
    const inputId = id ?? autoId

    return (
      <div className={cn('flex min-w-0 w-full flex-col', disabled && 'pointer-events-none')}>
        {label ? (
          <label
            htmlFor={inputId}
            className={cn(
              'mb-s text-caption font-semibold uppercase',
              error ? 'text-error' : 'text-text-muted',
            )}
          >
            {label}
          </label>
        ) : null}

        <div className={cn(suffix ? 'relative min-w-0' : undefined)}>
          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            className={cn(
              'w-full min-w-0 rounded-sm border border-border-main bg-transparent px-m py-sm text-body text-text-main outline-none transition-[color,background-color,border-color,opacity]',
              'min-[400px]:py-[12px]',
              'placeholder:text-text-disabled',
              'focus:border-border-focus',
              error && 'border-error focus:border-error',
              suffix && 'pr-10 min-[400px]:pr-12',
              disabled && formControlDisabledSurfaceClassName,
              className,
            )}
            {...props}
          />
          {suffix ? (
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-stretch pr-xs min-[400px]:pr-m">
              <div className="pointer-events-auto flex min-h-[2.75rem] min-w-[2.75rem] items-center justify-center min-[400px]:min-h-0 min-[400px]:min-w-0 min-[400px]:items-center">
                {suffix}
              </div>
            </div>
          ) : null}
        </div>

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

