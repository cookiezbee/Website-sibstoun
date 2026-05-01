import * as React from 'react'

import { cn } from '../../lib/utils'

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
  /** Элемент справа внутри поля (например кнопка с иконкой). */
  suffix?: React.ReactNode
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, hint, id, suffix, ...props }, ref) => {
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

        <div className={cn(suffix ? 'relative' : undefined)}>
          <input
            ref={ref}
            id={inputId}
            className={cn(
              'w-full py-[12px] px-m bg-transparent border rounded-sm outline-none transition-colors text-body text-text-main',
              'border-border-main placeholder:text-text-disabled',
              'focus:border-border-focus',
              error && 'border-error focus:border-error',
              suffix && 'pr-12',
              className,
            )}
            {...props}
          />
          {suffix ? (
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-m">
              <div className="pointer-events-auto">{suffix}</div>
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

